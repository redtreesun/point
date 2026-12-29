/* ============================================================================
 * 027-gear-brawler-sprites.v2.js — [027] 기어 브롤러 ULTRA v2.0 코드 아트 모듈
 * 「태엽의 성채」 · 원본: games/027-gear-brawler-v2.html
 *   v1.0 assets/code/027-gear-brawler-sprites.js 는 그대로 보존(덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D · 외부 이미지 0 · 스팀펑크 청사진 × CPS 굵은 외곽선):
 *   · 초상화 7인(도윤·브라스·볼칸·철화·테슬라·크로노스·톱니 갈퀴단) × 감정 7종(normal·smile·angry·shock·sad·deter·smug)
 *   · 주인공 도윤(GameSprites.player·brass) · 잡몹 3종(grunt·drone·heavy) · 보스 4인(volkan·cheolhwa·tesla·chronos)
 *   · 배경 4구역(조립 라인·용접 홀·압축실·시계 심장부) + 스토리 배경 2종(workshop·sunrise) + drawFloor
 *   · GameFX 파티클/링/텍스트 · 픽업(bolt·belt) · bossWarn
 *   · 팔레트/필터 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/027-gear-brawler-sprites.v2.js"></script> → window.GearBrawlerSpritesV2
 *   예) GearBrawlerSpritesV2.drawBG(ctx, t, 0); GearBrawlerSpritesV2.drawFloor(ctx, t, 0);
 *       GearBrawlerSpritesV2.GameSprites.player(ctx, p, t); GearBrawlerSpritesV2.GameSprites.boss(ctx, b, t, 0);
 *       GearBrawlerSpritesV2.drawPortrait(ctx, 'doyun', 'deter', 195, 340, 2.3, t);
 *       GearBrawlerSpritesV2.setFilter('sepia'); GearBrawlerSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/027-gear-brawler-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
  /* 원본 게임의 전역 P(플레이어) 참조는 독립 모듈에서 null 처리 */
  var P = null;
  var EMO_NAME = { normal: '보통', smile: '미소', angry: '격노', shock: '경악', sad: '슬픔', deter: '결의', smug: '여유' };
const W=390,H=800,FLOOR=640,TAU=Math.PI*2;
const SS=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1)));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hexA(hex,a){ let h=hex.replace('#',''); if(h.length===3) h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
function ol(c,lw){ c.strokeStyle='#07080b'; c.lineWidth=lw||3; c.lineJoin='round'; c.lineCap='round'; }
function fillOl(c,fill,lw){ c.fillStyle=fill; c.fill(); ol(c,lw||3); c.stroke(); }
function lgrad(c,x0,y0,x1,y1,stops){ const gr=c.createLinearGradient(x0,y0,x1,y1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rgrad(c,x,y,r0,r1,stops){ const gr=c.createRadialGradient(x,y,r0,x,y,r1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rivet(c,x,y,r){ c.fillStyle='#2a2118'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.fillStyle='rgba(255,235,180,.9)'; c.beginPath(); c.arc(x-r*0.28,y-r*0.28,r*0.42,0,TAU); c.fill(); }
const ZONES=[
 {name:'1구역 · 조립 라인',short:'조립 라인',bossName:'보일러 감독 볼칸',bossShort:'볼칸',relic:'녹슨 톱니',relicDesc:'볼칸의 보일러실에서 떨어진 첫 번째 톱니. 아직 온기가 남아 있다.',
  pal:{sky0:'#06101c',sky1:'#1b3a56',glow:'#8fd8ff',accent:'#ffc24a',metal:'#9fb4c9',dark:'#243244',belt:'#3b5068',haze:'#7fb6e6'},beltDir:1,beltSpd:40},
 {name:'2구역 · 용접 홀',short:'용접 홀',bossName:'압연 여왕 철화',bossShort:'철화',relic:'불꽃 코일',relicDesc:'식지 않는 철화의 압연 롤러에 감겨 있던 구리 코일.',
  pal:{sky0:'#190a04',sky1:'#63280f',glow:'#ff9a3c',accent:'#ffd24a',metal:'#c7a27a',dark:'#3a2620',belt:'#5a3a2a',haze:'#ff9a58'},beltDir:-1,beltSpd:46},
 {name:'3구역 · 압축실',short:'압축실',bossName:'고전압 기관사 테슬라',bossShort:'테슬라',relic:'강철 심장',relicDesc:'테슬라가 훔쳐 심장 대신 끼워 넣은 예비 코어. 아직 푸른 불꽃이 튄다.',
  pal:{sky0:'#0c091b',sky1:'#2e2458',glow:'#b38cff',accent:'#ff7ad9',metal:'#a9a2cf',dark:'#2c2748',belt:'#4a4078',haze:'#a98cff'},beltDir:1,beltSpd:54},
 {name:'4구역 · 시계 심장부',short:'시계 심장부',bossName:'시계심장 크로노스',bossShort:'크로노스',relic:'태엽 청사진',
  relicDesc:'성채의 심장을 설계한 최초의 도면. 모서리에 크로노스의 필체가 남아 있다.',
  pal:{sky0:'#03130f',sky1:'#10463a',glow:'#7dffd0',accent:'#ffd76a',metal:'#b7cfae',dark:'#1c3a31',belt:'#2f5a4c',haze:'#7dffd0'},beltDir:-1,beltSpd:60}
];
const PARTS=[
 {k:'arm',name:'증기 팔',eff:'펀치 위력 +1',lore:'피스톤 건틀릿 — 감을수록 펀치가 무거워진다.'},
 {k:'gear',name:'톱니 투척기',eff:'던지기 위력 +1',lore:'투척 톱니 — 던진 부품과 적을 크게 터뜨린다.'},
 {k:'coil',name:'압력 코일',eff:'최대 HP +2',lore:'구리 압력 코일 — 버티는 몸을 만든다.'}
];
const CODEX=[
 {k:'grunt',name:'태엽 기계병',desc:'조립 라인을 채우는 양산형 병사. 태엽이 풀리면 멈춘다.'},
 {k:'drone',name:'용접 드론',desc:'낮게 떠다니며 용접 불꽃을 흘리는 정찰 드론.'},
 {k:'heavy',name:'증기 중장갑',desc:'증기를 뿜는 중갑형. 느리지만 한 방이 무겁다.'},
 {k:'boss',name:'공장장 4인',desc:'볼칸·철화·테슬라·크로노스 — 구역을 장악한 관리자들.'}
];

/* ---------- 스토리 (프롤로그 + 4장 + 엔딩/후일담 + 진엔딩 = 58컷) ---------- */
const CHARS={
 doyun:{name:'도윤',color:'#ff9a52'},
 brass:{name:'브라스',color:'#ffd76a'},
 volkan:{name:'볼칸',color:'#ff7b4a'},
 cheolhwa:{name:'철화',color:'#ff6b84'},
 tesla:{name:'테슬라',color:'#7ce6ff'},
 chronos:{name:'크로노스',color:'#ffe08a'},
 looter:{name:'톱니 갈퀴단',color:'#ff6b6b'}
};
const GLOW={};
function glow(col){ if(GLOW[col]) return GLOW[col]; const c2=document.createElement('canvas'); c2.width=c2.height=64; const x=c2.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,.95)'); gr.addColorStop(0.25,hexA(col,0.85)); gr.addColorStop(0.6,hexA(col,0.28)); gr.addColorStop(1,hexA(col,0)); x.fillStyle=gr; x.fillRect(0,0,64,64); GLOW[col]=c2; return c2; }
function drawGlow(c,x,y,r,col,a){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=a==null?1:a; c.drawImage(glow(col),x-r,y-r,r*2,r*2); c.restore(); }
function jitterBolt(c,x0,y0,x1,y1,col,a,lw,seed){
  const dx=x1-x0, dy=y1-y0, len=Math.hypot(dx,dy)||1, nx=-dy/len, ny=dx/len, n=Math.max(3,Math.floor(len/22));
  c.save(); c.strokeStyle=col; c.lineCap='round'; c.lineJoin='round';
  for(let pass=0;pass<2;pass++){ c.lineWidth=pass?lw*0.6:lw*2.6; c.globalAlpha=pass?a:a*0.32; c.beginPath(); c.moveTo(x0,y0);
    for(let i=1;i<n;i++){ const k=i/n; const off=Math.sin(seed+i*12.9898)*Math.sin(seed*0.37+i*4.7)*18*Math.sin(k*Math.PI); c.lineTo(x0+dx*k+nx*off, y0+dy*k+ny*off); }
    c.lineTo(x1,y1); c.stroke(); }
  c.restore();
}
const FX={
  parts:[], rings:[], steams:[], texts:[], bolts:[], ghosts:[],
  shk:0, hitStop:0, flash:0, flashCol:'#ffffff', lines:0, linesCol:'#ffffff',
  reset(){ this.parts.length=0; this.rings.length=0; this.steams.length=0; this.texts.length=0; this.bolts.length=0; this.ghosts.length=0; this.shk=0; this.hitStop=0; this.flash=0; this.lines=0; },
  burst(x,y,col,n,spd){ n=n||8; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(0.3,1)*(spd||240); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:rnd(.18,.42),max:.42,col:col||'#ffd76a',g:900,r:rnd(2,4)}); } },
  spark(x,y,dx,dy,col,n){ n=n||6; for(let i=0;i<n;i++){ const a=Math.atan2(dy,dx)+rnd(-0.75,0.75), s=rnd(150,440); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.14,.34),max:.34,col:col||'#ffe08a',g:600,r:rnd(1.5,3)}); } },
  steam(x,y,n,scale,col){ n=n||3; for(let i=0;i<n;i++) this.steams.push({x:x+rnd(-6,6),y:y+rnd(-4,4),vx:rnd(-14,14),vy:rnd(-46,-22),life:rnd(.6,1.25),max:1.25,size:rnd(8,14)*(scale||1),col:col||'#dfe8f0',a:rnd(.16,.30)}); },
  ring(x,y,r0,r1,col,life,lw){ this.rings.push({x,y,r:r0,r0,r1,col:col||'#ffffff',life:life||.36,max:life||.36,lw:lw||4}); },
  text(x,y,str,col,size,life,vy){ this.texts.push({x,y,str,col:col||'#ffffff',size:size||14,life:life||.75,max:life||.75,vy:vy==null?-46:vy}); },
  bolt(x0,y0,x1,y1,col,life,lw){ this.bolts.push({x0,y0,x1,y1,col:col||'#bfe9ff',life:life||.16,max:life||.16,lw:lw||3,seed:Math.random()*1000}); },
  ghost(x,y,face){ this.ghosts.push({x,y,face,life:.22,max:.22}); },
  shake(a){ this.shk=Math.max(this.shk,a); },
  hit(t){ this.hitStop=Math.max(this.hitStop,t); },
  flashS(a,col){ this.flash=Math.max(this.flash,a); this.flashCol=col||'#ffffff'; },
  focus(n,col){ this.lines=n; this.linesCol=col||'#ffffff'; },
  update(dt){
    for(let i=this.parts.length-1;i>=0;i--){ const p=this.parts[i]; p.life-=dt; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.vx*=0.98; if(p.life<=0) this.parts.splice(i,1); }
    for(let i=this.steams.length-1;i>=0;i--){ const s=this.steams[i]; s.life-=dt; s.x+=s.vx*dt; s.y+=s.vy*dt; s.size+=dt*12; s.vy*=0.99; if(s.life<=0) this.steams.splice(i,1); }
    for(let i=this.rings.length-1;i>=0;i--){ const r=this.rings[i]; r.life-=dt; const k=1-clamp(r.life/r.max,0,1); r.r=lerp(r.r0,r.r1,k*k*(3-2*k)); if(r.life<=0) this.rings.splice(i,1); }
    for(let i=this.texts.length-1;i>=0;i--){ const t=this.texts[i]; t.life-=dt; t.y+=t.vy*dt; t.vy*=0.92; if(t.life<=0) this.texts.splice(i,1); }
    for(let i=this.bolts.length-1;i>=0;i--){ const b=this.bolts[i]; b.life-=dt; if(b.life<=0) this.bolts.splice(i,1); }
    for(let i=this.ghosts.length-1;i>=0;i--){ const gh=this.ghosts[i]; gh.life-=dt; if(gh.life<=0) this.ghosts.splice(i,1); }
    if(this.parts.length>240) this.parts.splice(0,this.parts.length-240);
    this.shk=Math.max(0,this.shk-dt*34); this.hitStop=Math.max(0,this.hitStop-dt); this.flash=Math.max(0,this.flash-dt*2.6); this.lines=Math.max(0,this.lines-dt*2.2);
  },
  draw(c){
    for(const s of this.steams){ const a=clamp(s.life/s.max,0,1)*s.a; c.save(); c.globalAlpha=a; c.drawImage(glow(s.col), s.x-s.size, s.y-s.size, s.size*2, s.size*2); c.restore(); }
    c.save(); c.globalCompositeOperation='lighter';
    for(const gh of this.ghosts){ const a=clamp(gh.life/gh.max,0,1)*0.42; c.globalAlpha=a; c.fillStyle='#6fe3ff'; c.beginPath(); c.ellipse(gh.x,gh.y-46,18,40,0,0,TAU); c.fill(); c.beginPath(); c.arc(gh.x+gh.face*2,gh.y-82,12,0,TAU); c.fill(); }
    for(const r of this.rings){ const a=clamp(r.life/r.max,0,1); c.globalAlpha=a; c.strokeStyle=r.col; c.lineWidth=r.lw*(0.4+a); c.beginPath(); c.arc(r.x,r.y,r.r,0,TAU); c.stroke(); }
    for(const b of this.bolts){ const a=clamp(b.life/b.max,0,1); jitterBolt(c,b.x0,b.y0,b.x1,b.y1,b.col,a,b.lw,b.seed); }
    for(const p of this.parts){ const a=clamp(p.life/p.max,0,1); c.globalAlpha=a; c.fillStyle=p.col; const l=Math.hypot(p.vx,p.vy)*0.02+2; c.save(); c.translate(p.x,p.y); c.rotate(Math.atan2(p.vy,p.vx)); c.fillRect(-l,-p.r*0.5,l*2,p.r); c.restore(); }
    c.restore();
    for(const t of this.texts){ const a=clamp(t.life/t.max*1.6,0,1); c.save(); c.globalAlpha=a; c.font='900 '+t.size+'px system-ui,"Malgun Gothic",sans-serif'; c.textAlign='center'; c.lineWidth=4; c.strokeStyle='rgba(0,0,0,.85)'; c.strokeText(t.str,t.x,t.y); c.fillStyle=t.col; c.fillText(t.str,t.x,t.y); c.restore(); }
    c.textAlign='left';
  }
};
function off(){ const c2=document.createElement('canvas'); c2.width=W*SS; c2.height=H*SS; const x=c2.getContext('2d'); x.scale(SS,SS); return {c:c2,x:x}; }
const STATIC={}, MID={}; let VIG=null;
function vig(){ if(VIG) return VIG; const o=off(); const gr=o.x.createRadialGradient(W/2,H*0.46,H*0.22,W/2,H*0.5,H*0.78); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(0.62,'rgba(0,0,0,.10)'); gr.addColorStop(1,'rgba(0,0,0,.62)'); o.x.fillStyle=gr; o.x.fillRect(0,0,W,H); VIG=o.c; return VIG; }

function makeZoneFar(z){
  const o=off(), x=o.x, p=ZONES[z].pal;
  let gr=x.createLinearGradient(0,0,0,FLOOR+40); gr.addColorStop(0,p.sky0); gr.addColorStop(0.58,p.sky1); gr.addColorStop(1,p.dark);
  x.fillStyle=gr; x.fillRect(0,0,W,H);
  x.fillStyle=rgrad(x,W/2,190,10,340,[[0,hexA(p.glow,0.26)],[1,hexA(p.glow,0)]]); x.fillRect(0,0,W,FLOOR+40);
  // blueprint grid
  x.strokeStyle='rgba(150,200,255,.065)'; x.lineWidth=1;
  for(let gx=0;gx<W;gx+=26){ x.beginPath(); x.moveTo(gx+0.5,0); x.lineTo(gx+0.5,FLOOR); x.stroke(); }
  for(let gy=0;gy<FLOOR;gy+=26){ x.beginPath(); x.moveTo(0,gy+0.5); x.lineTo(W,gy+0.5); x.stroke(); }
  // blueprint arcs
  x.strokeStyle='rgba(160,210,255,.11)'; x.lineWidth=1.5;
  for(const q of [[60,130,86],[330,250,116],[195,210,158]]){ x.beginPath(); x.arc(q[0],q[1],q[2],0,TAU); x.stroke(); }
  x.setLineDash([7,7]); x.beginPath(); x.moveTo(0,318); x.lineTo(W,318); x.stroke(); x.setLineDash([]);
  const dk=hexA(p.sky0,0.86), dk2=hexA(p.dark,0.9);
  if(z===0){
    // 먼 공장 지붕 톱니 + 굴뚝 + 시계탑 + 갠트리 크레인
    x.fillStyle=dk; x.beginPath(); x.moveTo(0,470);
    for(let i=0;i<7;i++){ x.lineTo(i*60,470); x.lineTo(i*60+30,430); x.lineTo(i*60+60,470); } x.lineTo(W,FLOOR); x.lineTo(0,FLOOR); x.closePath(); x.fill();
    x.fillRect(30,205,26,265); x.fillRect(18,205,50,12);
    x.fillRect(330,60,60,580); x.beginPath(); x.moveTo(318,60); x.lineTo(360,16); x.lineTo(402,60); x.closePath(); x.fill();
    x.fillStyle=hexA(p.glow,0.22); x.beginPath(); x.arc(360,150,20,0,TAU); x.fill();
    x.fillStyle=dk2; x.fillRect(0,112,W,13); x.fillRect(240,104,34,12); x.fillRect(253,116,4,130); // crane
    x.beginPath(); x.arc(255,258,10,0.3,Math.PI*1.4); x.lineWidth=5; x.strokeStyle=dk2; x.stroke();
    // 반쯤 조립된 기계 병사 실루엣 (배경 행잉)
    x.fillStyle='rgba(10,20,32,.55)';
    for(let i=0;i<5;i++){ const bx=36+i*76, by=498+((i%2)*14); x.fillRect(bx,by,26,44); x.beginPath(); x.arc(bx+13,by-12,10,0,TAU); x.fill(); x.fillRect(bx+4,by+44,7,20); x.fillRect(bx+15,by+44,7,20); }
  } else if(z===1){
    // 용접 홀: 거대한 용광로 아치 2기 + 덕트 + 용접 로봇 팔
    x.fillStyle=dk; x.fillRect(0,58,W,26); x.fillRect(0,84,24,300); x.fillRect(W-24,84,24,300);
    for(const fx of [28,254]){
      x.fillStyle=dk; x.beginPath(); x.moveTo(fx-14,FLOOR); x.lineTo(fx-14,330); x.quadraticCurveTo(fx+50,250,fx+114,330); x.lineTo(fx+114,FLOOR); x.closePath(); x.fill();
      x.fillStyle='#0a0604'; rr(x,fx+12,392,76,56,10); x.fill();
      x.fillStyle=dk2; x.fillRect(fx-20,372,16,268); x.fillRect(fx+118,372,16,268);
    }
    // 배경 크레인 체인
    x.strokeStyle=dk; x.lineWidth=4; for(let i=0;i<4;i++){ x.beginPath(); x.moveTo(110+i*62,84); x.lineTo(110+i*62,150+(i%2)*40); x.stroke(); }
    // 용접 로봇 팔 실루엣
    x.strokeStyle=dk2; x.lineWidth=12; x.lineCap='round';
    x.beginPath(); x.moveTo(140,240); x.lineTo(178,282); x.lineTo(160,330); x.stroke();
    x.beginPath(); x.moveTo(252,236); x.lineTo(216,286); x.lineTo(236,332); x.stroke();
    x.fillStyle=dk2; x.beginPath(); x.arc(140,240,12,0,TAU); x.fill(); x.beginPath(); x.arc(252,236,12,0,TAU); x.fill();
  } else if(z===2){
    // 압축실: 유압 프레스 3기 + 압력 게이지 + 버팀보
    for(const px of [46,163,280]){
      x.fillStyle=dk; x.fillRect(px,0,36,214); x.fillRect(px-12,196,60,22);
      x.fillStyle=dk2; x.fillRect(px-18,300,72,14); x.fillRect(px-4,314,44,230);
      x.fillStyle=hexA(p.sky0,0.8); x.fillRect(px+2,540,32,100);
    }
    for(const gx of [[104,118,34],[286,126,28],[195,92,24]]){
      x.fillStyle=dk; x.beginPath(); x.arc(gx[0],gx[1],gx[2],0,TAU); x.fill();
      x.strokeStyle=hexA(p.glow,0.35); x.lineWidth=2; x.beginPath(); x.arc(gx[0],gx[1],gx[2]-6,0,TAU); x.stroke();
      x.fillStyle=hexA(p.accent,0.55); for(let k=0;k<8;k++){ const a=k*TAU/8; x.fillRect(gx[0]+Math.cos(a)*(gx[2]-9)-1.5,gx[1]+Math.sin(a)*(gx[2]-9)-1.5,3,3); }
    }
    // 격자 보
    x.strokeStyle=hexA(p.metal,0.14); x.lineWidth=2;
    for(let i=0;i<5;i++){ x.beginPath(); x.moveTo(0,380+i*50); x.lineTo(W,330+i*50); x.stroke(); x.beginPath(); x.moveTo(0,330+i*50); x.lineTo(W,380+i*50); x.stroke(); }
  } else {
    // 시계 심장부: 거대 시계판 + 고딕 기둥
    const cx=195, cy=205, R=118;
    x.fillStyle=dk; x.beginPath(); x.arc(cx,cy,R+12,0,TAU); x.fill();
    x.fillStyle=hexA(p.sky0,0.92); x.beginPath(); x.arc(cx,cy,R-4,0,TAU); x.fill();
    x.strokeStyle=hexA(p.glow,0.4); x.lineWidth=2; x.beginPath(); x.arc(cx,cy,R-18,0,TAU); x.stroke(); x.beginPath(); x.arc(cx,cy,R-46,0,TAU); x.stroke();
    x.fillStyle=hexA(p.accent,0.8);
    for(let k=0;k<12;k++){ const a=k*TAU/12; x.save(); x.translate(cx+Math.cos(a)*(R-30),cy+Math.sin(a)*(R-30)); x.rotate(a); x.fillRect(-6,-2.5, k%3===0?16:10, 5); x.restore(); }
    x.fillStyle=dk; x.fillRect(0,0,26,FLOOR); x.fillRect(W-26,0,26,FLOOR);
    x.fillStyle=hexA(p.accent,0.35); x.fillRect(20,120,6,30); x.fillRect(W-26,120,6,30); x.fillRect(20,420,6,30); x.fillRect(W-26,420,6,30);
    // 아치 창
    x.fillStyle=hexA(p.glow,0.08);
    x.beginPath(); x.moveTo(44,FLOOR); x.lineTo(44,360); x.quadraticCurveTo(44,300,70,300); x.quadraticCurveTo(96,300,96,360); x.lineTo(96,FLOOR); x.fill();
    x.beginPath(); x.moveTo(W-96,FLOOR); x.lineTo(W-96,360); x.quadraticCurveTo(W-96,300,W-70,300); x.quadraticCurveTo(W-44,300,W-44,360); x.lineTo(W-44,FLOOR); x.fill();
  }
  // 바닥 아래 그라데이션 (floor live overlay에서 덮음)
  gr=x.createLinearGradient(0,FLOOR-70,0,FLOOR+20); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,.55)');
  x.fillStyle=gr; x.fillRect(0,FLOOR-70,W,90);
  return o.c;
}
function makeZoneMid(z){
  const o=off(), x=o.x, p=ZONES[z].pal, m=hexA(p.metal,0.5), d='rgba(7,8,11,.85)';
  x.lineCap='round';
  // 수평 증기 파이프 2줄 + 밸브 + 세로 파이프
  function pipe(x0,y0,x1,y1,w){ x.strokeStyle=d; x.lineWidth=w+5; x.beginPath(); x.moveTo(x0,y0); x.lineTo(x1,y1); x.stroke(); x.strokeStyle=m; x.lineWidth=w; x.beginPath(); x.moveTo(x0,y0); x.lineTo(x1,y1); x.stroke(); x.strokeStyle=hexA('#ffffff',0.16); x.lineWidth=Math.max(1,w*0.22); x.beginPath(); x.moveTo(x0,y0-w*0.26); x.lineTo(x1,y1-w*0.26); x.stroke(); }
  if(z===0){
    pipe(-10,352,150,352,11); pipe(150,352,150,560,11); pipe(250,360,W+10,360,13); pipe(300,360,300,520,9);
    x.fillStyle='#c0392b'; x.beginPath(); x.arc(110,340,12,0,TAU); x.fill(); ol(x,3); x.stroke();
    x.strokeStyle='#ffd76a'; x.lineWidth=3; x.beginPath(); x.moveTo(110,340); x.lineTo(122,328); x.stroke();
  } else if(z===1){
    pipe(-10,112,W+10,112,12); pipe(130,112,130,240,10); pipe(270,112,270,250,10);
    pipe(-10,430,96,430,10); pipe(W+10,430,W-96,430,10);
  } else if(z===2){
    pipe(-10,300,60,300,12); pipe(W+10,288,W-60,288,12); pipe(60,300,60,FLOOR-120,9); pipe(W-60,288,W-60,FLOOR-120,9);
    x.fillStyle=hexA(p.glow,0.5); x.fillRect(0,486,W,3); x.fillRect(0,522,W,3);
  } else {
    pipe(-10,452,W+10,452,12); pipe(40,452,40,FLOOR-80,9); pipe(W-40,452,W-40,FLOOR-80,9);
    x.fillStyle=hexA(p.accent,0.4); for(let k=0;k<10;k++){ x.fillRect(20+k*39,440,4,4); }
  }
  return o.c;
}
function makeWorkshop(){
  const o=off(), x=o.x;
  let gr=x.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#2b1a12'); gr.addColorStop(0.55,'#1d120c'); gr.addColorStop(1,'#0d0806');
  x.fillStyle=gr; x.fillRect(0,0,W,H);
  // 판자 벽
  x.strokeStyle='rgba(0,0,0,.35)'; x.lineWidth=2; for(let i=0;i<12;i++){ x.beginPath(); x.moveTo(i*36+8,0); x.lineTo(i*36+8,FLOOR); x.stroke(); }
  // 창문 (밤하늘 + 달)
  x.fillStyle='#0a1220'; x.fillRect(238,118,132,208);
  gr=x.createLinearGradient(0,118,0,326); gr.addColorStop(0,'#0b1c3a'); gr.addColorStop(1,'#24426b'); x.fillStyle=gr; x.fillRect(242,122,124,200);
  x.fillStyle='rgba(255,244,200,.9)'; x.beginPath(); x.arc(336,166,17,0,TAU); x.fill();
  x.fillStyle=rgrad(x,336,166,4,52,[[0,'rgba(255,240,190,.45)'],[1,'rgba(255,240,190,0)']]); x.beginPath(); x.arc(336,166,52,0,TAU); x.fill();
  x.fillStyle='rgba(255,255,255,.75)'; for(const s of [[262,150],[280,190],[300,140],[256,240],[286,280],[352,250]]) x.fillRect(s[0],s[1],2,2);
  x.fillStyle='#0a0f18'; x.beginPath(); x.moveTo(242,300); x.lineTo(262,270); x.lineTo(282,296); x.lineTo(310,262); x.lineTo(342,300); x.lineTo(366,272); x.lineTo(366,322); x.lineTo(242,322); x.closePath(); x.fill();
  x.strokeStyle='#3a2416'; x.lineWidth=8; x.strokeRect(238,118,132,208); x.beginPath(); x.moveTo(304,118); x.lineTo(304,326); x.moveTo(238,222); x.lineTo(370,222); x.stroke();
  // 선반 + 병/부품
  x.fillStyle='#2e1c12'; x.fillRect(24,236,150,12);
  x.fillStyle='#3d5a6b'; x.fillRect(40,196,22,40); x.fillStyle='#c0392b'; x.fillRect(72,206,18,30); x.fillStyle='#c9a227'; x.fillRect(100,190,26,46); x.fillStyle='#6b7d8f'; x.fillRect(138,204,22,32);
  x.strokeStyle='rgba(0,0,0,.5)'; x.lineWidth=2; x.strokeRect(40,196,22,40); x.strokeRect(72,206,18,30); x.strokeRect(100,190,26,46); x.strokeRect(138,204,22,32);
  // 작업대
  x.fillStyle='#2a1810'; x.fillRect(0,486,W,40); x.fillStyle='#3b2317'; x.fillRect(0,486,W,10);
  x.fillStyle='#15100c'; x.fillRect(20,526,22,114); x.fillRect(344,526,22,114);
  // 작업대 위 공구
  x.strokeStyle='#8b95a3'; x.lineWidth=6; x.lineCap='round'; x.beginPath(); x.moveTo(40,480); x.lineTo(92,474); x.stroke(); x.beginPath(); x.arc(98,473,9,0.4,Math.PI*1.5); x.stroke();
  x.fillStyle='#6b4a2a'; x.fillRect(220,462,50,24); x.fillStyle='#9aa3b0'; x.fillRect(208,458,20,32);
  x.fillStyle='#c9a227'; x.beginPath(); x.moveTo(190,486); x.lineTo(198,462); x.lineTo(206,486); x.fill();
  // 바닥
  x.fillStyle='#17100c'; x.fillRect(0,FLOOR,W,H-FLOOR); x.fillStyle='rgba(255,200,120,.06)'; x.fillRect(0,FLOOR,W,8);
  return o.c;
}
function makeSunrise(){
  const o=off(), x=o.x;
  let gr=x.createLinearGradient(0,0,0,FLOOR+40); gr.addColorStop(0,'#0c1830'); gr.addColorStop(0.42,'#3b3a63'); gr.addColorStop(0.62,'#d3744a'); gr.addColorStop(0.74,'#ffce7a'); gr.addColorStop(1,'#3a2a26');
  x.fillStyle=gr; x.fillRect(0,0,W,H);
  x.fillStyle=rgrad(x,280,446,10,220,[[0,'rgba(255,236,170,.95)'],[0.25,'rgba(255,200,110,.55)'],[1,'rgba(255,180,90,0)']]); x.fillRect(0,150,W,520);
  x.fillStyle='#fff3c4'; x.beginPath(); x.arc(280,446,44,0,TAU); x.fill();
  // 구름 띠
  x.fillStyle='rgba(255,190,140,.22)'; for(const cl of [[40,330,150,14],[220,300,130,10],[90,380,110,8],[270,360,90,7]]){ x.beginPath(); x.ellipse(cl[0],cl[1],cl[2],cl[3],0,0,TAU); x.fill(); }
  // 도시 스카이라인 + 시계탑
  x.fillStyle='#1c1a2b'; x.beginPath(); x.moveTo(0,FLOOR);
  const hs=[[0,40],[20,58],[44,36],[70,66],[98,44],[124,74],[152,52],[206,44],[236,64],[264,40],[290,58],[318,34],[344,60],[372,44],[390,50]];
  for(const h of hs) x.lineTo(h[0],FLOOR-h[1]*1.6); x.lineTo(W,FLOOR); x.closePath(); x.fill();
  x.fillRect(176,FLOOR-210,30,210); x.beginPath(); x.moveTo(168,FLOOR-210); x.lineTo(191,FLOOR-252); x.lineTo(214,FLOOR-210); x.closePath(); x.fill();
  x.fillStyle=hexA('#ffd76a',0.85); x.beginPath(); x.arc(191,FLOOR-170,10,0,TAU); x.fill();
  x.fillStyle='rgba(255,220,150,.5)'; for(const w of [[210,580],[246,596],[300,586],[60,590],[110,576]]) x.fillRect(w[0],w[1],5,7);
  x.fillStyle='rgba(8,6,10,.65)'; x.fillRect(0,FLOOR,W,H-FLOOR);
  return o.c;
}
function getStatic(kind){ const k=String(kind); if(!STATIC[k]){ STATIC[k]=(typeof kind==='number')?makeZoneFar(kind):(kind==='workshop'?makeWorkshop():makeSunrise()); } return STATIC[k]; }
function getMid(z){ if(!MID[z]) MID[z]=makeZoneMid(z); return MID[z]; }

function gearPath(teeth,r){
  const key=teeth+'|'+r; if(gearPath[key]) return gearPath[key];
  const p=new Path2D(), R=r*1.16, r0=r*0.9, st=TAU/teeth;
  for(let i=0;i<teeth;i++){ const a=i*st;
    const pts=[[a,r0],[a+st*0.10,R],[a+st*0.36,R],[a+st*0.46,r0]];
    for(let j=0;j<pts.length;j++){ const px=Math.cos(pts[j][0])*pts[j][1], py=Math.sin(pts[j][0])*pts[j][1]; if(i===0&&j===0) p.moveTo(px,py); else p.lineTo(px,py); }
    const an=(i+1)*st; p.lineTo(Math.cos(an)*r0, Math.sin(an)*r0);
  }
  p.closePath(); p.moveTo(r*0.3,0); p.arc(0,0,r*0.3,0,TAU,true);
  gearPath[key]=p; return p;
}
const GEARS={};
GEARS[0]=[[46,150,44,10,0.30,1],[336,104,34,8,-0.42,1],[196,84,26,8,0.46,-1],[96,320,22,8,-0.55,1],[300,330,28,10,0.38,-1]];
GEARS[1]=[[52,250,40,9,0.34,1],[338,200,36,9,-0.4,-1],[196,120,30,8,0.3,1],[300,470,26,8,-0.5,1]];
GEARS[2]=[[30,200,40,9,0.36,1],[360,220,36,9,-0.4,-1],[196,210,30,8,0.28,-1],[120,480,24,8,0.5,1],[268,486,24,8,-0.46,-1]];
GEARS[3]=[[54,330,36,9,0.34,1],[338,330,36,9,-0.34,-1],[70,92,30,8,-0.4,1],[322,86,30,8,0.42,-1]];
function drawGear(c,x,y,r,teeth,rot,face,edge,hi){
  c.save(); c.translate(x,y); c.rotate(rot);
  const p=gearPath(teeth,r);
  c.fillStyle=face; c.fill(p,'evenodd');
  c.lineWidth=Math.max(2,r*0.09); c.strokeStyle=edge; c.lineJoin='round'; c.stroke(p);
  c.strokeStyle=hi; c.lineWidth=Math.max(1.5,r*0.09); c.beginPath(); c.arc(0,0,r*0.62,-2.5,-1.3); c.stroke(); c.beginPath(); c.arc(0,0,r*0.62,0.6,1.6); c.stroke();
  c.fillStyle=edge; c.beginPath(); c.arc(0,0,r*0.3,0,TAU); c.fill();
  c.fillStyle=hi; c.beginPath(); c.arc(0,0,r*0.12,0,TAU); c.fill();
  c.restore();
}
function drawBG(c,t,kind,opt){
  opt=opt||{}; const px=opt.px==null?1:opt.px, zone=(typeof kind==='number');
  c.drawImage(getStatic(kind),0,0,W,H);
  if(zone){
    const p=ZONES[kind].pal, sw=Math.sin(t*0.32)*6*px;
    // far gears
    c.save(); c.translate(sw,0);
    const gg=GEARS[kind];
    for(let i=0;i<gg.length;i++){ const q=gg[i]; const face=hexA(p.metal,0.20+0.10*(i%2)), hi=hexA(p.glow,0.5); drawGear(c,q[0],q[1],q[2],q[3],t*q[4]*q[5]+i,face,'rgba(7,8,11,.75)',hi); }
    c.restore();
    // mid pipes w/ parallax
    const sw2=Math.sin(t*0.48+1)*8*px;
    c.drawImage(getMid(kind),sw2,0,W,H);
    drawZoneLive(c,t,kind,px);
  } else if(kind==='workshop'){ drawWorkshopLive(c,t); }
  else { drawSunriseLive(c,t); }
}
function drawZoneLive(c,t,z,px){
  const p=ZONES[z].pal;
  if(z===0){
    for(const lx of [64,326]){ const fl=0.75+0.25*Math.sin(t*6+lx); drawGlow(c,lx,214,54+6*fl,p.glow,0.5*fl); c.fillStyle='rgba(220,245,255,.9)'; c.beginPath(); c.arc(lx,212,5,0,TAU); c.fill(); c.fillStyle='rgba(20,30,40,.9)'; c.fillRect(lx-9,176,18,8); }
    if(Math.random()<0.08) FX.steam(300,520,1,0.8,'#cfe6f5');
    if(Math.random()<0.10) FX.spark(120,388,rnd(-1,1),rnd(-1,0.4),'#ffe08a',3);
  } else if(z===1){
    for(const fx of [28,254]){ const fl=0.7+0.3*Math.sin(t*5+fx); drawGlow(c,fx+50,420,86,p.glow,0.55*fl); c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5*fl; c.fillStyle=p.glow; c.fillRect(fx+16,400,68,40); c.restore(); }
    if(Math.random()<0.22) FX.spark(164,332,rnd(-1,0.2),rnd(-0.6,0.6),'#ffd47a',4);
    if(Math.random()<0.18) FX.spark(232,332,rnd(-0.2,1),rnd(-0.6,0.6),'#ffd47a',4);
    if(Math.random()<0.12) FX.parts.push({x:rnd(60,330),y:FLOOR-20,vx:rnd(-20,20),vy:rnd(-120,-50),life:rnd(.6,1.2),max:1.2,col:'#ff9a3c',g:-30,r:rnd(1.5,2.5)});
  } else if(z===2){
    for(let i=0;i<3;i++){ const px0=[46,163,280][i], ph=t*1.35+i*2.1; const d=0.5+0.5*Math.sin(ph); const py=200+d*72;
      c.fillStyle='#3a3560'; c.fillRect(px0+4,py,28,20); ol(c,3); c.strokeRect(px0+4,py,28,20);
      c.strokeStyle=hexA(p.glow,0.55); c.lineWidth=3; c.beginPath(); c.moveTo(px0-8,330); c.lineTo(px0+52,330); c.stroke();
      if(d>0.94 && Math.random()<0.3) FX.spark(px0+18,344,rnd(-1,1),rnd(-0.6,0.2),'#d9c6ff',4);
      if(d>0.9) drawGlow(c,px0+18,336,40,p.glow,0.35);
    }
    drawGlow(c,104,118,18,p.glow,0.35+0.15*Math.sin(t*4));
    drawGlow(c,286,126,16,p.glow,0.3+0.15*Math.sin(t*3.4+1));
  } else {
    // 시계 심장부: 바늘 + 심장 코어 + 진자
    const cx=195, cy=205;
    const ha=t*0.35, ma=t*1.9;
    c.save(); c.translate(cx,cy);
    c.strokeStyle='rgba(7,8,11,.9)'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(ha-Math.PI/2)*62,Math.sin(ha-Math.PI/2)*62); c.stroke();
    c.strokeStyle=hexA(p.accent,0.95); c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(ha-Math.PI/2)*62,Math.sin(ha-Math.PI/2)*62); c.stroke();
    c.strokeStyle='rgba(7,8,11,.9)'; c.lineWidth=7; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(ma-Math.PI/2)*92,Math.sin(ma-Math.PI/2)*92); c.stroke();
    c.strokeStyle=hexA(p.glow,0.95); c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(ma-Math.PI/2)*92,Math.sin(ma-Math.PI/2)*92); c.stroke();
    const pulse=0.5+0.5*Math.sin(t*3.2);
    drawGlow(c,0,0,58+pulse*16,p.glow,0.7); drawGlow(c,0,0,26,p.accent,0.8);
    c.fillStyle='#fff5d0'; c.beginPath(); c.arc(0,0,7+pulse*2,0,TAU); c.fill();
    c.restore();
    // 진자
    const sw=Math.sin(t*1.8)*0.5; c.save(); c.translate(cx,410); c.rotate(sw);
    c.strokeStyle=hexA(p.accent,0.7); c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(0,96); c.stroke();
    c.fillStyle=hexA(p.accent,0.85); c.beginPath(); c.arc(0,108,15,0,TAU); c.fill(); ol(c,3); c.stroke(); c.restore();
    if(Math.random()<0.06) FX.spark(cx+rnd(-90,90),cy+rnd(-90,90),rnd(-1,1),rnd(-1,1),p.glow,2);
  }
  // 공통: 아래 증기 흐름
  if(Math.random()<0.05) FX.steam(rnd(20,370),FLOOR-24,1,0.9,p.haze);
  // 먼지 입자
  if(Math.random()<0.35){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=rnd(0.1,0.35); c.fillStyle=p.haze; c.fillRect(rnd(0,W),rnd(120,FLOOR-40),2,2); c.restore(); }
}
function drawWorkshopLive(c,t){
  // 천장 등잔
  drawGlow(c,120,96,66+6*Math.sin(t*7),'#ffb347',0.6);
  c.fillStyle='#1a120c'; c.fillRect(116,40,8,34); c.beginPath(); c.moveTo(96,96); c.lineTo(144,96); c.lineTo(132,76); c.lineTo(108,76); c.closePath(); c.fill();
  c.fillStyle='#ffe3a0'; c.beginPath(); c.arc(120,100,7,0,TAU); c.fill();
  // 빛줄기
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.10+0.02*Math.sin(t*3); c.fillStyle='#ffcf8a'; c.beginPath(); c.moveTo(100,102); c.lineTo(140,102); c.lineTo(250,560); c.lineTo(0,560); c.closePath(); c.fill(); c.restore();
  // 벽 톱니 장식
  drawGear(c,186,150,24,8,t*0.5,hexA('#c9a227',0.55),'rgba(7,8,11,.8)','rgba(255,220,140,.5)');
  drawGear(c,216,178,15,7,-t*0.8,hexA('#c9a227',0.45),'rgba(7,8,11,.8)','rgba(255,220,140,.5)');
  // 창밖 반짝임
  if(Math.random()<0.06) drawGlow(c,rnd(250,360),rnd(130,310),10,'#cfe6ff',0.5);
  if(Math.random()<0.07) FX.steam(196,456,1,0.6,'#e8d6c0');
}
function drawSunriseLive(c,t){
  drawGlow(c,280,446,120+10*Math.sin(t*1.5),'#ffd28a',0.55);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.10; c.fillStyle='#ffe0a0';
  for(let i=0;i<7;i++){ const a=-Math.PI/2+(i-3)*0.26+Math.sin(t*0.4+i)*0.03; c.beginPath(); c.moveTo(280,446); c.lineTo(280+Math.cos(a-0.06)*700,446+Math.sin(a-0.06)*700); c.lineTo(280+Math.cos(a+0.06)*700,446+Math.sin(a+0.06)*700); c.closePath(); c.fill(); }
  c.restore();
  // 천천히 흐르는 구름
  c.fillStyle='rgba(255,205,160,.16)'; for(let i=0;i<3;i++){ const x=((t*8+i*150)%(W+200))-100; c.beginPath(); c.ellipse(x,320+i*24,90,8,0,0,TAU); c.fill(); }
  if(Math.random()<0.10) drawGlow(c,rnd(60,330),rnd(540,620),14,'#ffe6a8',0.5);
}

/* ---------- GameSprites : 바닥·캐릭터·보스 ---------- */
function shadow(c,x,y,rx,ry,a){ c.save(); c.fillStyle='rgba(0,0,0,'+(a||0.4)+')'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill(); c.restore(); }
function hpbar(c,x,y,w,k,col){ c.save(); c.fillStyle='rgba(0,0,0,.72)'; c.fillRect(x-w/2-1,y-1,w+2,6); c.fillStyle=col||'#ff5a3c'; c.fillRect(x-w/2,y,w*clamp(k,0,1),4); c.restore(); }
function drawScarf(c,t,bx,by,col){
  c.save(); c.strokeStyle='#07080b'; c.lineWidth=9; c.lineCap='round'; c.beginPath(); c.moveTo(bx,by);
  const pts=[]; for(let i=1;i<=3;i++){ const x=bx-i*11, y=by+i*3+Math.sin(t*7-i*1.1)*4; pts.push([x,y]); c.lineTo(x,y); } c.stroke();
  c.strokeStyle=col; c.lineWidth=5.2; c.beginPath(); c.moveTo(bx,by); for(const q of pts) c.lineTo(q[0],q[1]); c.stroke(); c.restore();
}
function drawFloor(c,t,z){
  const p=ZONES[z].pal, dir=ZONES[z].beltDir, spd=ZONES[z].beltSpd;
  // 벨트 윗면 (발판 뒤쪽)
  c.fillStyle='#0e141b'; c.fillRect(0,FLOOR-10,W,12);
  // 벨트 앞면
  c.fillStyle=lgrad(c,0,FLOOR+2,0,FLOOR+22,[[0,p.belt],[1,'#0b1016']]); c.fillRect(0,FLOOR+2,W,20);
  ol(c,3); c.beginPath(); c.moveTo(0,FLOOR); c.lineTo(W,FLOOR); c.stroke();
  // 움직이는 벨트 화살표
  const off=((t*spd*dir)%26+26)%26;
  c.save(); c.beginPath(); c.rect(0,FLOOR+4,W,16); c.clip();
  for(let x=-26+off;x<W+26;x+=26){ c.strokeStyle='rgba(255,255,255,.20)'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); if(dir>0){ c.moveTo(x-4,FLOOR+7); c.lineTo(x+3,FLOOR+12); c.lineTo(x-4,FLOOR+17); } else { c.moveTo(x+4,FLOOR+7); c.lineTo(x-3,FLOOR+12); c.lineTo(x+4,FLOOR+17); } c.stroke(); }
  c.restore();
  // 롤러
  for(const rx of [10,380]){ c.fillStyle='#1c2632'; c.beginPath(); c.arc(rx,FLOOR+12,7,0,TAU); c.fill(); ol(c,2); c.stroke(); c.fillStyle='#8fa5bd'; c.beginPath(); c.arc(rx,FLOOR+12,2,0,TAU); c.fill(); }
  // 경고 줄무늬
  c.fillStyle='#0c1016'; c.fillRect(0,FLOOR+22,W,14);
  c.save(); c.beginPath(); c.rect(0,FLOOR+23,W,12); c.clip();
  const hz=((t*22)%28+28)%28;
  for(let x=-28+hz;x<W+28;x+=28){ c.fillStyle='#f2c200'; c.beginPath(); c.moveTo(x,FLOOR+23); c.lineTo(x+12,FLOOR+23); c.lineTo(x+4,FLOOR+35); c.lineTo(x-8,FLOOR+35); c.closePath(); c.fill(); }
  c.restore();
  ol(c,2.4); c.beginPath(); c.moveTo(0,FLOOR+22); c.lineTo(W,FLOOR+22); c.moveTo(0,FLOOR+36); c.lineTo(W,FLOOR+36); c.stroke();
  // 바닥 판
  c.fillStyle=lgrad(c,0,FLOOR+36,0,H,[[0,'#161c24'],[0.5,'#10151c'],[1,'#0a0d12']]); c.fillRect(0,FLOOR+36,W,H-FLOOR-36);
  c.strokeStyle='rgba(255,255,255,.05)'; c.lineWidth=1.4;
  for(let x=0;x<W;x+=65){ c.beginPath(); c.moveTo(x+0.5,FLOOR+36); c.lineTo(x+0.5,H); c.stroke(); }
  c.beginPath(); c.moveTo(0,FLOOR+96); c.lineTo(W,FLOOR+96); c.stroke(); c.beginPath(); c.moveTo(0,FLOOR+128); c.lineTo(W,FLOOR+128); c.stroke();
  c.fillStyle='rgba(255,255,255,.10)';
  for(let k=0;k<12;k++){ c.beginPath(); c.arc(16+k*32,FLOOR+50,1.8,0,TAU); c.fill(); c.beginPath(); c.arc(16+k*32,FLOOR+90,1.8,0,TAU); c.fill(); }
  // 바닥 반사광 (존 색)
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.10; c.fillStyle=p.glow; c.fillRect(0,FLOOR+36,W,10); c.restore();
}

const GameSprites={
  bg(c,t,z){ drawBG(c,t,z); drawFloor(c,t,z); },
  floor(c,t,z){ drawFloor(c,t,z); },
  player(c,p,t){ this._player(c,p,t); },
  brass(c,p,t){ drawBrassComp(c,p,t); },
  grunt(c,e,t){ drawGrunt(c,e,t); },
  drone(c,e,t){ drawDrone(c,e,t); },
  heavy(c,e,t){ drawHeavy(c,e,t); },
  boss(c,b,t,z){ drawBoss(c,b,t,z); },
  bolt(c,b,t){ GameSprites.boltDraw(c,b,t); },
  belt(c,pk,t){ drawPickup(c,pk,t); }
};
GameSprites._player=function(c,p,t){
  shadow(c,p.x,FLOOR+6,24,6,0.4);
  c.save(); c.translate(p.x,p.y); c.scale(p.face,1);
  const FL=p.hurt>0;
  const moving=p.onG&&Math.abs(p.vx)>10, wt=p.walkT||0;
  const swing=moving?Math.sin(wt)*7:0, bob=moving?-Math.abs(Math.sin(wt))*2:(p.onG?Math.sin(t*2.4)*1:0);
  c.translate(0,bob);
  drawScarf(c,t,-6,-64,FL?'#ffffff':(p.guard>0?'#8fd4ff':'#e4572e'));
  // 등 뒤 보일러 탱크
  c.beginPath(); rr(c,-26,-68,14,22,4); fillOl(c,FL?'#ffffff':'#5b6b7c',2.5);
  c.fillStyle='#2b333d'; c.fillRect(-23,-75,6,8); ol(c,2); c.strokeRect(-23,-75,6,8);
  // 다리
  if(!p.onG){
    c.beginPath(); rr(c,-12,-36,10,20,4); fillOl(c,FL?'#ffffff':'#2a2f3a',2.5);
    c.beginPath(); rr(c,1,-36,10,24,4); fillOl(c,FL?'#ffffff':'#2a2f3a',2.5);
    c.beginPath(); rr(c,-14,-19,12,8,3); fillOl(c,FL?'#ffffff':'#5a4632',2.5); c.beginPath(); rr(c,1,-14,13,8,3); fillOl(c,FL?'#ffffff':'#6b543c',2.5);
  } else {
    c.beginPath(); rr(c,-12+swing,-36,10,24,4); fillOl(c,FL?'#ffffff':'#2a2f3a',2.5);
    c.beginPath(); rr(c,-14+swing,-15,14,9,3); fillOl(c,FL?'#ffffff':'#5a4632',2.5);
    c.beginPath(); rr(c,2-swing,-36,10,24,4); fillOl(c,FL?'#ffffff':'#343a47',2.5);
    c.beginPath(); rr(c,1-swing,-15,14,9,3); fillOl(c,FL?'#ffffff':'#6b543c',2.5);
  }
  // 상의
  c.beginPath(); c.moveTo(-15,-34); c.lineTo(-18,-60); c.quadraticCurveTo(-18,-70,-8,-70); c.lineTo(8,-70); c.quadraticCurveTo(18,-70,18,-60); c.lineTo(15,-34); c.closePath();
  fillOl(c, FL?'#ffffff': lgrad(c,0,-70,0,-34,[[0,'#ff8f4d'],[1,'#b23a1c']]), 3);
  c.fillStyle=FL?'#ffffff':'#24201c'; c.fillRect(-15,-44,30,7); ol(c,2); c.strokeRect(-15,-44,30,7);
  c.fillStyle='#c9a227'; c.beginPath(); c.arc(4,-40.5,4.5,0,TAU); c.fill(); ol(c,2); c.stroke();
  c.strokeStyle='#3a2010'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-14,-66); c.lineTo(14,-48); c.stroke();
  rivet(c,-8,-60,1.8); rivet(c,-4,-52,1.8);
  // 어깨 패드
  c.beginPath(); c.arc(10,-64,8,0,TAU); fillOl(c,FL?'#ffffff':'#c9952c',2.5);
  // 머리
  c.beginPath(); c.arc(2,-82,11.5,0,TAU); fillOl(c,FL?'#ffffff':'#f6c79a',2.5);
  c.beginPath(); c.moveTo(-10,-86); c.quadraticCurveTo(-8,-99,4,-96); c.quadraticCurveTo(14,-96,13,-84); c.lineTo(8,-88); c.lineTo(2,-84); c.lineTo(-4,-88); c.closePath(); c.fillStyle=FL?'#ffffff':'#5a3418'; c.fill(); ol(c,2.5); c.stroke();
  c.strokeStyle='#3a2a1a'; c.lineWidth=2.5; c.beginPath(); c.moveTo(-10,-90); c.lineTo(13,-90); c.stroke();
  for(const gx of [-3,6]){ c.fillStyle='#c9a227'; c.beginPath(); c.arc(gx,-91,4,0,TAU); c.fill(); ol(c,1.8); c.stroke(); c.fillStyle=FL?'#ffffff':'#7fe3ff'; c.beginPath(); c.arc(gx,-91,2.2,0,TAU); c.fill(); }
  if(p.hurt>0){ c.strokeStyle='#000'; c.lineWidth=2; c.beginPath(); c.moveTo(4,-84); c.lineTo(10,-79); c.moveTo(10,-84); c.lineTo(4,-79); c.stroke(); }
  else { c.fillStyle='#fff'; c.beginPath(); c.ellipse(7,-82,3.2,3.6,0,0,TAU); c.fill(); c.fillStyle='#3a2210'; c.beginPath(); c.arc(8,-82,1.8,0,TAU); c.fill(); c.fillStyle='#fff'; c.fillRect(7.2,-83.2,1,1); }
  c.fillStyle='rgba(40,30,20,.35)'; c.beginPath(); c.arc(-2,-77,3,0,TAU); c.fill();
  // 팔 / 건틀릿
  const pk = p.punch>0 ? Math.sin(clamp(1-p.punch/0.26,0,1)*Math.PI) : 0;
  const reach = pk*34;
  if(p.guard>0 && p.onG){
    c.save(); c.translate(16,-58); c.rotate(-0.12);
    c.beginPath(); rr(c,-6,-16,13,32,5); fillOl(c,FL?'#ffffff':lgrad(c,-6,-16,7,16,[[0,'#f3cf7a'],[1,'#a66a12']]),2.5);
    c.fillStyle='#8a8f99'; c.fillRect(-3,-11,3,20);
    c.restore();
  } else {
    c.strokeStyle='#07080b'; c.lineWidth=11; c.lineCap='round'; c.beginPath(); c.moveTo(10,-62); c.lineTo(14+reach*0.35,-52); c.stroke();
    c.strokeStyle=FL?'#ffffff':'#e07a3a'; c.lineWidth=7; c.beginPath(); c.moveTo(10,-62); c.lineTo(14+reach*0.35,-52); c.stroke();
    c.save(); c.translate(14+reach*0.35,-52); c.rotate(0.55-0.55*Math.min(1,pk*2.2));
    const len=22+reach;
    c.beginPath(); rr(c,0,-8,len,16,6); fillOl(c,FL?'#ffffff':lgrad(c,0,-8,0,8,[[0,'#ffe6a0'],[0.45,'#e0a020'],[1,'#8a5a0c']]),2.8);
    c.fillStyle='#8a8f99'; c.fillRect(5,-3,len-12,6);
    rivet(c,7,-4,1.6); rivet(c,7,4,1.6); rivet(c,13,0,1.6);
    c.beginPath(); c.arc(len+4,0,9,0,TAU); fillOl(c,FL?'#ffffff':'#d99a1f',2.8);
    c.strokeStyle='rgba(0,0,0,.5)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(len+4,-6); c.lineTo(len+4,6); c.stroke();
    c.restore();
    if(pk>0.35){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=pk*0.6; c.strokeStyle='#ffd76a'; c.lineWidth=3; c.beginPath(); c.arc(24,-56,24+reach,-0.5,0.5); c.stroke(); c.restore(); }
  }
  if(p.grab){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5; c.strokeStyle='#7fe3ff'; c.lineWidth=2.5; c.beginPath(); c.arc(38,-54,15,0,TAU); c.stroke(); c.restore(); }
  c.restore();
  if(p.guard>0 && p.onG) drawGlow(c,p.x+p.face*24,p.y-52,30,'#7fe3ff',0.55);
  if(p.inv>0 && p.hurt<=0){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.25; c.strokeStyle='#7fe3ff'; c.lineWidth=2; c.beginPath(); c.arc(p.x,p.y-46,30,0,TAU); c.stroke(); c.restore(); }
};
function drawBrassComp(c,p,t){
  const bx=clamp(p.x-p.face*40+Math.sin(t*1.9)*5,20,W-20), by=p.y-112+Math.sin(t*2.3)*4;
  c.save(); c.translate(bx,by);
  drawGlow(c,0,8,26,'#ffd76a',0.35);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.7; c.fillStyle='#7fe3ff'; c.beginPath(); c.moveTo(-5,16); c.lineTo(0,18+3+((t*60)%7)); c.lineTo(5,16); c.fill(); c.restore();
  c.beginPath(); rr(c,-11,-10,22,26,8); fillOl(c,lgrad(c,-11,0,11,0,[[0,'#ffe6a0'],[0.5,'#d9a52a'],[1,'#8a5a0c']]),2.6);
  c.beginPath(); c.arc(0,-14,10,Math.PI,0); c.lineTo(10,-8); c.lineTo(-10,-8); c.closePath(); fillOl(c,'#f0c858',2.4);
  drawGlow(c,2,-14,10,'#7fe3ff',0.9); c.fillStyle='#bff6ff'; c.beginPath(); c.arc(2,-14,3.2,0,TAU); c.fill();
  c.strokeStyle='#e4572e'; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(-8,-5); c.quadraticCurveTo(-18,-2+Math.sin(t*8)*3,-24,4); c.stroke();
  rivet(c,0,4,1.6);
  c.restore();
}
function drawGrunt(c,e,t){
  shadow(c,e.x,FLOOR+6,24,6,0.38);
  c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0); c.scale(e.face,1);
  const FL=e.hit>0, wk=e.walkT||0;
  // 태엽 키
  c.save(); c.translate(-16,-46); c.rotate(t*5+e.ph);
  c.strokeStyle='#07080b'; c.lineWidth=6; c.beginPath(); c.moveTo(-9,0); c.lineTo(0,0); c.stroke();
  c.strokeStyle=FL?'#ffffff':'#ffd76a'; c.lineWidth=3.4; c.beginPath(); c.moveTo(-9,0); c.lineTo(0,0); c.stroke();
  c.strokeStyle=FL?'#ffffff':'#ffd76a'; c.lineWidth=3; c.beginPath(); c.arc(-12,0,5.5,0,TAU); c.stroke(); c.restore();
  const sw=Math.sin(wk||t*6+e.ph)*5;
  c.beginPath(); rr(c,-11+sw,-28,9,28,3); fillOl(c,FL?'#ffffff':'#4a5666',2.5);
  c.beginPath(); rr(c,2-sw,-28,9,28,3); fillOl(c,FL?'#ffffff':'#5a6878',2.5);
  c.beginPath(); rr(c,-14,-62,28,36,8); fillOl(c,FL?'#ffffff':lgrad(c,-14,-62,14,-26,[[0,'#94a7bb'],[0.55,'#5d6f83'],[1,'#3b4757']]),3);
  c.fillStyle=FL?'#ffffff':'#2f3a47'; c.fillRect(-12,-40,24,6);
  rivet(c,-9,-56,1.7); rivet(c,9,-56,1.7); rivet(c,-9,-32,1.7); rivet(c,9,-32,1.7);
  c.fillStyle='#1b222c'; c.beginPath(); c.arc(0,-48,5.5,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  c.strokeStyle='#ff7b4a'; c.lineWidth=1.8; c.beginPath(); c.moveTo(0,-48); c.lineTo(2.5,-51); c.stroke();
  c.beginPath(); rr(c,-10,-80,20,18,6); fillOl(c,FL?'#ffffff':'#8fa2b5',2.8);
  c.fillStyle='#10151c'; rr(c,-2,-75,11,6,3); c.fill(); ol(c,1.6); c.stroke();
  const blink=0.6+0.4*Math.sin(t*4+e.ph);
  drawGlow(c,5,-72,9,'#ff5a3c',0.8*blink);
  c.fillStyle='#ffd0a0'; c.beginPath(); c.arc(5,-72,2.2,0,TAU); c.fill();
  c.strokeStyle='#07080b'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-4,-80); c.lineTo(-6,-90); c.stroke(); c.fillStyle='#ffd76a'; c.beginPath(); c.arc(-6,-91,2.4,0,TAU); c.fill();
  const ext=e.atkAnim>0? Math.sin(clamp(1-e.atkAnim/0.3,0,1)*Math.PI)*16:0;
  c.beginPath(); rr(c,12,-56,10+ext,9,4); fillOl(c,FL?'#ffffff':'#6a7c90',2.5);
  c.beginPath(); c.arc(24+ext,-51.5,6.5,0,TAU); fillOl(c,FL?'#ffffff':'#c9a227',2.4);
  c.restore();
  if(e.hp<e.maxHp) hpbar(c,e.x,e.y-98,28,e.hp/e.maxHp,'#ff5a3c');
}
function drawDrone(c,e,t){
  const alt=clamp(1-(FLOOR-e.y)/220,0,1);
  shadow(c,e.x,FLOOR+6,18-6*alt,5-1.5*alt,0.24+0.12*alt);
  c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-2,2),0);
  const FL=e.hit>0; const sp=Math.sin(t*40+e.ph)*0.5+0.5;
  c.save(); c.globalAlpha=0.55; c.strokeStyle='#cfd8e3'; c.lineWidth=2.5; c.beginPath(); c.ellipse(0,-22,20*(0.6+sp*0.4),4,0,0,TAU); c.stroke(); c.restore();
  c.strokeStyle='#07080b'; c.lineWidth=3; c.beginPath(); c.moveTo(0,-12); c.lineTo(0,-22); c.stroke();
  c.beginPath(); c.ellipse(0,0,18,14,0,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,0,-14,0,14,[[0,'#ffb066'],[0.5,'#d9542a'],[1,'#7a2a12']]),3);
  c.fillStyle=FL?'#ffffff':'#2a2420'; c.fillRect(-14,-3,28,5);
  rivet(c,-10,-6,1.6); rivet(c,10,-6,1.6);
  drawGlow(c,0,0,16,'#ffd76a',0.6+0.3*Math.sin(t*6+e.ph));
  c.fillStyle='#14100c'; c.beginPath(); c.arc(0,0,6.5,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  c.fillStyle='#ffe9a0'; c.beginPath(); c.arc(0,0,3,0,TAU); c.fill();
  c.strokeStyle='#07080b'; c.lineWidth=3.5; c.beginPath(); c.moveTo(-12,8); c.lineTo(-14,20); c.lineTo(-8,24); c.stroke(); c.beginPath(); c.moveTo(12,8); c.lineTo(14,20); c.lineTo(8,24); c.stroke();
  drawGlow(c,-11,26,10,'#ffd76a',0.6); drawGlow(c,11,26,10,'#ffd76a',0.6);
  c.restore();
  if(e.hp<e.maxHp) hpbar(c,e.x,e.y-40,28,e.hp/e.maxHp,'#ff5a3c');
}
function drawHeavy(c,e,t){
  shadow(c,e.x,FLOOR+6,40,9,0.42);
  c.save(); c.translate(e.x,e.y); if(e.hit>0) c.translate(rnd(-3,3),0); c.scale(e.face,1);
  const FL=e.hit>0, sw=Math.sin(e.walkT||t*3)*5;
  c.beginPath(); rr(c,-26+sw,-34,20,34,5); fillOl(c,FL?'#ffffff':'#3a4048',3);
  c.beginPath(); rr(c,6-sw,-34,20,34,5); fillOl(c,FL?'#ffffff':'#474e57',3);
  c.fillStyle='rgba(255,210,74,.85)'; c.fillRect(-26+sw,-18,20,6); c.fillRect(6-sw,-18,20,6);
  c.beginPath(); rr(c,-42,-122,14,34,4); fillOl(c,FL?'#ffffff':'#5a6470',3);
  c.fillStyle='#20262e'; c.fillRect(-45,-128,20,8); ol(c,2.4); c.strokeRect(-45,-128,20,8);
  if(Math.random()<0.22) FX.steam(e.x-e.face*36,e.y-132,1,1.1,'#cfd8e3');
  c.beginPath(); rr(c,-32,-102,64,72,12); fillOl(c,FL?'#ffffff':lgrad(c,-32,-102,32,-30,[[0,'#8d7d5a'],[0.5,'#5e5644'],[1,'#35322a']]),3.5);
  c.fillStyle=FL?'#ffffff':'#f2c200'; c.fillRect(-28,-92,56,8); c.fillStyle='#1a1a1a'; for(let i=0;i<6;i++) c.fillRect(-28+i*11,-92,5,8);
  c.fillStyle='#1a1f26'; c.beginPath(); c.arc(4,-62,11,0,TAU); c.fill(); ol(c,2.2); c.stroke();
  c.strokeStyle='#ffd76a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(4,-62); c.lineTo(4+Math.cos(t*3)*7,-62+Math.sin(t*3)*7); c.stroke();
  rivet(c,-24,-40,2.2); rivet(c,24,-40,2.2); rivet(c,-24,-80,2.2); rivet(c,24,-80,2.2);
  c.beginPath(); rr(c,-14,-118,28,20,7); fillOl(c,FL?'#ffffff':'#7b8a99',3);
  c.fillStyle='#0f141a'; c.fillRect(-10,-111,20,6); ol(c,1.8); c.strokeRect(-10,-111,20,6);
  drawGlow(c,-3,-108,7,'#ff5a3c',0.9); drawGlow(c,6,-108,7,'#ff5a3c',0.9);
  c.fillStyle='#ffd0a0'; c.fillRect(-4,-109.5,3,3); c.fillRect(5,-109.5,3,3);
  const ext=e.atkAnim>0? Math.sin(clamp(1-e.atkAnim/0.45,0,1)*Math.PI)*26:0;
  c.beginPath(); rr(c,20,-84,16+ext,20,6); fillOl(c,FL?'#ffffff':'#6a7480',3);
  c.beginPath(); c.arc(42+ext,-74,15,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,30+ext,-88,54+ext,-60,[[0,'#b9c4d0'],[1,'#5b6672']]),3);
  rivet(c,42+ext,-74,2.6);
  c.restore();
  if(e.hp<e.maxHp) hpbar(c,e.x,e.y-148,44,e.hp/e.maxHp,'#ff5a3c');
}
function drawPickup(c,pk,t){
  c.save(); c.translate(pk.x,pk.y);
  c.fillStyle='rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(0,4,16,4,0,0,TAU); c.fill();
  const bob=Math.sin(t*5+pk.ph)*2;
  c.translate(0,-16+bob);
  drawGlow(c,0,0,24,pk.t==='gold'?'#ffd76a':(pk.t==='steam'?'#8fd8ff':'#ffb347'),0.4);
  if(pk.t==='steam'){
    c.beginPath(); rr(c,-12,-14,24,28,5); fillOl(c,lgrad(c,-12,0,12,0,[[0,'#ff9a7a'],[0.5,'#d9442a'],[1,'#7a1f10']]),2.8);
    c.fillStyle='#ffd76a'; c.fillRect(-12,-4,24,7); c.fillStyle='#14100c'; for(let i=0;i<3;i++) c.fillRect(-10+i*8,-3,4,5);
    c.fillStyle='#8a8f99'; c.fillRect(-5,-20,10,7); ol(c,2); c.strokeRect(-5,-20,10,7);
  } else if(pk.t==='gold'){
    c.beginPath(); rr(c,-13,-12,26,24,5); fillOl(c,lgrad(c,0,-12,0,12,[[0,'#ffe9a0'],[1,'#b8860b']]),2.8);
    c.strokeStyle='#7a5a10'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-13,0); c.lineTo(13,0); c.moveTo(0,-12); c.lineTo(0,12); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(0,0,5,0,TAU); c.fill(); ol(c,2); c.stroke();
  } else {
    c.beginPath(); rr(c,-14,-13,28,26,4); fillOl(c,lgrad(c,0,-13,0,13,[[0,'#a8743c'],[1,'#5a3a1c']]),2.8);
    c.strokeStyle='#3a2410'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-14,-4); c.lineTo(14,-4); c.moveTo(-14,5); c.lineTo(14,5); c.stroke();
    drawGear(c,0,0,8,8,t*2,'#ffd76a','#3a2410','rgba(255,255,255,.5)');
  }
  c.restore();
  drawGlow(c,pk.x,FLOOR-16,26,pk.t==='gold'?'#ffd76a':'#ffb347',0.22+0.14*Math.sin(t*6+pk.ph));
}
GameSprites.boltDraw=function(c,b,t){ drawGlow(c,b.x,b.y,18,'#ff9a3c',0.9); c.fillStyle='#fff0c0'; c.beginPath(); c.arc(b.x,b.y,4.5,0,TAU); c.fill(); c.strokeStyle='#07080b'; c.lineWidth=2; c.stroke(); };

/* ---------- 보스 4인 ---------- */
function drawBoss(c,b,t,z){
  if(b.id===0) drawVolkan(c,b,t); else if(b.id===1) drawCheolhwa(c,b,t); else if(b.id===2) drawTesla(c,b,t); else drawChronos(c,b,t);
  if(b.stun>0){ c.save(); for(let k=0;k<3;k++){ const a=t*6+k*2.1; c.fillStyle='#ffd76a'; c.beginPath(); c.arc(b.x+Math.cos(a)*20,b.y-206+Math.sin(a)*7,3.6,0,TAU); c.fill(); } c.restore(); }
}
function bossWarn(c,b,t){
  if(b.state!=='tele') return;
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.28+0.22*Math.sin(t*30); c.fillStyle='#ff3b2e';
  c.beginPath(); c.ellipse(b.x,b.y-100,72,108,0,0,TAU); c.fill(); c.restore();
  c.save(); c.font='900 30px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=6; c.strokeStyle='#000'; c.strokeText('!',b.x,b.y-230); c.fillStyle='#ff4438'; c.fillText('!',b.x,b.y-230); c.restore(); c.textAlign='left';
}
function drawVolkan(c,b,t){
  const FL=b.hit>0; c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2.5,2.5),0); c.scale(b.dir,1);
  c.beginPath(); rr(c,-40,-34,30,34,6); fillOl(c,FL?'#ffffff':'#3d4650',3.5); c.beginPath(); rr(c,10,-34,30,34,6); fillOl(c,FL?'#ffffff':'#4a545f',3.5);
  c.beginPath(); c.arc(0,-98,58,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,-58,-156,58,-40,[[0,'#a8b6c6'],[0.45,'#66788b'],[1,'#33404e']]),4);
  for(let k=0;k<8;k++){ const a=k*TAU/8+0.3; rivet(c,Math.cos(a)*49,-98+Math.sin(a)*49,2.6); }
  c.beginPath(); rr(c,-24,-116,48,40,8); fillOl(c,FL?'#ffffff':'#2a1a12',3);
  const fl=0.7+0.3*Math.sin(t*9);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.85*fl; c.fillStyle='#ff7a1a'; rr(c,-18,-110,36,28,6); c.fill(); c.fillStyle='#ffd76a'; rr(c,-10,-102,20,16,5); c.fill(); c.restore();
  c.strokeStyle='#14100c'; c.lineWidth=3; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-14+i*12,-112); c.lineTo(-14+i*12,-84); c.stroke(); }
  drawGlow(c,0,-98,64,'#ff9a3c',0.4*fl);
  c.fillStyle='#1a2029'; c.beginPath(); c.arc(-30,-140,10,0,TAU); c.fill(); ol(c,2.4); c.stroke(); c.strokeStyle='#ffd76a'; c.lineWidth=2; c.beginPath(); c.moveTo(-30,-140); c.lineTo(-24,-146); c.stroke();
  for(const s of [-1,1]){
    c.beginPath(); c.arc(s*56,-150,24,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,s*56-24,-174,s*56+24,-126,[[0,'#9aa8b8'],[1,'#4a5765']]),3.5);
    c.beginPath(); rr(c,s*56-8,-186,16,16,4); fillOl(c,FL?'#ffffff':'#2f3a46',2.6);
    if(b.state==='tele'||b.state==='charge'){ drawGlow(c,s*56,-188,26,'#ffd76a',0.8); if(Math.random()<0.3) FX.steam(b.x+s*56*b.dir,b.y-188,1,1.1,'#e6eef5'); }
  }
  const rg=b.state==='slam'?Math.min(1,(0.5-b.timer)/0.32):0;
  c.beginPath(); rr(c,-82,-128,26,50,10); fillOl(c,FL?'#ffffff':'#4c5a68',3.2);
  c.beginPath(); c.arc(-68,-70,22,0,TAU); fillOl(c,FL?'#ffffff':'#7c8a99',3.2); rivet(c,-68,-70,2.8);
  c.beginPath(); rr(c,52,-128,26,50,10); fillOl(c,FL?'#ffffff':'#5c6a78',3.2);
  c.beginPath(); c.arc(66,-70-rg*26,24,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,44,-94-rg*26,88,-46-rg*26,[[0,'#c9d3de'],[1,'#5a6674']]),3.4); rivet(c,66,-70-rg*26,3);
  c.beginPath(); c.arc(0,-166,22,Math.PI,0); c.lineTo(22,-150); c.lineTo(-22,-150); c.closePath(); fillOl(c,FL?'#ffffff':lgrad(c,-22,-186,22,-150,[[0,'#b8c4d2'],[1,'#54626f']]),3.4);
  c.fillStyle='#10151c'; rr(c,-15,-164,30,9,4); c.fill(); ol(c,2); c.stroke();
  const eg=0.7+0.3*Math.sin(t*7);
  drawGlow(c,5,-159,10,'#ff7b4a',0.9*eg); c.fillStyle='#ffe0b0'; c.fillRect(2,-161,6,4);
  c.beginPath(); rr(c,-7,-198,14,18,3); fillOl(c,FL?'#ffffff':'#3d4854',2.6);
  if(Math.random()<0.18) FX.steam(b.x,b.y-200,1,1,'#cfd8e3');
  c.restore();
}
function drawCheolhwa(c,b,t){
  const FL=b.hit>0; c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2.5,2.5),0); c.scale(b.dir,1);
  const hem=Math.sin(t*3)*4;
  c.beginPath(); c.moveTo(-16,-92); c.quadraticCurveTo(-30,-60,-44+hem,-4); c.quadraticCurveTo(-30,4,-18,-2+hem*0.3); c.quadraticCurveTo(-8,6,0,-2); c.quadraticCurveTo(10,6,20,-2-hem*0.3); c.quadraticCurveTo(32,4,44-hem,-4); c.quadraticCurveTo(30,-60,16,-92); c.closePath();
  fillOl(c, FL?'#ffffff': lgrad(c,0,-92,0,0,[[0,'#5a4a5e'],[0.55,'#3a2c3c'],[1,'#8a3418']]),3.6);
  c.save(); c.globalCompositeOperation='lighter'; c.strokeStyle='#ff8a2a'; c.lineWidth=2.4; c.globalAlpha=0.7+0.2*Math.sin(t*5);
  for(const cr of [[-20,-60,-26,-30,-18,-10],[14,-56,20,-28,12,-6],[-4,-40,0,-18,4,-4]]){ c.beginPath(); c.moveTo(cr[0],cr[1]); c.lineTo(cr[2],cr[3]); c.lineTo(cr[4],cr[5]); c.stroke(); }
  c.restore();
  c.beginPath(); rr(c,-16,-118,32,44,10); fillOl(c,FL?'#ffffff':lgrad(c,-16,-118,16,-74,[[0,'#e6e0ea'],[0.5,'#8a8298'],[1,'#4a4258']]),3.2);
  c.strokeStyle='#c9a227'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-10,-110); c.lineTo(10,-100); c.moveTo(-10,-100); c.lineTo(10,-90); c.moveTo(-10,-90); c.lineTo(10,-80); c.stroke();
  c.beginPath(); c.arc(-24,-116,12,0,TAU); fillOl(c,FL?'#ffffff':'#b9b2c9',2.8); c.beginPath(); c.arc(24,-116,12,0,TAU); fillOl(c,FL?'#ffffff':'#b9b2c9',2.8);
  for(const s of [-1,1]){
    const ax=s*58, ay=-104-(b.state==='crush'&&s===1?Math.min(1,(0.5-b.timer)/0.3)*30:0);
    c.beginPath(); c.arc(ax,ay,26,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,ax-26,ay-26,ax+26,ay+26,[[0,'#ffd0a0'],[0.4,'#e06a2a'],[1,'#6a2a12']]),3.4);
    c.save(); c.translate(ax,ay); c.rotate(t*2.2*s);
    c.strokeStyle='rgba(20,10,8,.75)'; c.lineWidth=3.4; c.beginPath(); c.moveTo(-19,0); c.lineTo(19,0); c.moveTo(0,-19); c.lineTo(0,19); c.stroke();
    c.fillStyle='#14100c'; c.beginPath(); c.arc(0,0,6,0,TAU); c.fill(); c.restore();
    drawGlow(c,ax,ay,34,'#ff8a3c',0.5);
  }
  c.beginPath(); c.arc(0,-146,17,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,0,-163,0,-129,[[0,'#fff4f0'],[0.6,'#e8c8c8'],[1,'#b98a94']]),3.2);
  c.beginPath(); c.moveTo(-16,-160); c.quadraticCurveTo(-34,-150,-38,-118+Math.sin(t*3)*4); c.quadraticCurveTo(-24,-136,-14,-140); c.closePath(); fillOl(c,FL?'#ffffff':'#d9dce8',3);
  c.beginPath(); c.moveTo(-16,-160); c.quadraticCurveTo(0,-180,16,-160); c.quadraticCurveTo(8,-168,0,-164); c.quadraticCurveTo(-8,-168,-16,-160); c.closePath(); c.fillStyle=FL?'#ffffff':'#eef0f8'; c.fill(); ol(c,2.6); c.stroke();
  const eg=b.state==='tele'?1.3:1;
  for(const ex of [-6,6]){
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(ex,-149,5.2*eg,3.2*eg,0,0,TAU); c.fill(); ol(c,1.8);
    drawGlow(c,ex,-149,8*eg,'#ff4a5a',0.7);
    c.fillStyle='#e02a45'; c.beginPath(); c.arc(ex,-149,2.2*eg,0,TAU); c.fill();
    c.fillStyle='#2a0a10'; c.beginPath(); c.arc(ex,-149,1.1*eg,0,TAU); c.fill();
  }
  c.strokeStyle='#3a1a22'; c.lineWidth=2; c.lineCap='round'; c.beginPath(); c.moveTo(-12,-153); c.lineTo(-2,-151); c.stroke(); c.beginPath(); c.moveTo(12,-153); c.lineTo(2,-151); c.stroke();
  c.fillStyle='#a02030'; rr(c,-3,-134,6,3,1.5); c.fill();
  for(let k=-2;k<=2;k++){ const gx=k*10; c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(gx-4,-162); c.lineTo(gx,-176+(k===0?4:0)); c.lineTo(gx+4,-162); c.closePath(); c.fill(); ol(c,2); c.stroke(); }
  drawGlow(c,0,-168,16,'#ff9a3c',0.5);
  c.restore();
}
function drawTesla(c,b,t){
  const FL=b.hit>0; c.save(); c.translate(b.x,b.y); if(b.state==='tele') c.translate(rnd(-2,2),0); c.scale(b.dir,1);
  c.beginPath(); c.moveTo(-20,-112); c.quadraticCurveTo(-30,-80,-30,-30); c.lineTo(-12,-34); c.lineTo(-4,-70); c.lineTo(4,-70); c.lineTo(12,-34); c.lineTo(30,-30); c.quadraticCurveTo(30,-80,20,-112); c.closePath();
  fillOl(c,FL?'#ffffff':lgrad(c,0,-112,0,-30,[[0,'#3d3a6a'],[1,'#1b1936']]),3.4);
  c.strokeStyle='#c98a3c'; c.lineWidth=2.2; c.beginPath(); c.moveTo(-18,-96); c.lineTo(18,-96); c.stroke();
  c.beginPath(); rr(c,-14,-34,12,30,4); fillOl(c,FL?'#ffffff':'#2a2838',2.8); c.beginPath(); rr(c,2,-34,12,30,4); fillOl(c,FL?'#ffffff':'#34324a',2.8);
  c.beginPath(); rr(c,-18,-120,36,40,10); fillOl(c,FL?'#ffffff':lgrad(c,-18,-120,18,-80,[[0,'#5a5692'],[1,'#2a2748']]),3);
  for(let k=0;k<3;k++) rivet(c,0,-112+k*10,1.8);
  for(let k=0;k<3;k++){ c.fillStyle=FL?'#ffffff':lgrad(c,-44,0,-20,0,[[0,'#ffbe6a'],[1,'#a05a1c']]); c.beginPath(); c.ellipse(-38,-150+k*10,14,4.4,0,0,TAU); c.fill(); ol(c,2.2); c.stroke(); }
  c.beginPath(); rr(c,-44,-156,12,42,4); fillOl(c,FL?'#ffffff':'#6a5220',2.6);
  drawGlow(c,-38,-136,44,'#7ce6ff',b.state==='tele'?0.95:0.45+0.2*Math.sin(t*8));
  if(b.state==='tele'||b.state==='bolt'||b.state==='ring'){ for(let k=0;k<2;k++) jitterBolt(c,-38,-140,rnd(10,50),-140+rnd(-20,20),'#9feaff',0.8,2.4,Math.random()*99); }
  c.beginPath(); c.arc(2,-138,16,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,2,-154,2,-122,[[0,'#fff0e0'],[1,'#d9a888']]),3);
  c.fillStyle=FL?'#ffffff':'#1d2233'; c.beginPath();
  c.moveTo(-14,-144); c.lineTo(-20,-164); c.lineTo(-8,-154); c.lineTo(-6,-172); c.lineTo(2,-156); c.lineTo(8,-174); c.lineTo(12,-154); c.lineTo(20,-164); c.lineTo(16,-142); c.lineTo(2,-150); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  for(const gx of [-4,8]){ c.beginPath(); c.arc(gx,-138,6.4,0,TAU); fillOl(c,FL?'#ffffff':'#c9a227',2.2); drawGlow(c,gx,-138,12,'#7ce6ff',0.85); c.fillStyle='#d8fbff'; c.beginPath(); c.arc(gx,-138,3.2,0,TAU); c.fill(); }
  c.strokeStyle='#3a2a1a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-12,-140); c.lineTo(16,-140); c.stroke();
  c.fillStyle='#fff'; rr(c,-4,-128,14,5,2); c.fill(); ol(c,1.8); c.stroke();
  const raise=(b.state==='bolt'||b.state==='ring'||b.state==='tele')?1:0;
  c.save(); c.translate(16,-108); c.rotate(-0.3-raise*0.9);
  c.beginPath(); rr(c,0,-6,34,12,5); fillOl(c,FL?'#ffffff':'#5a5692',2.8);
  c.fillStyle='#c9a227'; c.fillRect(26,-9,8,18); ol(c,2); c.strokeRect(26,-9,8,18);
  drawGlow(c,38,0,14+raise*8,'#7ce6ff',0.8);
  c.restore();
  c.restore();
}
function drawChronos(c,b,t){
  const FL=b.hit>0, cx=b.x;
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.32+0.14*Math.sin(t*3); c.fillStyle='#ffd76a'; c.beginPath(); c.ellipse(cx,b.y-6,70,12,0,0,TAU); c.fill(); c.restore();
  c.save(); c.translate(cx,b.y); if(b.state==='tele') c.translate(rnd(-2.5,2.5),0);
  const sw=Math.sin(t*2.4)*0.35+(b.state==='hands'?Math.sin(t*20)*0.1:0);
  c.save(); c.translate(0,-64); c.rotate(sw); c.strokeStyle='#07080b'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(0,44); c.stroke(); c.strokeStyle='#ffd76a'; c.lineWidth=3; c.beginPath(); c.moveTo(0,0); c.lineTo(0,44); c.stroke();
  c.beginPath(); c.arc(0,56,14,0,TAU); fillOl(c,FL?'#ffffff':lgrad(c,-14,42,14,70,[[0,'#fff0b0'],[1,'#c98a1c']]),3); c.restore();
  c.save(); c.translate(0,-118); c.rotate(t*0.25);
  const gp=gearPath(16,66); c.fillStyle=FL?'#ffffff':'#5a4a2a'; c.fill(gp,'evenodd'); c.lineWidth=4; c.strokeStyle='#07080b'; c.stroke(gp);
  c.restore();
  c.beginPath(); c.arc(0,-118,56,0,TAU); fillOl(c,FL?'#ffffff':rgrad(c,0,-118,8,56,[[0,'#fff8e0'],[0.7,'#e8d4a0'],[1,'#a8905a']]),4);
  c.fillStyle='#2a2218'; for(let k=0;k<12;k++){ const a=k*TAU/12; c.save(); c.translate(Math.cos(a)*46,-118+Math.sin(a)*46); c.rotate(a); c.fillRect(-3,-2,k%3===0?12:7,4); c.restore(); }
  const hs=b.state==='hands'?t*9:t*0.6, hm=t*2.2;
  c.lineCap='round';
  c.strokeStyle='#14100c'; c.lineWidth=7; c.beginPath(); c.moveTo(0,-118); c.lineTo(Math.cos(hs)*28,-118+Math.sin(hs)*28); c.stroke();
  c.strokeStyle='#b8860b'; c.lineWidth=4.4; c.beginPath(); c.moveTo(0,-118); c.lineTo(Math.cos(hs)*28,-118+Math.sin(hs)*28); c.stroke();
  c.strokeStyle='#14100c'; c.lineWidth=5; c.beginPath(); c.moveTo(0,-118); c.lineTo(Math.cos(hm)*46,-118+Math.sin(hm)*46); c.stroke();
  c.strokeStyle='#ffd76a'; c.lineWidth=2.6; c.beginPath(); c.moveTo(0,-118); c.lineTo(Math.cos(hm)*46,-118+Math.sin(hm)*46); c.stroke();
  c.fillStyle='#c9a227'; c.beginPath(); c.arc(0,-118,6,0,TAU); c.fill(); ol(c,2); c.stroke();
  const eg=(b.state==='tele'?1.35:1)*(1+0.06*Math.sin(t*8));
  for(const ex of [-16,16]){
    drawGlow(c,ex,-130,16*eg,'#ffd76a',0.85);
    c.fillStyle='#fffbe0'; c.beginPath(); c.ellipse(ex,-130,8*eg,5.5*eg,0,0,TAU); c.fill(); ol(c,2.4); c.stroke();
    c.fillStyle='#7a4a10'; c.beginPath(); c.arc(ex+(P?Math.sign(P.x-b.x)*1.5:0),-130,2.6,0,TAU); c.fill();
  }
  c.strokeStyle='#2a2016'; c.lineWidth=4; c.lineCap='round';
  c.beginPath(); c.moveTo(-26,-142); c.lineTo(-8,-138-(b.state==='tele'?4:0)); c.stroke(); c.beginPath(); c.moveTo(26,-142); c.lineTo(8,-138-(b.state==='tele'?4:0)); c.stroke();
  c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(-26,-176); c.lineTo(-20,-198); c.lineTo(-8,-184); c.lineTo(0,-204); c.lineTo(8,-184); c.lineTo(20,-198); c.lineTo(26,-176); c.closePath(); c.fill(); ol(c,3); c.stroke();
  drawGlow(c,0,-190,18,'#ffd76a',0.6);
  for(const s of [-1,1]){
    const ang=(b.state==='gears'?-1.1:(b.state==='hands'?0.15:0.5))*s+Math.sin(t*2)*0.1*s;
    c.save(); c.translate(s*52,-118); c.rotate(s>0?ang:Math.PI-ang);
    c.beginPath(); c.moveTo(0,-7); c.lineTo(40,0); c.lineTo(0,7); c.closePath(); fillOl(c,FL?'#ffffff':'#d9b24a',2.8);
    c.beginPath(); c.arc(0,0,9,0,TAU); fillOl(c,FL?'#ffffff':'#8a6a1c',2.6);
    drawGlow(c,36,0,12,'#ffd76a',0.5);
    c.restore();
  }
  c.restore();
}

/* ---------- 초상화 (감정 표정 변화 지원) ---------- */
const EMO={
  normal:{eye:1,brow:0,mouth:'line',glow:1},
  smile:{eye:0.82,brow:-0.15,mouth:'smile',blush:0.35,glow:1},
  angry:{eye:0.95,brow:1,mouth:'grit',vein:1,glow:1.1},
  shock:{eye:1.35,pupil:0.55,brow:-0.55,mouth:'open',sweat:1,glow:1},
  sad:{eye:0.78,brow:-0.75,mouth:'frown',shade:1,glow:0.55},
  deter:{eye:0.92,brow:0.55,mouth:'line',glint:1,glow:1.1},
  smug:{eye:0.6,brow:0.12,mouth:'smirk',blush:0.15,glow:1}
};
function pEye(c,x,y,rx,ry,e,iris,side){
  c.save();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,y,rx,ry*e.eye,0,0,TAU); c.fill(); ol(c,3.2); c.stroke();
  c.save(); c.beginPath(); c.ellipse(x,y,rx,ry*e.eye,0,0,TAU); c.clip();
  c.fillStyle=iris; c.beginPath(); c.arc(x+side*0.8,y,rx*0.64,0,TAU); c.fill();
  c.fillStyle='#1a1008'; c.beginPath(); c.arc(x+side*0.8,y+ry*0.06,rx*0.3*(e.pupil||1),0,TAU); c.fill();
  c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(x+side*0.8-rx*0.26,y-ry*0.22*e.eye,Math.max(1.6,rx*0.17),0,TAU); c.fill();
  if(e.glint){ c.fillStyle='#fff'; c.beginPath(); c.arc(x+side*1.5+rx*0.2,y+ry*0.18,Math.max(1.4,rx*0.12),0,TAU); c.fill(); }
  if(e.shade){ c.fillStyle='rgba(10,10,40,.30)'; c.fillRect(x-rx,y-ry*2,rx*2,ry*1.2); }
  c.restore();
  if(e.eye<0.9){ c.strokeStyle='#07080b'; c.lineWidth=3.6; c.lineCap='round'; c.beginPath(); c.moveTo(x-rx,y-ry*e.eye*0.72); c.lineTo(x+rx,y-ry*e.eye*0.72); c.stroke(); }
  c.restore();
}
function pBrow(c,y,half,gap,ang,col,w){
  c.save(); c.strokeStyle=col; c.lineWidth=w; c.lineCap='round';
  const dy=ang*half*0.5;
  c.beginPath(); c.moveTo(-gap-half,y-dy); c.lineTo(-gap,y+dy); c.stroke();
  c.beginPath(); c.moveTo(gap+half,y-dy); c.lineTo(gap,y+dy); c.stroke();
  c.restore();
}
function pMouth(c,type,y,w){
  c.save(); c.strokeStyle='#07080b'; c.lineWidth=4; c.lineCap='round';
  if(type==='smile'){ c.beginPath(); c.moveTo(-w*0.6,y-2); c.quadraticCurveTo(0,y+11,w*0.6,y-2); c.stroke(); }
  else if(type==='frown'){ c.beginPath(); c.moveTo(-w*0.55,y+4); c.quadraticCurveTo(0,y-4,w*0.55,y+4); c.stroke(); }
  else if(type==='smirk'){ c.beginPath(); c.moveTo(-w*0.5,y+2); c.quadraticCurveTo(w*0.1,y+5,w*0.62,y-6); c.stroke(); }
  else if(type==='open'){ c.fillStyle='#3a1414'; c.beginPath(); c.ellipse(0,y+3,w*0.38,w*0.52,0,0,TAU); c.fill(); ol(c,3.5); c.stroke(); }
  else if(type==='grit'){ c.fillStyle='#fff'; rr(c,-w*0.58,y-5,w*1.16,w*0.44,4); c.fill(); ol(c,3.5); c.stroke(); c.lineWidth=2.2; c.beginPath(); c.moveTo(-w*0.5,y); c.lineTo(w*0.5,y); c.stroke(); for(let i=-1;i<=1;i++){ c.beginPath(); c.moveTo(i*w*0.25,y-5); c.lineTo(i*w*0.25,y+5); c.stroke(); } }
  else { c.beginPath(); c.moveTo(-w*0.5,y); c.lineTo(w*0.5,y); c.stroke(); }
  c.restore();
}
function pDoyun(c,e,t){
  c.beginPath(); c.moveTo(-84,160); c.quadraticCurveTo(-78,78,-40,62); c.lineTo(-16,54); c.lineTo(16,54); c.lineTo(40,62); c.quadraticCurveTo(78,78,84,160); c.closePath();
  fillOl(c, lgrad(c,-84,60,84,160,[[0,'#ff9a55'],[0.5,'#d9562a'],[1,'#7a2a14']]),4.5);
  c.beginPath(); c.moveTo(-20,56); c.lineTo(0,96); c.lineTo(20,56); c.closePath(); fillOl(c,'#2a2f3a',3);
  c.beginPath(); c.moveTo(-34,62); c.lineTo(-12,52); c.lineTo(-4,74); c.lineTo(-26,84); c.closePath(); fillOl(c,'#c9481f',3);
  c.beginPath(); c.moveTo(34,62); c.lineTo(12,52); c.lineTo(4,74); c.lineTo(26,84); c.closePath(); fillOl(c,'#c9481f',3);
  rivet(c,-32,112,3); rivet(c,-32,136,3);
  c.beginPath(); rr(c,-13,30,26,28,8); fillOl(c,'#e0a070',3.5);
  c.beginPath(); c.moveTo(-40,58); c.quadraticCurveTo(0,84,40,58); c.quadraticCurveTo(44,78,0,96); c.quadraticCurveTo(-44,78,-40,58); c.closePath(); fillOl(c,'#e4572e',4);
  c.beginPath(); c.arc(-42,4,10,0,TAU); fillOl(c,'#f0b486',3.2); c.beginPath(); c.arc(42,4,10,0,TAU); fillOl(c,'#f0b486',3.2);
  c.beginPath(); c.ellipse(0,0,42,46,0,0,TAU); fillOl(c, rgrad(c,-8,-10,4,56,[[0,'#ffe0be'],[0.7,'#f4bd8a'],[1,'#d18c5a']]),4);
  c.beginPath(); c.moveTo(-44,-4); c.quadraticCurveTo(-50,-44,-18,-52); c.quadraticCurveTo(14,-60,40,-40); c.quadraticCurveTo(50,-22,44,-4); c.lineTo(36,-22); c.quadraticCurveTo(26,-30,14,-24); c.lineTo(6,-34); c.quadraticCurveTo(-8,-26,-22,-28); c.quadraticCurveTo(-34,-26,-44,-4); c.closePath();
  fillOl(c, lgrad(c,-40,-56,30,-10,[[0,'#7a4a24'],[1,'#3e2310']]),4);
  c.strokeStyle='rgba(255,220,170,.35)'; c.lineWidth=3; c.beginPath(); c.moveTo(-26,-42); c.quadraticCurveTo(-6,-52,16,-46); c.stroke();
  c.fillStyle='#3a2a1a'; rr(c,-40,-33,80,7,3); c.fill(); ol(c,2.5); c.stroke();
  for(const gx of [-18,18]){
    c.beginPath(); c.arc(gx,-34,14,0,TAU); fillOl(c, lgrad(c,gx-14,-48,gx+14,-20,[[0,'#ffe28a'],[0.5,'#d9a52a'],[1,'#7a5210']]),3.5);
    c.beginPath(); c.arc(gx,-34,8.5,0,TAU); fillOl(c, lgrad(c,gx-8,-42,gx+8,-26,[[0,'#c9f4ff'],[1,'#3ba6d9']]),2.5);
    c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(gx-3,-37,2.4,0,TAU); c.fill();
  }
  c.fillStyle='#c9a227'; c.fillRect(-6,-38,12,7); ol(c,2); c.strokeRect(-6,-38,12,7);
  pEye(c,-19,4,12,13,e,'#7a4418',-1); pEye(c,19,4,12,13,e,'#7a4418',1);
  pBrow(c,-14,16,8,e.brow,'#4a2a12',6);
  c.strokeStyle='rgba(120,70,40,.8)'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(2,8); c.lineTo(5,18); c.lineTo(-1,19); c.stroke();
  pMouth(c,e.mouth,31,26);
  c.fillStyle='rgba(60,45,35,.30)'; c.beginPath(); c.ellipse(28,20,9,4,0.4,0,TAU); c.fill(); c.fillStyle='rgba(60,45,35,.22)'; c.beginPath(); c.ellipse(-28,24,6,3,-0.3,0,TAU); c.fill();
  if(e.blush){ c.fillStyle='rgba(255,120,90,'+e.blush+')'; c.beginPath(); c.ellipse(-28,18,9,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(28,18,9,5,0,0,TAU); c.fill(); }
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(38,-22); c.quadraticCurveTo(46,-8,38,-4); c.quadraticCurveTo(30,-8,38,-22); c.fill(); ol(c,2.5); c.stroke(); }
  if(e.vein){ c.strokeStyle='#e23b3b'; c.lineWidth=3.5; c.beginPath(); c.moveTo(30,-44); c.lineTo(38,-48); c.lineTo(34,-40); c.lineTo(42,-38); c.stroke(); }
}
function pBrass(c,e,t){
  c.beginPath(); c.moveTo(-80,160); c.quadraticCurveTo(-74,86,-40,72); c.lineTo(40,72); c.quadraticCurveTo(74,86,80,160); c.closePath();
  fillOl(c, lgrad(c,-80,70,80,160,[[0,'#ffe28a'],[0.45,'#c9952a'],[1,'#6a4410']]),4.5);
  rivet(c,-52,120,4); rivet(c,52,120,4);
  c.beginPath(); c.moveTo(-46,64); c.quadraticCurveTo(0,96,46,64); c.quadraticCurveTo(50,86,0,106); c.quadraticCurveTo(-50,86,-46,64); c.closePath(); fillOl(c,'#e4572e',4);
  c.beginPath(); rr(c,-18,40,36,30,8); fillOl(c,'#8a8f99',3.5);
  c.beginPath(); rr(c,-48,-54,96,100,34); fillOl(c, lgrad(c,-48,-54,48,46,[[0,'#fff0b0'],[0.35,'#e0b040'],[0.75,'#a8761e'],[1,'#5f3e0c']]),4.5);
  c.strokeStyle='rgba(255,250,220,.55)'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.arc(0,-8,38,Math.PI*1.12,Math.PI*1.55); c.stroke();
  for(const p of [[-38,-40],[0,-48],[38,-40],[-42,34],[42,34],[-24,42],[24,42]]) rivet(c,p[0],p[1],3);
  c.strokeStyle='#3a2408'; c.lineWidth=2.6; c.beginPath(); c.moveTo(-40,-14); c.lineTo(-32,-4); c.lineTo(-38,4); c.lineTo(-30,12); c.stroke();
  c.beginPath(); rr(c,-6,-74,12,22,4); fillOl(c,'#8a8f99',3); c.beginPath(); c.arc(0,-78,7,0,TAU); fillOl(c,'#c9a227',3);
  const eo=Math.min(1.15,e.eye);
  for(const ex of [-22,22]){
    c.beginPath(); c.arc(ex,-10,15,0,TAU); fillOl(c,'#161a20',3.5);
    drawGlow(c,ex,-10,16*(e.glow||1),'#7fe3ff',0.6);
    c.fillStyle='#bff6ff'; c.beginPath(); c.arc(ex,-10,7.5*eo,0,TAU); c.fill(); ol(c,2.5); c.stroke();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex-2.5,-13,2.4,0,TAU); c.fill();
  }
  for(const s of [-1,1]){ c.save(); c.translate(s*22,-30); c.rotate(s*e.brow*0.35); c.beginPath(); rr(c,-15,-5,30,10,3); fillOl(c,'#8a6a1c',2.6); c.restore(); }
  if(e.mouth==='smile'||e.mouth==='smirk'){
    c.strokeStyle='#07080b'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-22,26); c.quadraticCurveTo(0,40,22,26); c.stroke();
    c.strokeStyle='#ffe28a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-18,29); c.quadraticCurveTo(0,39,18,29); c.stroke();
  } else if(e.mouth==='open'||e.mouth==='grit'||e.mouth==='frown'){
    c.beginPath(); rr(c,-24,20,48,22,8); fillOl(c,'#161a20',3); c.fillStyle='#bff6ff'; c.fillRect(-14,25,28,3); c.fillRect(-14,32,28,3);
  } else {
    c.beginPath(); rr(c,-22,22,44,18,7); fillOl(c,'#161a20',3);
    c.strokeStyle='#c9952a'; c.lineWidth=2.2; for(let i=0;i<4;i++){ c.beginPath(); c.moveTo(-14+i*9,25); c.lineTo(-14+i*9,37); c.stroke(); }
  }
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(44,-34); c.quadraticCurveTo(52,-18,44,-14); c.quadraticCurveTo(36,-18,44,-34); c.fill(); ol(c,2.5); c.stroke(); }
  if(e.shade){ c.fillStyle='rgba(10,20,40,.2)'; c.beginPath(); c.ellipse(0,-28,44,16,0,0,TAU); c.fill(); }
}
function pVolkan(c,e,t){
  c.beginPath(); c.moveTo(-92,160); c.quadraticCurveTo(-86,84,-46,68); c.lineTo(46,68); c.quadraticCurveTo(86,84,92,160); c.closePath();
  fillOl(c, lgrad(c,-92,66,92,160,[[0,'#8a94a0'],[0.5,'#4a5460'],[1,'#232a32']]),4.5);
  rivet(c,-66,110,4.5); rivet(c,66,110,4.5); rivet(c,-52,138,4.5); rivet(c,52,138,4.5);
  c.beginPath(); rr(c,-20,36,40,34,8); fillOl(c,'#b8693e',3.5);
  c.beginPath(); c.arc(0,-10,52,Math.PI,0); c.lineTo(52,2); c.lineTo(-52,2); c.closePath(); fillOl(c, lgrad(c,-52,-62,52,2,[[0,'#9aa6b4'],[0.5,'#5a6674'],[1,'#2f3842']]),4.5);
  c.fillStyle='#c9a227'; c.fillRect(-54,-2,108,12); ol(c,3.5); c.strokeRect(-54,-2,108,12); rivet(c,-40,-4,3); rivet(c,40,-4,3); rivet(c,0,-4,3);
  c.beginPath(); rr(c,-10,-84,20,26,4); fillOl(c,'#3d4854',3.4); c.beginPath(); rr(c,-14,-92,28,12,4); fillOl(c,'#2a323c',3);
  c.beginPath(); c.arc(-46,8,10,0,TAU); fillOl(c,'#d98b5a',3.2); c.beginPath(); c.arc(46,8,10,0,TAU); fillOl(c,'#d98b5a',3.2);
  c.beginPath(); c.ellipse(0,4,46,44,0,0,TAU); fillOl(c, rgrad(c,-10,-10,4,60,[[0,'#f0b088'],[0.65,'#d98b5a'],[1,'#a05a34']]),4.5);
  for(const s of [-1,1]){ c.save(); c.translate(s*21,-20); c.rotate(s*(0.18+e.brow*0.22)); c.beginPath(); rr(c,-17,-6,34,12,5); fillOl(c,'#eef0f3',3.4); c.restore(); }
  if(e.eye>1.2){ for(const ex of [-19,19]){ c.fillStyle='#fff'; c.beginPath(); c.arc(ex,8,9.5,0,TAU); c.fill(); ol(c,3); c.stroke(); c.fillStyle='#2a1a10'; c.beginPath(); c.arc(ex,8,3.8,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(ex-3,5,1.5,0,TAU); c.fill(); } }
  else { for(const ex of [-19,19]){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(ex,8,9,6.5,0,0,TAU); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle='#ffb020'; c.beginPath(); c.arc(ex,8,3.8,0,TAU); c.fill(); c.fillStyle='#2a1a10'; c.beginPath(); c.arc(ex,8,2,0,TAU); c.fill(); c.fillStyle='rgba(30,20,10,'+(0.22+0.5*Math.max(0,e.brow))+')'; c.beginPath(); c.rect(ex-9,-1,18,6+3*Math.max(0,e.brow)); c.fill(); } }
  c.strokeStyle='#7a3a1c'; c.lineWidth=4.5; c.lineCap='round'; c.beginPath(); c.moveTo(-4,12); c.quadraticCurveTo(0,26,10,24); c.stroke();
  const mo=e.mouth;
  for(const s of [-1,1]){ c.save(); c.scale(s,1); c.beginPath(); c.moveTo(0,30); c.quadraticCurveTo(22,24,42,34+(mo==='frown'?-6:0)); c.quadraticCurveTo(30,44,10,40); c.quadraticCurveTo(4,44,0,40); c.closePath(); fillOl(c,'#e6e8ec',3.8); c.restore(); }
  if(mo==='open'||mo==='grit'){ c.beginPath(); rr(c,-15,40,30,12,5); fillOl(c,'#3a1414',3); c.fillStyle='#fff'; c.fillRect(-11,43,22,3); }
  c.fillStyle='rgba(40,30,25,.3)'; c.beginPath(); c.ellipse(-26,26,10,5,0.3,0,TAU); c.fill();
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(42,-20); c.quadraticCurveTo(50,-4,42,0); c.quadraticCurveTo(34,-4,42,-20); c.fill(); ol(c,2.5); c.stroke(); }
  if(e.shade){ c.fillStyle='rgba(10,10,30,.2)'; c.beginPath(); c.ellipse(0,-8,46,16,0,0,TAU); c.fill(); }
}
function pCheolhwa(c,e,t){
  c.beginPath(); c.moveTo(-80,160); c.quadraticCurveTo(-72,92,-40,78); c.lineTo(-18,66); c.lineTo(0,96); c.lineTo(18,66); c.lineTo(40,78); c.quadraticCurveTo(72,92,80,160); c.closePath();
  fillOl(c, lgrad(c,-80,70,80,160,[[0,'#6a5a78'],[0.5,'#3a2c44'],[1,'#1c1424']]),4.5);
  c.save(); c.globalCompositeOperation='lighter'; c.strokeStyle='#ff8a2a'; c.lineWidth=3; c.globalAlpha=0.8;
  c.beginPath(); c.moveTo(-34,90); c.lineTo(-28,112); c.lineTo(-36,134); c.stroke(); c.beginPath(); c.moveTo(30,86); c.lineTo(36,112); c.lineTo(28,138); c.stroke(); c.restore();
  c.beginPath(); c.moveTo(-42,-14); c.quadraticCurveTo(-70,28,-62,96); c.quadraticCurveTo(-46,52,-38,26); c.closePath(); fillOl(c,'#d9dce8',4);
  c.beginPath(); c.moveTo(42,-14); c.quadraticCurveTo(70,28,62,96); c.quadraticCurveTo(46,52,38,26); c.closePath(); fillOl(c,'#d9dce8',4);
  c.beginPath(); rr(c,-12,34,24,34,8); fillOl(c,'#e8c8c8',3.5);
  c.beginPath(); c.moveTo(-38,-8); c.quadraticCurveTo(-40,-52,0,-56); c.quadraticCurveTo(40,-52,38,-8); c.quadraticCurveTo(36,30,0,50); c.quadraticCurveTo(-36,30,-38,-8); c.closePath();
  fillOl(c, rgrad(c,-6,-10,4,60,[[0,'#fff6f2'],[0.6,'#f0d4d4'],[1,'#c99aa4']]),4);
  c.beginPath(); c.moveTo(-40,-10); c.quadraticCurveTo(-44,-56,0,-62); c.quadraticCurveTo(44,-56,40,-10); c.quadraticCurveTo(28,-30,10,-26); c.quadraticCurveTo(0,-38,-12,-26); c.quadraticCurveTo(-28,-32,-40,-10); c.closePath(); fillOl(c, lgrad(c,-30,-62,30,-10,[[0,'#f4f6ff'],[1,'#b9bed4']]),4);
  for(let k=-2;k<=2;k++){ const gx=k*17; const h=k===0?38:24-Math.abs(k)*4; c.beginPath(); c.moveTo(gx-8,-52); c.lineTo(gx,-52-h); c.lineTo(gx+8,-52); c.closePath(); fillOl(c,'#ffd76a',3.2); }
  drawGear(c,0,-62,11,8,t*0.8,'#ffd76a','#07080b','rgba(255,255,255,.6)');
  for(const s of [-1,1]){
    c.save(); c.translate(s*18,-4); c.rotate(s*-0.12);
    c.fillStyle='#fff'; c.beginPath(); c.moveTo(-13,0); c.quadraticCurveTo(0,-9*Math.max(0.5,e.eye),13,0); c.quadraticCurveTo(0,7*Math.min(1.2,e.eye+0.2),-13,0); c.closePath(); c.fill(); ol(c,3.2); c.stroke();
    c.fillStyle='#d92a45'; c.beginPath(); c.arc(0,0,6,0,TAU); c.fill(); c.fillStyle='#2a0a10'; c.beginPath(); c.arc(0,0,3,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(-2,-2,1.8,0,TAU); c.fill();
    c.strokeStyle='#07080b'; c.lineWidth=3.4; c.beginPath(); c.moveTo(-14,-1); c.lineTo(-18,-6); c.stroke();
    c.restore();
  }
  pBrow(c,-20,14,6,e.brow,'#7a8098',5);
  c.strokeStyle='rgba(150,90,100,.8)'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(0,8); c.lineTo(2,18); c.lineTo(-3,19); c.stroke();
  c.fillStyle='#c9203e'; c.beginPath(); c.moveTo(-12,32); c.quadraticCurveTo(0,26,12,32); c.quadraticCurveTo(0,42,-12,32); c.closePath(); c.fill(); ol(c,2.8); c.stroke();
  if(e.mouth==='smile'||e.mouth==='smirk'){ c.strokeStyle='#07080b'; c.lineWidth=3; c.beginPath(); c.moveTo(-16,28); c.quadraticCurveTo(0,40,16,28); c.stroke(); }
  if(e.blush){ c.fillStyle='rgba(255,110,120,'+e.blush+')'; c.beginPath(); c.ellipse(-26,18,9,4,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(26,18,9,4,0,0,TAU); c.fill(); }
  drawGear(c,42,18,7,7,t,'#ffd76a','#07080b','rgba(255,255,255,.6)');
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(34,-22); c.quadraticCurveTo(42,-8,34,-4); c.quadraticCurveTo(26,-8,34,-22); c.fill(); ol(c,2.5); c.stroke(); }
  if(e.shade){ c.fillStyle='rgba(20,20,50,.16)'; c.beginPath(); c.ellipse(0,-16,40,16,0,0,TAU); c.fill(); }
}
function pTesla(c,e,t){
  c.beginPath(); c.moveTo(-84,160); c.quadraticCurveTo(-76,88,-42,72); c.lineTo(42,72); c.quadraticCurveTo(76,88,84,160); c.closePath();
  fillOl(c, lgrad(c,-84,70,84,160,[[0,'#4a468a'],[0.6,'#2a2752'],[1,'#12102a']]),4.5);
  for(let k=0;k<4;k++){ c.fillStyle=lgrad(c,-46,0,46,0,[[0,'#ffbe6a'],[1,'#a05a1c']]); c.beginPath(); c.ellipse(0,78+k*9,46-k*3,6,0,0,TAU); c.fill(); ol(c,3); c.stroke(); }
  c.beginPath(); rr(c,-12,34,24,32,8); fillOl(c,'#d9a888',3.5);
  c.beginPath(); c.ellipse(0,0,40,48,0,0,TAU); fillOl(c, rgrad(c,-8,-10,4,58,[[0,'#fff2e4'],[0.7,'#e8b898'],[1,'#b07a5c']]),4.2);
  c.beginPath(); c.arc(-41,4,9,0,TAU); fillOl(c,'#d9a888',3); c.beginPath(); c.arc(41,4,9,0,TAU); fillOl(c,'#d9a888',3);
  c.beginPath(); c.moveTo(-42,-8); c.lineTo(-54,-44); c.lineTo(-34,-30); c.lineTo(-36,-62); c.lineTo(-14,-38); c.lineTo(-4,-70); c.lineTo(10,-40); c.lineTo(26,-64); c.lineTo(30,-34); c.lineTo(52,-46); c.lineTo(42,-6); c.lineTo(24,-26); c.lineTo(10,-18); c.lineTo(-6,-28); c.lineTo(-24,-20); c.closePath();
  fillOl(c, lgrad(c,-30,-70,30,-10,[[0,'#3a3f6a'],[0.5,'#1d2238'],[1,'#0e1020']]),4);
  c.strokeStyle='rgba(140,220,255,.5)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-30,-40); c.lineTo(-34,-54); c.moveTo(2,-44); c.lineTo(6,-60); c.stroke();
  c.fillStyle='#2a2014'; rr(c,-42,-12,84,9,4); c.fill(); ol(c,2.5); c.stroke();
  for(const gx of [-19,19]){
    c.beginPath(); c.arc(gx,2,16,0,TAU); fillOl(c, lgrad(c,gx-16,-14,gx+16,18,[[0,'#ffe28a'],[0.5,'#c9952a'],[1,'#7a5210']]),3.6);
    drawGlow(c,gx,2,20*(e.glow||1),'#7ce6ff',0.85);
    c.beginPath(); c.arc(gx,2,10.5,0,TAU); fillOl(c, rgrad(c,gx-3,-2,1,12,[[0,'#e8fdff'],[0.5,'#7ce6ff'],[1,'#1a7a9a']]),2.6);
    c.fillStyle='rgba(255,255,255,.9)'; c.beginPath(); c.arc(gx-3.5,-1,2.6,0,TAU); c.fill();
    if(e.eye<0.8){ c.fillStyle='rgba(40,30,10,.7)'; c.fillRect(gx-10,-8,20,9); }
  }
  c.fillStyle='#c9a227'; c.fillRect(-5,-2,10,8); ol(c,2); c.strokeRect(-5,-2,10,8);
  pBrow(c,-22,10,19,e.brow,'#1d2238',6);
  c.strokeStyle='rgba(130,80,60,.9)'; c.lineWidth=3; c.beginPath(); c.moveTo(0,12); c.lineTo(4,22); c.lineTo(-2,23); c.stroke();
  if(e.mouth==='open'||e.mouth==='grit'||e.mouth==='smile'){
    c.beginPath(); rr(c,-20,30,40,16,7); fillOl(c,'#2a0e0e',3); c.fillStyle='#fff'; c.fillRect(-16,32,32,6); c.strokeStyle='#07080b'; c.lineWidth=1.8; for(let i=-1;i<=1;i++){ c.beginPath(); c.moveTo(i*9,32); c.lineTo(i*9,38); c.stroke(); }
  } else if(e.mouth==='frown'){ pMouth(c,'frown',36,24); } else { pMouth(c,'smirk',36,26); }
  c.fillStyle='rgba(50,40,60,.3)'; c.beginPath(); c.ellipse(-28,24,9,4,0.3,0,TAU); c.fill();
  if((e.glow||1)>=1){ jitterBolt(c,-52,60,-64,10,'#9feaff',0.75,2.8,3.1); jitterBolt(c,54,74,66,20,'#9feaff',0.75,2.8,7.7); }
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(38,-26); c.quadraticCurveTo(46,-12,38,-8); c.quadraticCurveTo(30,-12,38,-26); c.fill(); ol(c,2.5); c.stroke(); }
}
function pChronos(c,e,t){
  c.save(); c.translate(0,2); c.rotate(t*0.2); const gp=gearPath(16,66); c.fillStyle='#5a4a2a'; c.fill(gp,'evenodd'); ol(c,4); c.stroke(gp); c.restore();
  c.beginPath(); c.moveTo(-86,160); c.quadraticCurveTo(-74,88,-40,72); c.lineTo(40,72); c.quadraticCurveTo(74,88,86,160); c.closePath();
  fillOl(c, lgrad(c,-86,70,86,160,[[0,'#8a7440'],[0.5,'#4a3a1c'],[1,'#1e160a']]),4.5);
  drawGear(c,-52,116,18,8,t*0.6,'#ffd76a','#07080b','rgba(255,255,255,.4)'); drawGear(c,52,118,16,8,-t*0.7,'#ffd76a','#07080b','rgba(255,255,255,.4)');
  c.beginPath(); c.arc(0,0,54,0,TAU); fillOl(c, rgrad(c,-8,-10,6,60,[[0,'#fff8e0'],[0.65,'#e8d4a0'],[1,'#a8905a']]),4.5);
  c.fillStyle='#2a2218'; for(let k=0;k<12;k++){ const a=k*TAU/12; c.save(); c.translate(Math.cos(a)*45,Math.sin(a)*45); c.rotate(a); c.fillRect(-3,-2,k%3===0?12:7,4); c.restore(); }
  const h1=t*0.4, h2=t*1.1;
  c.lineCap='round';
  c.strokeStyle='#14100c'; c.lineWidth=6; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(h1)*28,Math.sin(h1)*28); c.stroke();
  c.strokeStyle='#ffd76a'; c.lineWidth=3.4; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(h1)*28,Math.sin(h1)*28); c.stroke();
  c.strokeStyle='#14100c'; c.lineWidth=4; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(h2)*42,Math.sin(h2)*42); c.stroke();
  c.strokeStyle='#ffd76a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(h2)*42,Math.sin(h2)*42); c.stroke();
  c.fillStyle='#c9a227'; c.beginPath(); c.arc(0,0,6,0,TAU); c.fill(); ol(c,2.4); c.stroke();
  const eg=Math.max(0.5,e.eye);
  for(const ex of [-18,18]){
    drawGlow(c,ex,-8,18*eg,'#ffd76a',0.85);
    c.fillStyle='#fffbe0'; c.beginPath(); c.ellipse(ex,-8,10*eg,6.5*eg,0,0,TAU); c.fill(); ol(c,3); c.stroke();
    c.fillStyle='#7a4a10'; c.beginPath(); c.arc(ex,-8,3.4*(e.pupil||1),0,TAU); c.fill();
    c.fillStyle='#fff'; c.beginPath(); c.arc(ex-3,-10,1.6,0,TAU); c.fill();
  }
  pBrow(c,-22,18,12,e.brow,'#2a2016',6);
  const sw=Math.sin(t*2.2)*0.2;
  c.save(); c.translate(0,46); c.rotate(sw); c.strokeStyle='#07080b'; c.lineWidth=5; c.beginPath(); c.moveTo(0,0); c.lineTo(0,40); c.stroke(); c.strokeStyle='#ffd76a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,0); c.lineTo(0,40); c.stroke();
  c.beginPath(); c.arc(0,50,13,0,TAU); fillOl(c,lgrad(c,-13,37,13,63,[[0,'#fff0b0'],[1,'#c98a1c']]),3.2); c.restore();
  c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(-26,-52); c.lineTo(-20,-76); c.lineTo(-8,-60); c.lineTo(0,-82); c.lineTo(8,-60); c.lineTo(20,-76); c.lineTo(26,-52); c.closePath(); c.fill(); ol(c,3.4); c.stroke();
  drawGlow(c,0,-66,18,'#ffd76a',0.55);
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(48,-30); c.quadraticCurveTo(56,-16,48,-12); c.quadraticCurveTo(40,-16,48,-30); c.fill(); ol(c,2.5); c.stroke(); }
  if(e.shade){ c.fillStyle='rgba(20,20,50,.14)'; c.beginPath(); c.ellipse(0,-20,46,16,0,0,TAU); c.fill(); }
}
function pLooter(c,e,t){
  c.beginPath(); c.moveTo(-60,150); c.quadraticCurveTo(-72,40,-30,-28); c.quadraticCurveTo(0,-64,30,-28); c.quadraticCurveTo(72,40,60,150); c.closePath();
  fillOl(c, lgrad(c,-60,-30,60,150,[[0,'#4a5a3a'],[0.5,'#2a3524'],[1,'#12180f']]),4.5);
  c.beginPath(); c.ellipse(0,14,38,44,0,0,TAU); fillOl(c,'#1a1d22',4);
  drawGlow(c,0,-2,30,'#ff3b2e',0.8);
  c.beginPath(); c.arc(0,-2,14,0,TAU); fillOl(c,rgrad(c,-4,-6,2,16,[[0,'#ffb0a0'],[0.5,'#ff3b2e'],[1,'#7a1008']]),3.4);
  c.fillStyle='rgba(255,255,255,.85)'; c.beginPath(); c.arc(-4,-6,3,0,TAU); c.fill();
  c.fillStyle='#c9a227'; c.beginPath(); for(let k=-3;k<=3;k++){ const gx=k*9; c.moveTo(gx-4,30); c.lineTo(gx,40); c.lineTo(gx+4,30); c.closePath(); } c.fill(); ol(c,2.4); c.stroke();
  c.strokeStyle='#0a0d08'; c.lineWidth=5; c.beginPath(); c.moveTo(-32,-16); c.quadraticCurveTo(0,-52,32,-16); c.stroke();
  if(e.sweat){ c.fillStyle='#9fe3ff'; c.beginPath(); c.moveTo(40,-24); c.quadraticCurveTo(48,-10,40,-6); c.quadraticCurveTo(32,-10,40,-24); c.fill(); ol(c,2.5); c.stroke(); }
}
function drawPortrait(c,who,emo,cx,cy,s,t){
  const e=EMO[emo]||EMO.normal;
  c.save(); c.translate(cx,cy); c.scale(s,s);
  if(who==='doyun') pDoyun(c,e,t); else if(who==='brass') pBrass(c,e,t); else if(who==='volkan') pVolkan(c,e,t); else if(who==='cheolhwa') pCheolhwa(c,e,t); else if(who==='tesla') pTesla(c,e,t); else if(who==='chronos') pChronos(c,e,t); else if(who==='looter') pLooter(c,e,t);
  c.restore();
}
GameSprites.portrait=drawPortrait;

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
 *  v2.0 독립 모듈 공개 API — window.GearBrawlerSpritesV2
 * ========================================================================== */
global.GearBrawlerSpritesV2 = {
  VERSION: 'v2.0',
  W: W, H: H, FLOOR: FLOOR,
  ZONES: ZONES, CHARS: CHARS, EMOS: Object.keys(EMO), EMO_NAME: EMO_NAME,
  WHO_IDS: ['doyun', 'brass', 'volkan', 'cheolhwa', 'tesla', 'chronos', 'looter'],
  drawPortrait: drawPortrait,
  drawBG: drawBG, drawFloor: drawFloor, drawGear: drawGear,
  drawVolkan: drawVolkan, drawCheolhwa: drawCheolhwa, drawTesla: drawTesla, drawChronos: drawChronos,
  drawGrunt: drawGrunt, drawDrone: drawDrone, drawHeavy: drawHeavy, drawPickup: drawPickup,
  bossWarn: bossWarn,
  GameSprites: GameSprites, FX: FX, drawGlow: drawGlow,
  FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, applyFilter: applyFilter,
};

})(typeof window !== 'undefined' ? window : this);
