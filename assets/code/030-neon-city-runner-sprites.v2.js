/* ============================================================================
 * 030-neon-city-runner-sprites.v2.js — [030] 네온 시티 러너 ULTRA v2.0 코드 아트 모듈
 * 「새벽 4시의 네온 배달부 — 0번 신호」 · 원본: games/030-neon-city-runner-v2.html
 *   v1.0 assets/code/030-neon-city-runner-sprites.js 는 그대로 보존(덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함 (Canvas 2D · 80s 시티팝 신스웨이브 × 빗속 네온 반사 × 다층 원경 · 외부 이미지 0):
 *   · 초상화 7인(레이·미라·카일·렉스·세라·헬릭스 제로·HELIX) × 감정 7종(normal·smile·angry·shock·sad·deter·smug)
 *   · 주인공 레이(drawRunner) · 장애물 6종(barrier·gate·wall·laser·thug·drone via drawObstacle) + pit
 *   · 보스 4인(카일·렉스·세라·헬릭스 제로 via drawBoss) · 코인·테이프·와이어포인트·적탄
 *   · 배경 4구역(구시가지 골목·고속 고가도로·홀로그램 상업지·하늘 모노레일) + radio·dawn 특수 배경(drawBG)
 *   · GameFX(네온 파티클·링·아크·RGB 잔상) · GameSprites
 *   · 팔레트/필터 스위처: none · neon · sepia · mono · ink · sunset
 * 사용: <script src="../code/030-neon-city-runner-sprites.v2.js"></script> → window.NeonCityRunnerSpritesV2
 *   예) NeonCityRunnerSpritesV2.drawBG(ctx, t, 0, {}); NeonCityRunnerSpritesV2.drawRunner(ctx, p, t);
 *       NeonCityRunnerSpritesV2.drawPortrait(ctx, 'ray', 'deter', 195, 330, 2.2, t);
 *       NeonCityRunnerSpritesV2.setFilter('neon'); NeonCityRunnerSpritesV2.applyFilter(ctx, 390, 800);
 * 데모: assets/demos/030-neon-city-runner-v2-demo.html
 * ========================================================================== */
(function (global) {
  'use strict';
const W=390,H=800,GY=600,TAU=Math.PI*2;
const SS=Math.min(2,Math.max(1,Math.round(window.devicePixelRatio||1)));
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hexA(hex,a){ let h=hex.replace('#',''); if(h.length===3) h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
function ol(c,lw,col){ c.strokeStyle=col||'#080418'; c.lineWidth=lw||3; c.lineJoin='round'; c.lineCap='round'; }
function fillOl(c,fill,lw,col){ c.fillStyle=fill; c.fill(); ol(c,lw||3,col); c.stroke(); }
function lgrad(c,x0,y0,x1,y1,stops){ const gr=c.createLinearGradient(x0,y0,x1,y1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rgrad(c,x,y,r0,r1,stops){ const gr=c.createRadialGradient(x,y,r0,x,y,r1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function glowTxt(c,s,x,y,col,a,blur){ c.save(); c.textAlign='center'; c.font='900 10px system-ui,sans-serif'; c.fillStyle=hexA(col,a==null?0.35:a); c.fillText(s,x,y); c.restore(); }
const ZONES=[
 {name:'1구역 · 구시가지 골목', short:'구시가지 골목', bossName:"보안장교 '체이서' 카일", bossShort:'카일', bossId:0,
  relic:'0번 테이프 A면', relicDesc:'라디오 0번 첫 방송이 담긴 테이프.',
  pal:{sky0:'#14032a',sky1:'#5a1050',sky2:'#ff5b8a',sun0:'#fff07a',sun1:'#ff3d8a',neon:'#ff4fd8',accent:'#ffd84f',road:'#120826',roadLine:'#ff4fd8',haze:'#ff6bb0',far:'#26094a',mid:'#3a0e60',near:'#170631',lamp:'#ffb84f'},rain:0.3},
 {name:'2구역 · 고속 고가도로', short:'고가도로', bossName:"보안장교 '브레이커' 렉스", bossShort:'렉스', bossId:1,
  relic:'미라의 송신기 코일', relicDesc:'빗물에도 전파가 끊기지 않는 코일.',
  pal:{sky0:'#031616',sky1:'#0a423c',sky2:'#1fb98a',sun0:'#dcffe9',sun1:'#22d6a0',neon:'#45f0c8',accent:'#a8ff6a',road:'#06181c',roadLine:'#45f0c8',haze:'#3fd9b4',far:'#062328',mid:'#0a373a',near:'#04171a',lamp:'#7fffd4'},rain:1.0},
 {name:'3구역 · 홀로그램 상업지', short:'홀로그램 상업지', bossName:"보안장교 '미라주' 세라", bossShort:'세라', bossId:2,
  relic:'홀로그램 마스터키', relicDesc:'모든 광고판을 켜고 끄는 금빛 키.',
  pal:{sky0:'#1a0e02',sky1:'#5e3204',sky2:'#ffb21f',sun0:'#fff6c8',sun1:'#ffb400',neon:'#ffd24a',accent:'#ff7a3c',road:'#180f04',roadLine:'#ffd24a',haze:'#ffc04a',far:'#331b05',mid:'#4e2908',near:'#1f1104',lamp:'#ffd24a'},rain:0.22},
 {name:'4구역 · 하늘 모노레일', short:'하늘 모노레일', bossName:"총괄 보안장교 '헬릭스 제로'", bossShort:'제로', bossId:3,
  relic:'모노레일 송신탑 열쇠', relicDesc:'송신탑에 꽂으면 새벽 5시가 열린다.',
  pal:{sky0:'#03061c',sky1:'#12236e',sky2:'#4a7bff',sun0:'#e6f2ff',sun1:'#6fa0ff',neon:'#6f8cff',accent:'#b7e0ff',road:'#050b22',roadLine:'#6f8cff',haze:'#7fa2ff',far:'#091440',mid:'#12245e',near:'#060f2c',lamp:'#b7e0ff'},rain:0.45}
];
const EMO_NAME={normal:'보통',smile:'미소',angry:'격노',shock:'경악',sad:'슬픔',deter:'결의',smug:'여유'};
const CHARS={
 ray:{name:'레이',color:'#3df2ff'},
 mira:{name:'미라',color:'#ff5bd0'},
 kyle:{name:'카일',color:'#ff8a3c'},
 rex:{name:'렉스',color:'#48f0a8'},
 sera:{name:'세라',color:'#ffd24a'},
 zero:{name:'헬릭스 제로',color:'#a8c4ff'},
 helix:{name:'HELIX',color:'#8fb7ff'}
};
const FX={
 parts:[], rings:[], texts:[], echoes:[], arcs:[], shk:0, flashV:0, flashCol:'#fff', stopT:0,
 burst(x,y,col,n,opt){ opt=opt||{}; const sp=opt.sp||180; for(let i=0;i<(n||8);i++){ const a=rnd(0,TAU), v=rnd(sp*0.25,sp); this.parts.push({x,y,vx:Math.cos(a)*v+(opt.vx||0),vy:Math.sin(a)*v+(opt.vy||0),life:rnd(0.2,opt.life||0.55),max:opt.life||0.55,col:col||'#7ef9ff',sz:rnd(2,opt.sz||4.5),g:opt.g==null?520:opt.g,streak:!!opt.streak}); } },
 spark(x,y,col,n,dirx,diry){ const d=dirx==null?-1:dirx, e=diry==null?-0.4:diry; for(let i=0;i<(n||8);i++){ this.parts.push({x:x+rnd(-3,3),y:y+rnd(-3,3),vx:d*rnd(60,340)+rnd(-60,60),vy:e*rnd(60,300)+rnd(-140,60),life:rnd(0.15,0.4),max:0.4,col:col||'#ffe86a',sz:rnd(1.6,3.2),g:380,streak:true}); } },
 splash(x,y,col,n){ for(let i=0;i<(n||3);i++){ this.parts.push({x:x+rnd(-5,5),y:y-2,vx:rnd(-70,40),vy:-rnd(50,170),life:rnd(0.2,0.4),max:0.4,col:col||'#bfe9ff',sz:rnd(1.5,2.6),g:640,streak:false}); } },
 ring(x,y,r0,r1,col,life,lw){ this.rings.push({x,y,r0,r1,col,life,max:life,lw:lw||3}); },
 text(x,y,s,col,size,life){ this.texts.push({x,y,s,col:col||'#fff',size:size||14,life:life||0.7,max:life||0.7}); },
 echo(P){ this.echoes.push({x:P.x,y:P.y,slide:P.slide>0,vy:P.vy,onG:P.onG,wallT:P.wallT,t:0,life:0.3}); },
 arc(x0,y0,x1,y1,col,life){ this.arcs.push({x0,y0,x1,y1,col:col||'#7ef9ff',life:life||0.42,max:life||0.42,seed:Math.random()*1000}); },
 shake(a){ this.shk=Math.max(this.shk,a); },
 flash(a,col){ this.flashV=Math.max(this.flashV,a); this.flashCol=col||'#fff'; },
 hitStop(t){ this.stopT=Math.max(this.stopT,t); },
 reset(){ this.parts.length=0; this.rings.length=0; this.texts.length=0; this.echoes.length=0; this.arcs.length=0; this.shk=0; this.flashV=0; this.stopT=0; },
 update(dt){
  for(let i=this.parts.length-1;i>=0;i--){ const p=this.parts[i]; p.life-=dt; if(p.life<=0){ this.parts.splice(i,1); continue; } p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; }
  for(let i=this.rings.length-1;i>=0;i--){ const r=this.rings[i]; r.life-=dt; if(r.life<=0) this.rings.splice(i,1); }
  for(let i=this.texts.length-1;i>=0;i--){ const x=this.texts[i]; x.life-=dt; x.y-=34*dt; if(x.life<=0) this.texts.splice(i,1); }
  for(let i=this.echoes.length-1;i>=0;i--){ const e=this.echoes[i]; e.t+=dt; if(e.t>=e.life) this.echoes.splice(i,1); }
  for(let i=this.arcs.length-1;i>=0;i--){ const a=this.arcs[i]; a.life-=dt; if(a.life<=0) this.arcs.splice(i,1); }
  this.shk=Math.max(0,this.shk-dt*34); this.flashV=Math.max(0,this.flashV-dt*2.6); this.stopT=Math.max(0,this.stopT-dt);
 },
 drawEchoes(c){
  if(!this.echoes.length) return;
  c.save(); c.globalCompositeOperation='lighter';
  for(const e of this.echoes){ const k=1-e.t/e.life; const h=e.slide?22:46;
   for(let n=0;n<2;n++){ const off=(n?4:-4)*(1+e.t*3); c.globalAlpha=k*0.34; c.fillStyle=n?'#ff3df0':'#3df2ff';
    c.beginPath(); c.arc(e.x+off,e.y-h+8,11,0,TAU); c.fill(); c.fillRect(e.x-8+off,e.y-h+16,16,h-24); c.fillRect(e.x-11+off,e.y-10,8,12); c.fillRect(e.x+3+off,e.y-10,8,12); } }
  c.restore();
 },
 draw(c){
  c.save();
  for(const p of this.parts){ const a=clamp(p.life/p.max,0,1);
   if(p.streak){ c.globalCompositeOperation='lighter'; c.globalAlpha=a; c.strokeStyle=p.col; c.lineWidth=p.sz; c.lineCap='round'; c.beginPath(); c.moveTo(p.x,p.y); c.lineTo(p.x-p.vx*0.035,p.y-p.vy*0.035); c.stroke(); }
   else { c.globalCompositeOperation='lighter'; c.globalAlpha=a*0.9; c.fillStyle=p.col; c.fillRect(p.x-p.sz/2,p.y-p.sz/2,p.sz,p.sz); }
  }
  for(const r of this.rings){ const k=1-r.life/r.max; const rad=lerp(r.r0,r.r1,k); c.globalCompositeOperation='lighter'; c.globalAlpha=(1-k)*0.9; c.strokeStyle=r.col; c.lineWidth=Math.max(0.8,r.lw*(1-k)); c.beginPath(); c.arc(r.x,r.y,Math.max(0.5,rad),0,TAU); c.stroke(); }
  for(const a of this.arcs){ const k=a.life/a.max; c.globalCompositeOperation='lighter';
   for(let pass=0;pass<2;pass++){ c.globalAlpha=k*(pass?0.95:0.35); c.strokeStyle=a.col; c.lineWidth=pass?2:6; c.lineJoin='round'; c.beginPath();
    const N=7; for(let i=0;i<=N;i++){ const u=i/N; let px=lerp(a.x0,a.x1,u), py=lerp(a.y0,a.y1,u); if(i>0&&i<N){ px+=(Math.sin(a.seed+i*7.3)*10); py+=(Math.cos(a.seed+i*5.1)*10); } if(i===0) c.moveTo(px,py); else c.lineTo(px,py); } c.stroke(); }
  }
  c.globalCompositeOperation='source-over';
  for(const t of this.texts){ const a=clamp(t.life/t.max,0,1); c.globalAlpha=a; c.textAlign='center'; c.font='900 '+t.size+'px system-ui,sans-serif'; c.lineWidth=4; c.strokeStyle='rgba(4,2,16,.9)'; c.strokeText(t.s,t.x,t.y); c.fillStyle=t.col; c.fillText(t.s,t.x,t.y); }
  c.restore(); c.textAlign='left';
 }
};
const GLOW={};
function glow(col){ if(GLOW[col]) return GLOW[col]; const c2=document.createElement('canvas'); c2.width=c2.height=64; const x=c2.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,.95)'); gr.addColorStop(0.22,hexA(col,0.85)); gr.addColorStop(0.55,hexA(col,0.30)); gr.addColorStop(1,hexA(col,0)); x.fillStyle=gr; x.fillRect(0,0,64,64); GLOW[col]=c2; return c2; }
function drawGlow(c,x,y,r,col,a){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=a==null?1:a; c.drawImage(glow(col),x-r,y-r,r*2,r*2); c.restore(); }
function gctx(){ const c2=document.createElement('canvas'); c2.width=W*SS; c2.height=H*SS; const x=c2.getContext('2d'); x.scale(SS,SS); return {c:c2,x:x}; }
function srnd(seed){ let s=(seed>>>0)||1; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
const HR=470;
const STATIC={far:{},mid:{},near:{}};
let VIG=null;
function vig(){ if(VIG) return VIG; const o=gctx(); const gr=o.x.createRadialGradient(W/2,H*0.46,H*0.24,W/2,H*0.5,H*0.86); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(0.62,'rgba(4,2,18,.10)'); gr.addColorStop(1,'rgba(4,2,18,.66)'); o.x.fillStyle=gr; o.x.fillRect(0,0,W,H); const gr2=o.x.createLinearGradient(0,H-90,0,H); gr2.addColorStop(0,'rgba(4,2,18,0)'); gr2.addColorStop(1,'rgba(4,2,18,.55)'); o.x.fillStyle=gr2; o.x.fillRect(0,H-90,W,90); VIG=o.c; return VIG; }
const STARS={};
function stars(z){ if(STARS[z]) return STARS[z]; const r=srnd(900+z*53), a=[]; for(let i=0;i<58;i++) a.push({x:r()*W,y:r()*HR*0.7,ph:r()*6,sz:r()<0.2?2:1.2}); STARS[z]=a; return a; }
const REFL={}, PUDD={}, RAIN={};
function roadRefl(z){ if(REFL[z]) return REFL[z]; const P=ZONES[z].pal, r=srnd(3100+z*41), a=[]; for(let i=0;i<26;i++){ a.push({x:r()*W,w:3+r()*9,h:38+r()*135,col:[P.neon,P.accent,P.sun1,P.neon][Math.floor(r()*4)],a:0.45+r()*0.55,ph:r()*6}); } REFL[z]=a; return a; }
function puddles(z){ if(PUDD[z]) return PUDD[z]; const r=srnd(3700+z*17), a=[]; for(let i=0;i<8;i++){ a.push({x:r()*W,y:26+r()*140,w:16+r()*30,h:3.5+r()*4.5,ph:r()*6}); } PUDD[z]=a; return a; }
function rainDrops(z){ if(RAIN[z]) return RAIN[z]; const r=srnd(4500+z*29), a=[]; for(let i=0;i<86;i++){ a.push({x:r()*W,y:r()*(H+40),l:10+r()*22,s:500+r()*430,w:1+r()*0.7,a:0.12+r()*0.22}); } RAIN[z]=a; return a; }

function makeFar(z){
  const o=gctx(), x=o.x, P=ZONES[z].pal, R=srnd(1000+z*77);
  let xx=0;
  while(xx<W){ const tw=18+R()*36, th=70+R()*150, top=HR-th;
    x.fillStyle=P.far; x.fillRect(xx,top,tw,th+40);
    if(R()<0.38){ x.fillStyle=P.far; x.fillRect(xx+tw/2-1,top-16-R()*16,2,22); x.fillStyle=hexA(P.accent,0.8); x.fillRect(xx+tw/2-2,top-20-R()*14,3,3); }
    for(let wy=top+8; wy<HR; wy+=9){ for(let wx=xx+4; wx<xx+tw-4; wx+=7){ if(R()<0.15){ x.fillStyle=R()<0.5?hexA(P.neon,0.5):hexA(P.accent,0.42); x.fillRect(wx,wy,2.4,3); } } }
    xx+=tw+R()*6;
  }
  return o.c;
}
function makeMid(z){
  const o=gctx(), x=o.x, P=ZONES[z].pal, R=srnd(2000+z*131);
  const signs=[['네온','0번','라디오','테이프','호텔'],['고가','24H','RADIO','정비','주유'],['SALE','홀로','광고','HOLO','카페'],['모노','송신','0번','TRAIN','야간']][z];
  x.textAlign='center'; x.textBaseline='middle';
  let xx=-14;
  while(xx<W+14){ const tw=44+R()*54, th=130+R()*170, top=HR-th;
    x.fillStyle=P.mid; x.fillRect(xx,top,tw,th+30);
    x.fillStyle=hexA('#ffffff',0.06); x.fillRect(xx,top,tw,2.5);
    if(R()<0.5){ x.fillStyle=P.mid; x.fillRect(xx+tw*0.3,top-14,10,14); x.fillRect(xx+tw*0.62,top-26,2,26); }
    for(let wy=top+14; wy<HR-6; wy+=12){ for(let wx=xx+6; wx<xx+tw-6; wx+=10){ const r=R(); if(r<0.27){ x.fillStyle=r<0.1?hexA(P.accent,0.8):hexA(P.neon,0.55); x.fillRect(wx,wy,5,7); } else if(r<0.35){ x.fillStyle=hexA('#ffffff',0.12); x.fillRect(wx,wy,5,7); } } }
    if(R()<0.72){ const sgn=signs[Math.floor(R()*signs.length)], sxx=xx+tw-13, sy=top+18+R()*30, sw=12, sh=sgn.length*13+10;
      x.fillStyle='rgba(8,4,24,.86)'; x.fillRect(sxx-2,sy-4,sw+4,sh);
      x.strokeStyle=hexA(P.neon,0.9); x.lineWidth=1.4; x.strokeRect(sxx-2,sy-4,sw+4,sh);
      x.font='900 10px system-ui,sans-serif'; x.fillStyle=P.neon;
      for(let k=0;k<sgn.length;k++) x.fillText(sgn[k],sxx+sw/2,sy+8+k*13);
      x.save(); x.globalCompositeOperation='lighter'; x.globalAlpha=0.5; x.drawImage(glow(P.neon),sxx+sw/2-26,sy+sh/2-32,52,64); x.restore();
    }
    if(R()<0.55){ const bw=tw*0.68, bh=16, bx=xx+tw*0.16, by=top+40+R()*54;
      x.fillStyle='rgba(10,5,28,.9)'; x.fillRect(bx,by,bw,bh); x.strokeStyle=hexA(P.accent,0.85); x.lineWidth=1.2; x.strokeRect(bx,by,bw,bh);
      x.fillStyle=P.accent; x.font='900 9px system-ui,sans-serif'; x.fillText(R()<0.5?'HELIX':'RADIO 0',bx+bw/2,by+bh/2+1);
      x.save(); x.globalCompositeOperation='lighter'; x.globalAlpha=0.35; x.drawImage(glow(P.accent),bx+bw/2-30,by+bh/2-22,60,44); x.restore();
    }
    xx+=tw+R()*10;
  }
  x.textAlign='left'; x.textBaseline='alphabetic';
  return o.c;
}
function makeNear(z){
  const o=gctx(), x=o.x, P=ZONES[z].pal, R=srnd(5000+z*211);
  let xx=-20;
  while(xx<W+20){ const tw=58+R()*84, top=330+R()*86;
    x.fillStyle=P.near; x.fillRect(xx,top,tw,GY-top);
    x.fillStyle=hexA('#ffffff',0.05); x.fillRect(xx,top,tw,3);
    // ledge + fire escape
    x.fillStyle=hexA(P.neon,0.22); x.fillRect(xx+4,top+18,tw-8,2);
    if(R()<0.55){ const lx=xx+10+R()*(tw-30); for(let k=0;k<3;k++){ x.fillStyle=hexA(P.neon,0.2); x.fillRect(lx,top+34+k*30,24,2); } }
    // big windows
    for(let wy=top+34; wy<GY-24; wy+=30){ for(let wx=xx+8; wx<xx+tw-16; wx+=22){ const r=R(); if(r<0.34){ x.fillStyle=r<0.14?hexA(P.neon,0.5):hexA(P.accent,0.3); x.fillRect(wx,wy,14,18); if(r<0.08){ x.fillStyle=hexA('#ffffff',0.28); x.fillRect(wx+2,wy+2,4,14); } } else { x.fillStyle='rgba(6,4,20,.55)'; x.fillRect(wx,wy,14,18); } } }
    xx+=tw+R()*12;
  }
  return o.c;
}
function getFar(z){ if(!STATIC.far[z]) STATIC.far[z]=makeFar(z); return STATIC.far[z]; }
function getMid(z){ if(!STATIC.mid[z]) STATIC.mid[z]=makeMid(z); return STATIC.mid[z]; }
function getNear(z){ if(!STATIC.near[z]) STATIC.near[z]=makeNear(z); return STATIC.near[z]; }
function drawLayer(c,img,off){ let o=off%W; if(o<0) o+=W; c.drawImage(img,-o,0,W,H); c.drawImage(img,W-o,0,W,H); }

function drawCars(c,t,z){
  const P=ZONES[z].pal;
  for(let i=0;i<3;i++){ const dir=i%2?-1:1, sp=16+i*8; let cx=((t*sp*dir+i*217)%(W+150)+(W+150))%(W+150)-75; const cy=128+i*58+Math.sin(t*0.7+i)*6;
    c.save(); c.translate(cx,cy); c.scale(dir,1);
    c.save(); c.globalCompositeOperation='lighter'; const gr=c.createLinearGradient(0,0,-74,0); gr.addColorStop(0,hexA(i%2?P.accent:P.neon,0.85)); gr.addColorStop(1,hexA(P.neon,0)); c.fillStyle=gr; c.fillRect(-74,-1.5,74,3); c.restore();
    c.fillStyle='#0b0920'; rr(c,-10,-4,20,8,4); c.fill(); c.fillStyle=hexA(P.neon,0.95); c.fillRect(5,-2,4,4); c.fillStyle='#fff'; c.fillRect(-8,-2,4,2);
    c.restore(); }
}
function drawHolo(c,t,z,sc){
  if(z<2) return; const P=ZONES[z].pal;
  for(let i=0;i<3;i++){ const x=((i*163+70-sc*0.46)%(W+120)+(W+120))%(W+120)-60, y=236+i*58+Math.sin(t*1.2+i)*8;
    c.save(); c.globalAlpha=0.4; c.globalCompositeOperation='lighter'; c.strokeStyle=i===1?P.accent:P.neon; c.fillStyle=hexA(P.neon,0.22); c.lineWidth=2.2;
    if(i===0){ c.beginPath(); c.ellipse(x,y,30,30*Math.abs(Math.cos(t*1.5)),0,0,TAU); c.stroke(); c.beginPath(); c.ellipse(x,y,19,19*Math.abs(Math.cos(t*1.5)),0,0,TAU); c.stroke(); }
    else if(i===1){ c.beginPath(); for(let k=0;k<3;k++){ const a=t*0.9+k*TAU/3, px=x+Math.cos(a)*25, py=y+Math.sin(a)*25; k?c.lineTo(px,py):c.moveTo(px,py); } c.closePath(); c.stroke(); }
    else { c.fillRect(x-28,y-16,56,32); c.strokeRect(x-28,y-16,56,32); c.fillStyle=hexA('#ffffff',0.85); c.font='900 11px system-ui,sans-serif'; c.textAlign='center'; c.fillText('AD·0',x,y+4); }
    c.restore(); }
}
function drawMonorail(c,t,z,sc){
  if(z!==3) return; const P=ZONES[z].pal, y=206;
  c.fillStyle='rgba(10,18,60,.88)'; c.fillRect(0,y,W,8); c.fillStyle=hexA(P.neon,0.8); c.fillRect(0,y+8,W,2);
  for(let i=0;i<8;i++){ const x=((i*120-sc*0.25)%(W+120)+(W+120))%(W+120)-60; c.fillStyle='rgba(14,24,72,.9)'; c.fillRect(x,y+10,10,HR-y-10); }
  const tx=((t*95)%(W+320))-280;
  c.save(); c.fillStyle='#16204e'; rr(c,tx,y-26,220,32,10); c.fill(); c.strokeStyle=P.neon; c.lineWidth=1.6; c.stroke();
  c.fillStyle=hexA(P.accent,0.9); for(let k=0;k<8;k++) c.fillRect(tx+14+k*25,y-16,16,8);
  c.fillStyle=hexA(P.neon,0.95); c.fillRect(tx+210,y-20,10,4);
  c.restore();
}
function drawLamp(c,x,t,P){
  c.save(); c.fillStyle='#0a0722'; c.fillRect(x-2,GY-104,4,104); c.fillStyle=hexA(P.lamp,0.95); rr(c,x-12,GY-112,24,7,3); c.fill(); drawGlow(c,x,GY-106,36,P.lamp,0.55);
  c.globalCompositeOperation='lighter'; c.globalAlpha=0.10+0.03*Math.sin(t*2+x); c.fillStyle=P.lamp; c.beginPath(); c.moveTo(x-10,GY-104); c.lineTo(x-48,GY+10); c.lineTo(x+48,GY+10); c.lineTo(x+10,GY-104); c.closePath(); c.fill(); c.restore();
}
function drawRoad(c,t,z,sc,P,px){
  c.fillStyle=lgrad(c,0,GY,0,H,[[0,P.road],[0.4,'#07041a'],[1,'#03020c']]); c.fillRect(0,GY,W,H-GY);
  c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=hexA(P.neon,0.85); c.fillRect(0,GY-2,W,2.5); c.restore();
  for(const r of roadRefl(z)){ const x=((r.x-sc*0.38*px)%(W+80)+(W+80))%(W+80)-40; const a=(0.15+0.11*Math.sin(t*2.2+r.ph))*r.a;
    const gr=c.createLinearGradient(0,GY,0,GY+r.h); gr.addColorStop(0,hexA(r.col,Math.min(0.8,a*2.4))); gr.addColorStop(1,hexA(r.col,0)); c.fillStyle=gr; c.fillRect(x,GY+2,r.w,r.h); }
  c.save(); c.strokeStyle=hexA(P.roadLine,0.5); c.lineWidth=1;
  for(let k=0;k<4;k++){ const yy=GY+14+k*k*13+k*18; c.globalAlpha=0.4-k*0.07; c.beginPath(); c.moveTo(0,yy); c.lineTo(W,yy); c.stroke(); }
  c.globalAlpha=0.85; c.fillStyle=hexA(P.roadLine,0.85);
  const dw=34, gp=46, sp=(sc*1.15*px)%(dw+gp); for(let x=-sp; x<W+dw; x+=dw+gp) c.fillRect(x,GY+24,dw,4);
  c.globalAlpha=0.4; c.fillStyle=hexA(P.accent,0.8); const sp2=(sc*0.8*px)%80; for(let x=-sp2; x<W+30; x+=80) c.fillRect(x,GY+66,22,3);
  c.restore();
  for(const p of puddles(z)){ const x=((p.x-sc*0.9*px)%(W+100)+(W+100))%(W+100)-50; c.save(); c.globalAlpha=0.5+0.2*Math.sin(t*3+p.ph); c.fillStyle='rgba(3,2,14,.78)'; c.beginPath(); c.ellipse(x,GY+p.y,p.w,p.h,0,0,TAU); c.fill(); c.strokeStyle=hexA(P.neon,0.55); c.lineWidth=1; c.beginPath(); c.ellipse(x,GY+p.y,p.w*0.8,p.h*0.8,0,0,TAU); c.stroke(); c.restore(); }
}
function drawRain(c,t,k){
  if(k<=0.02) return; const drops=rainDrops(0); const n=Math.min(drops.length,Math.floor(24+70*k));
  c.save(); c.lineCap='round';
  for(let i=0;i<n;i++){ const d=drops[i]; let yy=(d.y+t*d.s*0.55)%(H+40)-20; let xx=(d.x-t*d.s*0.17)%(W+40); if(xx<0) xx+=W+40; xx-=20;
    c.globalAlpha=d.a*(0.5+k*0.5); c.strokeStyle='#cfe8ff'; c.lineWidth=d.w; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-d.l*0.3,yy+d.l); c.stroke(); }
  c.restore();
}
function drawBG(c,t,kind,opt){
  opt=opt||{};
  if(kind==='radio') return drawRadio(c,t,opt);
  if(kind==='dawn') return drawDawn(c,t,opt);
  const z=clamp(kind|0,0,3), P=ZONES[z].pal, sc=opt.scroll||0, px=opt.px==null?1:opt.px;
  c.fillStyle=lgrad(c,0,0,0,HR+40,[[0,P.sky0],[0.55,P.sky1],[1,P.sky2]]); c.fillRect(0,0,W,H);
  for(const s of stars(z)){ c.globalAlpha=0.3+0.55*Math.abs(Math.sin(t*1.3+s.ph)); c.fillStyle='#fff'; c.fillRect(s.x,s.y,s.sz,s.sz); }
  c.globalAlpha=1;
  // giant gradient sun with synth scan slits
  const sx=W*0.5, sy=HR-118, sr=112;
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.55; c.drawImage(glow(P.sun1),sx-sr*2.1,sy-sr*2.1,sr*4.2,sr*4.2); c.restore();
  c.save(); c.beginPath(); c.arc(sx,sy,sr,0,TAU); c.clip();
  c.fillStyle=lgrad(c,0,sy-sr,0,sy+sr,[[0,P.sun0],[0.55,P.sun1],[1,P.neon]]); c.fillRect(sx-sr,sy-sr,sr*2,sr*2);
  for(let i=0;i<9;i++){ const yy=sy-2+i*13.4, hh=1.4+i*1.35; c.fillStyle=hexA(P.sky1,0.94); c.fillRect(sx-sr,yy,sr*2,hh); }
  c.restore();
  // drifting cloud bands
  for(let i=0;i<4;i++){ const cx=((t*(5+i*2)+i*137)%(W+200))-100, cy=112+i*46; c.fillStyle=hexA(P.haze,0.10+0.03*i); c.beginPath(); c.ellipse(cx,cy,88,12,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(cx+32,cy-9,56,9,0,0,TAU); c.fill(); }
  drawLayer(c,getFar(z),sc*0.12*px);
  drawLayer(c,getMid(z),sc*0.28*px);
  drawCars(c,t,z);
  drawHolo(c,t,z,sc);
  drawMonorail(c,t,z,sc);
  drawLayer(c,getNear(z),sc*0.55*px);
  c.fillStyle=lgrad(c,0,HR-30,0,GY,[[0,hexA(P.haze,0)],[0.7,hexA(P.haze,0.16)],[1,hexA(P.neon,0.22)]]); c.fillRect(0,HR-30,W,GY-HR+30);
  drawRoad(c,t,z,sc,P,px);
  const lg=170, off=((sc*1.1*px)%lg+lg)%lg; for(let i=-1;i<4;i++) drawLamp(c,i*lg-off+34,t,P);
  drawRain(c,t,ZONES[z].rain*(opt.rain==null?1:opt.rain));
  if(opt.vig!==false) c.drawImage(vig(),0,0,W,H);
}
/* ----- 프롤로그: 라디오 0번 스튜디오 ----- */
function drawRadio(c,t){
  c.fillStyle=lgrad(c,0,0,0,H,[[0,'#140a38'],[0.5,'#2e1466'],[1,'#140a38']]); c.fillRect(0,0,W,H);
  // window with rainy city
  c.save(); rr(c,206,74,150,196,14); c.clip();
  c.fillStyle=lgrad(c,0,74,0,270,[[0,'#1a0a44'],[0.6,'#6a1a7a'],[1,'#ff5b9a']]); c.fillRect(206,74,150,196);
  const R=srnd(77); for(let i=0;i<10;i++){ const bw=12+R()*18, bh=30+R()*70, bx=206+R()*140; c.fillStyle='rgba(14,6,36,.9)'; c.fillRect(bx,270-bh,bw,bh); for(let k=0;k<4;k++){ if(R()<0.6){ c.fillStyle='rgba(255,216,79,.8)'; c.fillRect(bx+2+R()*(bw-5),270-bh+4+k*9,3,4); } } }
  for(let i=0;i<26;i++){ const x=206+((i*37+t*30)%150), y=78+((i*53+t*160)%190); c.strokeStyle='rgba(200,230,255,.35)'; c.lineWidth=1; c.beginPath(); c.moveTo(x,y); c.lineTo(x-3,y+9); c.stroke(); }
  c.restore(); rr(c,206,74,150,196,14); c.strokeStyle='#ff4fd8'; c.lineWidth=3; c.stroke(); c.strokeStyle='rgba(255,255,255,.25)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(281,76); c.lineTo(281,268); c.moveTo(208,174); c.lineTo(354,174); c.stroke();
  // ON AIR sign
  const bl=0.65+0.35*Math.sin(t*3.4);
  drawGlow(c,90,120,92,'#ff2a5a',0.6*bl);
  c.save(); rr(c,34,98,112,44,9); c.fillStyle='rgba(30,4,16,.92)'; c.fill(); c.strokeStyle=hexA('#ff3b5e',0.9); c.lineWidth=2.6; c.stroke();
  c.font='900 22px system-ui,sans-serif'; c.textAlign='center'; c.fillStyle=hexA('#ff7a90',0.55+0.45*bl); c.fillText('ON AIR',90,129); c.restore();
  // tape reels console
  const ry=238, rx1=88, rx2=176;
  c.fillStyle='rgba(12,6,34,.95)'; rr(c,40,178,186,118,12); c.fill(); c.strokeStyle=hexA('#7ef9ff',0.6); c.lineWidth=2; c.stroke();
  [rx1,rx2].forEach((rx,idx)=>{ c.save(); c.translate(rx,ry); c.fillStyle='#1c1246'; c.beginPath(); c.arc(0,0,40,0,TAU); c.fill(); c.strokeStyle='#7ef9ff'; c.lineWidth=2; c.stroke();
    c.rotate(t*(idx?1.4:1.1)); c.fillStyle='#7ef9ff'; for(let k=0;k<3;k++){ c.save(); c.rotate(k*TAU/3); rr(c,-5,-30,10,32,4); c.fill(); c.fillStyle='#0c0622'; c.beginPath(); c.arc(0,0,7,0,TAU); c.fill(); c.fillStyle='#7ef9ff'; c.restore(); }
    c.restore(); });
  c.fillStyle='#241448'; rr(c,98,ry+30,70,10,3); c.fill(); c.fillStyle=hexA('#ff5bd0',0.85); c.fillRect(126,ry+32,12,6);
  c.font='800 10px system-ui,sans-serif'; c.textAlign='left'; c.fillStyle='#7ef9ff'; c.fillText('RADIO ZERO · 104.0',48,190);
  // mic
  c.save(); c.strokeStyle='#0a0622'; c.lineWidth=5; c.beginPath(); c.moveTo(292,560); c.lineTo(292,470); c.stroke();
  c.fillStyle='#2a1a5c'; rr(c,278,428,28,48,12); c.fill(); c.strokeStyle='#a9b8ff'; c.lineWidth=2; c.stroke(); for(let k=0;k<4;k++){ c.strokeStyle='rgba(180,200,255,.5)'; c.beginPath(); c.moveTo(281,438+k*9); c.lineTo(303,438+k*9); c.stroke(); } c.restore();
  // mixing desk
  c.fillStyle='#0e0728'; c.fillRect(0,560,W,240); c.fillStyle='#1a1040'; c.fillRect(0,560,W,6);
  const cols=['#ff4fd8','#7ef9ff','#ffd84f','#9a6bff'];
  for(let i=0;i<4;i++){ const kx=36+i*30; c.fillStyle='#261650'; c.beginPath(); c.arc(kx,600,9,0,TAU); c.fill(); c.strokeStyle=cols[i]; c.lineWidth=2; c.stroke(); c.beginPath(); c.moveTo(kx,600); c.lineTo(kx+Math.cos(t*1.5+i)*6,600+Math.sin(t*1.5+i)*6); c.lineWidth=2; c.stroke(); }
  for(let i=0;i<7;i++){ const sx=170+i*28, sv=636+Math.sin(t*1.7+i)*14; c.fillStyle='#261650'; c.fillRect(sx,590,4,86); c.fillStyle=cols[i%4]; rr(c,sx-7,sv,18,9,3); c.fill(); }
  // sound bars
  for(let i=0;i<26;i++){ const hh=8+Math.abs(Math.sin(t*4+i*0.8))*34, bx=22+i*13.5; c.fillStyle=hexA(cols[Math.floor(i/7)%4],0.8); rr(c,bx,772-hh,7,hh,2); c.fill(); }
  c.drawImage(vig(),0,0,W,H);
}
/* ----- 엔딩: 새벽 5시의 방송 ----- */
const DAWN={};
function drawDawn(c,t,opt){
  const P=ZONES[3].pal;
  c.fillStyle=lgrad(c,0,0,0,HR+40,[[0,'#0a1450'],[0.42,'#4a2f9a'],[0.76,'#ff7a6a'],[1,'#ffe2a0']]); c.fillRect(0,0,W,H);
  for(const s of stars(3)){ if(s.y<170){ c.globalAlpha=0.3+0.4*Math.abs(Math.sin(t*1.2+s.ph)); c.fillStyle='#fff'; c.fillRect(s.x,s.y,s.sz,s.sz); } } c.globalAlpha=1;
  // rising sun
  const sx=W*0.5, sy=HR+26;
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.65; c.drawImage(glow('#ffd27a'),sx-250,sy-250,500,500); c.restore();
  c.save(); c.beginPath(); c.arc(sx,sy,128,Math.PI,0); c.closePath(); c.clip(); c.fillStyle=lgrad(c,0,sy-128,0,sy,[[0,'#fff6c8'],[0.6,'#ffb84a'],[1,'#ff6a5a']]); c.fillRect(sx-130,sy-130,260,132); c.restore();
  drawLayer(c,getFar(3),t*14); drawLayer(c,getMid(3),t*26);
  // broadcast tower + signal rings
  const tx=306, ty=HR-8;
  c.fillStyle='#0a1030'; c.beginPath(); c.moveTo(tx-13,ty); c.lineTo(tx-2,ty-128); c.lineTo(tx+2,ty-128); c.lineTo(tx+13,ty); c.closePath(); c.fill();
  c.strokeStyle=hexA('#ffd84f',0.8); c.lineWidth=1.2; for(let k=0;k<4;k++){ const yy=ty-20-k*26, ww=10-k*2; c.beginPath(); c.moveTo(tx-ww,yy); c.lineTo(tx+ww,yy-14); c.moveTo(tx+ww,yy); c.lineTo(tx-ww,yy-14); c.stroke(); }
  c.fillStyle='#ff5b6a'; c.beginPath(); c.arc(tx,ty-132,4,0,TAU); c.fill(); drawGlow(c,tx,ty-132,26,'#ff5b6a',0.8);
  c.save(); c.globalCompositeOperation='lighter';
  for(let k=0;k<4;k++){ const rr2=((t*26+k*30)%120); c.globalAlpha=(1-rr2/120)*0.6; c.strokeStyle='#ffd84f'; c.lineWidth=2; c.beginPath(); c.arc(tx,ty-132,rr2+6,0,TAU); c.stroke(); }
  c.restore();
  drawLayer(c,getNear(3),t*44);
  c.fillStyle=lgrad(c,0,HR-30,0,GY,[[0,'rgba(255,180,120,0)'],[1,'rgba(255,190,110,.28)']]); c.fillRect(0,HR-30,W,GY-HR+30);
  drawRoad(c,t,3,t*60,P,1);
  drawRain(c,t,0.25);
  c.drawImage(vig(),0,0,W,H);
}

/* ---------- GameSprites : 레이(러너)·장애물·코인·와이어 앵커·보스 ---------- */
function limb(c,x0,y0,x1,y1,w,col){
  c.lineCap='round';
  c.strokeStyle='#080418'; c.lineWidth=w+3.4; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
  c.strokeStyle=col; c.lineWidth=w; c.beginPath(); c.moveTo(x0,y0); c.lineTo(x1,y1); c.stroke();
}
const RC={jacket:'#ff3d7f', jacketD:'#b01a5a', trim:'#3df2ff', pants:'#161d44', pantsD:'#0b1030', skin:'#ffd6bd', hair:'#0d2f40', cap:'#1a2f80', capD:'#0f1c58', shoe:'#f2f4ff', scarf:'#3df2ff', gold:'#ffd84f'};
function drawRunner(c,p,t){
  const slide=p.slide>0, wire=p.wireT>0, wall=p.wallT>0, onG=p.onG, ph=p.runT||0;
  c.save(); c.translate(p.x,p.y);
  if(p.y<GY+10){ c.save(); const d=clamp(1-(GY-p.y)/240,0.12,1); c.globalAlpha=0.42*d; c.fillStyle='#000'; c.beginPath(); c.ellipse(0,(GY-p.y)+2,slide?24:17,4.5,0,0,TAU); c.fill(); c.restore(); }
  if(p.inv>0 && Math.floor(t*22)%2===0) c.globalAlpha=0.5;
  const scarf=(bx,by,dir,len)=>{ c.save(); c.beginPath(); c.moveTo(bx,by-4); c.quadraticCurveTo(bx+dir*len*0.5,by-11+Math.sin(ph*1.4)*6,bx+dir*len,by-2+Math.sin(ph*1.4+1.2)*7); c.quadraticCurveTo(bx+dir*len*0.55,by+1+Math.sin(ph*1.4+0.4)*4,bx,by+5); c.closePath(); c.fillStyle=RC.scarf; c.fill(); ol(c,2.2); c.stroke(); c.restore(); };
  const headRun=(hx,hy)=>{ c.fillStyle=RC.skin; c.beginPath(); c.arc(hx,hy,10,0,TAU); c.fill(); ol(c,2.6); c.stroke();
    c.fillStyle=RC.hair; c.beginPath(); c.arc(hx-4,hy-4,9,Math.PI*0.5,Math.PI*1.95); c.fill();
    c.fillStyle=RC.cap; c.beginPath(); c.arc(hx,hy-2,10.5,Math.PI,TAU); c.fill(); ol(c,2.4); c.stroke();
    c.fillStyle=RC.cap; rr(c,hx+6,hy-5,14,4.6,2); c.fill(); ol(c,2); c.stroke();
    c.fillStyle=RC.trim; c.fillRect(hx-8,hy-10,14,2.4);
    drawGlow(c,hx+2,hy+4,12,'#3df2ff',0.85); c.fillStyle='#bff9ff'; rr(c,hx-2,hy+2,10,3.6,1.6); c.fill(); c.fillStyle='rgba(255,255,255,.65)'; c.fillRect(hx+5,hy+2.5,2.5,2.4);
    c.fillStyle=RC.gold; c.beginPath(); c.arc(hx-9,hy+1,3.8,0,TAU); c.fill(); ol(c,1.8); c.stroke(); };
  if(slide){
    c.save(); c.globalCompositeOperation='lighter'; c.fillStyle=hexA('#3df2ff',0.5); c.beginPath(); c.moveTo(-12,-4); c.lineTo(-42-Math.sin(t*30)*8,-1); c.lineTo(-12,-14); c.closePath(); c.fill(); c.restore();
    limb(c,-4,-14,-20,-4,8,RC.pants); c.fillStyle=RC.shoe; rr(c,-28,-8,12,8,4); c.fill(); ol(c,2); c.stroke();
    limb(c,2,-16,22,-8,8,RC.pants); c.fillStyle=RC.shoe; rr(c,22,-12,14,9,4); c.fill(); ol(c,2); c.stroke(); c.fillStyle=RC.trim; c.fillRect(24,-4,11,2.5);
    c.save(); c.translate(-2,-18); c.rotate(-0.32);
    c.fillStyle=RC.jacket; rr(c,-11,-22,22,24,8); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle=RC.jacketD; rr(c,-11,-8,22,10,6); c.fill(); c.fillStyle=RC.trim; c.fillRect(-11,-14,22,2.5);
    limb(c,-2,-16,-14,-4,6,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(-15,-3,3.6,0,TAU); c.fill(); ol(c,2); c.stroke();
    headRun(2,-32); c.restore();
    scarf(-14,-30,-1,26);
    c.restore(); return;
  }
  if(wire){
    c.save(); c.translate(2,-2); c.rotate(-0.2);
    limb(c,-2,-6,-14,10,8,RC.pants); c.fillStyle=RC.shoe; rr(c,-22,6,13,8,4); c.fill(); ol(c,2); c.stroke();
    limb(c,2,-6,4,14,8,RC.pants); c.fillStyle=RC.shoe; rr(c,-2,12,14,8,4); c.fill(); ol(c,2); c.stroke(); c.fillStyle=RC.trim; c.fillRect(0,17,11,2.4);
    c.fillStyle=RC.jacket; rr(c,-11,-36,22,32,8); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle=RC.jacketD; rr(c,-11,-18,22,12,6); c.fill(); c.fillStyle=RC.trim; c.fillRect(-11,-28,22,2.6);
    c.fillStyle='#fff'; c.beginPath(); c.arc(4,-24,4.2,0,TAU); c.fill(); c.fillStyle=RC.jacketD; c.font='900 6px system-ui,sans-serif'; c.textAlign='center'; c.fillText('0',4,-22); c.textAlign='left';
    limb(c,6,-32,20,-54,6.4,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(21,-56,4,0,TAU); c.fill(); ol(c,2); c.stroke();
    limb(c,-8,-30,-18,-16,6,RC.jacket);
    headRun(2,-48);
    c.restore(); scarf(-10,-40,-1,30); c.restore(); return;
  }
  if(wall){
    c.save(); c.rotate(-0.14);
    const w2=ph*1.5;
    for(let i=0;i<2;i++){ const a=w2+i*Math.PI, fx=Math.sin(a)*8-4, fy=-Math.max(0,Math.cos(a))*16; limb(c,-2,-22,fx,fy,7.4,RC.pants); c.fillStyle=RC.shoe; rr(c,fx-5,fy-5,12,8,3.5); c.fill(); ol(c,2); c.stroke(); }
    c.fillStyle=RC.jacket; rr(c,-10,-42,20,26,8); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle=RC.trim; c.fillRect(-10,-32,20,2.6);
    limb(c,6,-38,16,-52,6,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(17,-53,3.8,0,TAU); c.fill(); ol(c,2); c.stroke();
    limb(c,-6,-36,-16,-26,6,RC.jacket);
    headRun(0,-52); c.restore(); scarf(-8,-42,-1,24); c.restore(); return;
  }
  if(!onG){
    const rising=p.vy<0;
    if(rising){
      limb(c,0,-24,12,-22,8,RC.pants); limb(c,12,-22,8,-8,7.4,RC.pants); c.fillStyle=RC.shoe; rr(c,2,-10,13,8,4); c.fill(); ol(c,2); c.stroke();
      limb(c,-2,-24,-14,-12,8,RC.pants); limb(c,-14,-12,-20,-2,7.4,RC.pants); c.fillStyle=RC.shoe; rr(c,-27,-4,13,8,4); c.fill(); ol(c,2); c.stroke();
    } else {
      limb(c,0,-24,14,-16,8,RC.pants); limb(c,14,-16,18,-2,7.4,RC.pants); c.fillStyle=RC.shoe; rr(c,13,-2,14,8,4); c.fill(); ol(c,2); c.stroke();
      limb(c,-2,-24,-16,-14,8,RC.pants); limb(c,-16,-14,-22,-4,7.4,RC.pants); c.fillStyle=RC.shoe; rr(c,-29,-5,13,8,4); c.fill(); ol(c,2); c.stroke();
    }
    c.fillStyle=RC.jacket; rr(c,-10,-48,21,27,8); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle=RC.jacketD; rr(c,-10,-32,21,11,5); c.fill(); c.fillStyle=RC.trim; c.fillRect(-10,-38,21,2.6);
    c.fillStyle='#fff'; c.beginPath(); c.arc(2,-40,4.2,0,TAU); c.fill(); c.fillStyle=RC.jacketD; c.font='900 6px system-ui,sans-serif'; c.textAlign='center'; c.fillText('0',2,-38); c.textAlign='left';
    limb(c,-6,-44,-18,-54,6,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(-19,-56,3.8,0,TAU); c.fill(); ol(c,2); c.stroke();
    limb(c,8,-44,20,-50,6,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(21,-51,3.8,0,TAU); c.fill(); ol(c,2); c.stroke();
    headRun(2,-60); scarf(-9,-48,-1,26); c.restore(); return;
  }
  // RUN cycle
  c.translate(0,-Math.abs(Math.sin(ph))*2.4);
  const aA=ph+Math.PI;
  limb(c,-2,-42,-10+Math.cos(aA)*8,-34+Math.sin(aA)*3,6.2,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(-10+Math.cos(aA)*9,-33+Math.sin(aA)*3,3.4,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  for(let i=0;i<2;i++){ const a=ph+i*Math.PI, fx=Math.cos(a)*13+2, fy=-2-Math.max(0,Math.sin(a))*11, kx=(2+fx)/2+5, ky=(-24+fy)/2-2;
    limb(c,0,-25,kx,ky,7.6,i?RC.pants:RC.pantsD); limb(c,kx,ky,fx,fy,7,i?RC.pants:RC.pantsD);
    c.fillStyle=RC.shoe; rr(c,fx-5,fy-5,13,8,4); c.fill(); ol(c,2); c.stroke();
    if(i){ c.fillStyle=RC.trim; c.fillRect(fx-3,fy+1,10,2.2); drawGlow(c,fx+2,fy+1,10,'#3df2ff',0.5); } }
  c.fillStyle=RC.jacket; rr(c,-9,-48,20,26,8); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle=RC.jacketD; rr(c,-9,-34,20,11,5); c.fill(); c.fillStyle=RC.trim; c.fillRect(-9,-38,20,2.6);
  c.fillStyle='#fff'; c.beginPath(); c.arc(4,-40,4.2,0,TAU); c.fill(); c.fillStyle=RC.jacketD; c.font='900 6px system-ui,sans-serif'; c.textAlign='center'; c.fillText('0',4,-38); c.textAlign='left';
  const aB=ph;
  limb(c,3,-42,10+Math.cos(aB)*9,-32+Math.sin(aB)*4,6.2,RC.jacket); c.fillStyle=RC.skin; c.beginPath(); c.arc(11+Math.cos(aB)*10,-31+Math.sin(aB)*4,3.4,0,TAU); c.fill(); ol(c,1.8); c.stroke();
  scarf(-8,-44,-1,30);
  headRun(2,-60);
  c.restore();
}
/* ----- 장애물 ----- */
function drawPit(c,o,t,P){
  const x=o.x, w=o.w;
  c.save();
  c.fillStyle=lgrad(c,0,GY,0,H,[[0,'#05030f'],[0.5,'#12063a'],[1,'#3a0f6a']]); c.fillRect(x,GY-2,w,H-GY+2);
  // broken edge teeth
  c.fillStyle='#0b0622'; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(x+i*w/5,GY-2); c.lineTo(x+i*w/5+w/10,GY+10+((i*7)%8)); c.lineTo(x+(i+1)*w/5,GY-2); c.closePath(); c.fill(); }
  c.fillStyle=hexA(P.roadLine,0.9); c.fillRect(x-6,GY-4,6,4); c.fillRect(x+w,GY-4,6,4);
  // warning stripes at edges
  c.fillStyle='#ffd84f'; for(let k=0;k<2;k++){ c.fillRect(x-14+k*0+ (k?w+8:0),GY-8,8,3); }
  // energy lines rising
  c.save(); c.globalCompositeOperation='lighter'; for(let i=0;i<4;i++){ const yy=GY+30+((t*40+i*40)%120); c.globalAlpha=0.35*(1-(yy-GY)/160); c.strokeStyle=P.neon; c.lineWidth=1.6; c.beginPath(); c.moveTo(x+4+i*w/5-2,yy); c.lineTo(x+4+i*w/5+2,yy+16); c.stroke(); } c.restore();
  c.restore();
}
function drawObstacle(c,o,t){
  const z=clamp(o.zone|0,0,3), P=ZONES[z].pal;
  if(o.t==='barrier'){ const h=o.h, w=o.w, x=o.x, y=GY-h;
    c.save();
    c.fillStyle='#0c0824'; c.fillRect(x+3,y+h-6,4,6); c.fillRect(x+w-7,y+h-6,4,6);
    c.save(); rr(c,x,y,w,h-8,4); c.clip(); c.fillStyle='#ffd84f'; c.fillRect(x,y,w,h); c.fillStyle='#16102e';
    for(let k=-h;k<w+h;k+=14){ c.beginPath(); c.moveTo(x+k,y+h-8); c.lineTo(x+k+7,y+h-8); c.lineTo(x+k+7+h,y); c.lineTo(x+k+h,y); c.closePath(); c.fill(); }
    c.restore(); c.strokeStyle='#ff5bd0'; c.lineWidth=2.4; rr(c,x,y,w,h-8,4); c.stroke();
    const bl=Math.floor(t*5+o.ph)%2; drawGlow(c,x+w/2,y,26,bl?'#ffd84f':'#ff5b6a',0.85); c.fillStyle=bl?'#ffd84f':'#ff5b6a'; c.beginPath(); c.arc(x+w/2,y,5.5,0,TAU); c.fill(); ol(c,2);
    c.restore(); return;
  }
  if(o.t==='gate'){ const x=o.x, w=o.w, top=GY-120, bot=GY-44;
    c.save();
    c.fillStyle='#120a30'; c.fillRect(x-2,bot-4,7,GY-bot+4); c.fillRect(x+w-5,bot-4,7,GY-bot+4); c.strokeStyle=hexA('#ff4fd8',0.7); c.lineWidth=1.4; c.strokeRect(x-2,bot-4,7,GY-bot+4); c.strokeRect(x+w-5,bot-4,7,GY-bot+4);
    c.fillStyle='rgba(20,8,48,.96)'; rr(c,x-4,top,w+8,bot-top,6); c.fill(); c.strokeStyle='#ff4fd8'; c.lineWidth=2.4; c.stroke();
    const fl=0.6+0.4*Math.sin(t*9+o.ph);
    c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5*fl; c.drawImage(glow('#ff4fd8'),x+w/2-46,(top+bot)/2-34,92,68); c.restore();
    c.font='900 12px system-ui,sans-serif'; c.textAlign='center'; c.fillStyle=hexA('#ffd6f0',0.55+0.45*fl); c.fillText(o.txt||'소거 중',x+w/2,(top+bot)/2+4);
    c.fillStyle=hexA('#3df2ff',0.85); for(let k=0;k<3;k++){ const ax=x+w/2-14+k*14; c.beginPath(); c.moveTo(ax-5,bot+5); c.lineTo(ax,bot+11+Math.sin(t*10+k)*1.5); c.lineTo(ax+5,bot+5); c.closePath(); c.fill(); }
    c.textAlign='left'; c.restore(); return;
  }
  if(o.t==='wall'){ const x=o.x, w=o.w, top=GY-o.h;
    c.save(); c.fillStyle='rgba(10,8,34,.96)'; rr(c,x,top,w,o.h,4); c.fill();
    c.save(); rr(c,x,top,w,o.h,4); c.clip(); c.strokeStyle=hexA(P.neon,0.5); c.lineWidth=1.2;
    for(let yy=top+8; yy<GY; yy+=14){ c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
    c.fillStyle=hexA('#3df2ff',0.9);
    for(let yy=top+16; yy<GY-10; yy+=26){ c.globalAlpha=0.35+0.5*(0.5+0.5*Math.sin(t*6+yy*0.05)); c.beginPath(); c.moveTo(x+w/2,yy); c.lineTo(x+w/2-7,yy+9); c.lineTo(x+w/2+7,yy+9); c.closePath(); c.fill(); }
    c.restore(); c.strokeStyle='#3df2ff'; c.lineWidth=2.4; rr(c,x,top,w,o.h,4); c.stroke();
    if(o.used){ drawGlow(c,x+w/2,top+o.h*0.4,40,'#3df2ff',0.35); }
    c.restore(); return;
  }
  if(o.t==='laser'){ const x=o.x, w=o.w, yy=o.low? GY-14: GY-64;
    c.save(); c.fillStyle='#1a1038'; rr(c,x-7,yy-11,13,22,3); c.fill(); rr(c,x+w-6,yy-11,13,22,3); c.fill(); c.strokeStyle='#ff5b6a'; c.lineWidth=1.6; c.stroke();
    const on=o.on!==false, fl=0.7+0.3*Math.sin(t*24+o.ph);
    c.save(); c.globalCompositeOperation='lighter';
    if(on){ c.globalAlpha=0.85*fl; c.strokeStyle='#ff3b5e'; c.lineWidth=7; c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); c.globalAlpha=fl; c.strokeStyle='#ffd0d8'; c.lineWidth=2.2; c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); }
    else { c.globalAlpha=0.3; c.strokeStyle='#ff3b5e'; c.lineWidth=1.5; c.setLineDash([4,6]); c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke(); c.setLineDash([]); }
    c.restore(); c.restore(); return;
  }
  if(o.t==='thug'){ const x=o.x+o.w/2; c.save(); c.translate(x,GY);
    c.fillStyle='rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(0,2,16,4,0,0,TAU); c.fill();
    c.fillStyle='#10163a'; rr(c,-10,-18,8,18,2); c.fill(); ol(c,2.2); c.stroke(); rr(c,2,-18,8,18,2); c.fill(); ol(c,2.2); c.stroke();
    c.fillStyle='#2a3a80'; rr(c,-12,-42,24,26,6); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#ffd84f'; c.fillRect(-12,-34,24,3);
    c.fillStyle='#1c2a66'; c.beginPath(); c.arc(0,-50,9,0,TAU); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#ff5b6a'; c.fillRect(-6,-53,12,3.5);
    c.save(); c.translate(10,-34); c.rotate(-0.5+Math.sin(t*10+o.ph)*0.3); c.fillStyle='#dfe6ff'; rr(c,0,-3,20,5,2); c.fill(); ol(c,1.8); c.stroke(); c.strokeStyle='#ff5b6a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(20,-0.5); c.lineTo(29,-0.5); c.stroke(); c.restore();
    c.restore(); return;
  }
  if(o.t==='drone'){ const cx=o.x+o.w/2, cy=o.y+Math.sin(t*5+o.ph)*3+o.h/2;
    drawGlow(c,cx,cy,32,'#ff5b6a',0.5);
    c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.14+0.05*Math.sin(t*7+o.ph); c.fillStyle='#ff5b6a'; c.beginPath(); c.moveTo(cx-4,cy+8); c.lineTo(cx-24,GY+4); c.lineTo(cx+24,GY+4); c.lineTo(cx+4,cy+8); c.closePath(); c.fill(); c.restore();
    c.fillStyle='#2a1a5c'; c.fillRect(cx-22,cy-10,8,3); c.fillRect(cx+14,cy-10,8,3);
    c.save(); c.globalAlpha=0.6; c.strokeStyle='#cfe8ff'; c.lineWidth=2; c.beginPath(); c.ellipse(cx-19,cy-12,10,2.5,0,0,TAU); c.stroke(); c.beginPath(); c.ellipse(cx+19,cy-12,10,2.5,0,0,TAU); c.stroke(); c.restore();
    c.fillStyle='#1a2a5c'; rr(c,cx-14,cy-10,28,20,7); c.fill(); ol(c,2.4); c.stroke();
    c.fillStyle='#ff3b5e'; c.beginPath(); c.arc(cx+2,cy,6,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(cx+4,cy-1,2,0,TAU); c.fill();
    c.fillStyle=hexA('#3df2ff',0.8); c.fillRect(cx-10,cy+6,20,2);
    return;
  }
}
function drawCoin(c,x,y,t){
  const yy=y+Math.sin(t*6+x*0.05)*2.5; drawGlow(c,x,yy,20,'#ffd84f',0.55);
  c.save(); c.translate(x,yy); const k=0.72+0.28*Math.abs(Math.cos(t*4+x*0.03)); c.scale(k,1);
  c.fillStyle='#ffd84f'; c.beginPath(); c.moveTo(0,-9); c.lineTo(8,0); c.lineTo(0,9); c.lineTo(-8,0); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.fillStyle='#fff6c8'; c.beginPath(); c.moveTo(0,-5); c.lineTo(4,0); c.lineTo(0,5); c.lineTo(-4,0); c.closePath(); c.fill();
  c.restore();
}
function drawTape(c,x,y,t){
  const yy=y+Math.sin(t*4+x*0.05)*3; drawGlow(c,x,yy,26,'#ff5bd0',0.6);
  c.save(); c.translate(x,yy); c.rotate(Math.sin(t*2+x*0.02)*0.15);
  c.fillStyle='#2a1058'; rr(c,-15,-10,30,20,4); c.fill(); ol(c,2.2); c.stroke();
  c.fillStyle='#ff5bd0'; rr(c,-12,-7,24,8,2); c.fill();
  [-7,7].forEach(rx=>{ c.fillStyle='#0c0622'; c.beginPath(); c.arc(rx,4,4.2,0,TAU); c.fill(); c.strokeStyle='#7ef9ff'; c.lineWidth=1.4; c.stroke(); c.fillStyle='#7ef9ff'; c.beginPath(); c.arc(rx,4,1.4,0,TAU); c.fill(); });
  c.restore();
}
function drawWirePoint(c,x,y,t,weak){
  const col=weak?'#ff5b8a':'#3df2ff'; drawGlow(c,x,y,weak?40:32,col,0.65);
  c.save(); c.translate(x,y); c.rotate(t*1.2); c.strokeStyle=hexA(col,0.55); c.lineWidth=2; c.setLineDash([5,5]); c.beginPath(); c.arc(0,0,16,0,TAU); c.stroke(); c.setLineDash([]); c.restore();
  c.strokeStyle=col; c.lineWidth=2.6; c.beginPath(); c.arc(x,y,9+Math.sin(t*8)*1.5,0,TAU); c.stroke();
  c.fillStyle=hexA(col,0.9); c.beginPath(); c.arc(x,y,3.5,0,TAU); c.fill();
  c.fillStyle=col; c.beginPath(); c.moveTo(x-6,y+15); c.lineTo(x,y+23+Math.sin(t*8)*2); c.lineTo(x+6,y+15); c.closePath(); c.fill();
  if(weak){ c.font='900 9px system-ui,sans-serif'; c.textAlign='center'; c.fillStyle='#ffd6e2'; c.fillText('약점',x,y-22); c.textAlign='left'; }
}
function drawShot(c,s,t){
  if(s.t==='disc'){ const x=s.x, y=GY-14;
    drawGlow(c,x,y,s.r*2.4,s.col,0.55);
    c.save(); c.translate(x,y); c.rotate(-t*14);
    c.fillStyle='#c8d2ff'; c.beginPath(); for(let k=0;k<10;k++){ const a=k*TAU/10, r2=k%2?s.r*0.78:s.r; c.lineTo(Math.cos(a)*r2,Math.sin(a)*r2); } c.closePath(); c.fill(); ol(c,2.2); c.stroke();
    c.fillStyle=s.col; c.beginPath(); c.arc(0,0,s.r*0.45,0,TAU); c.fill(); c.restore(); return;
  }
  drawGlow(c,s.x,s.y,s.r*3.4,s.col,0.75);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.6; c.strokeStyle=s.col; c.lineWidth=s.r*0.9; c.lineCap='round'; c.beginPath(); c.moveTo(s.x-s.r,s.y); c.lineTo(s.x-s.r*3.2,s.y); c.stroke(); c.restore();
  c.fillStyle=s.col; c.beginPath(); c.arc(s.x,s.y,s.r,0,TAU); c.fill(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=1.6; c.stroke();
  c.fillStyle='#fff'; c.beginPath(); c.arc(s.x-1.5,s.y-1.5,s.r*0.36,0,TAU); c.fill();
}
/* ----- 보스 4인 ----- */
function drawKyle(c,b,t){
  c.save(); c.translate(b.x,GY);
  c.save(); c.globalCompositeOperation='lighter'; for(let i=0;i<3;i++){ const k=(t*2+i/3)%1; c.globalAlpha=(1-k)*0.5; c.fillStyle='#ff8a3c'; c.beginPath(); c.ellipse(0,6+k*10,44*(0.5+k*0.6),6*(0.5+k*0.6),0,0,TAU); c.fill(); } c.restore();
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.85; c.fillStyle='#ffb84f'; c.beginPath(); c.moveTo(-52,-30); c.lineTo(-80-Math.sin(t*30)*8,-24); c.lineTo(-52,-18); c.closePath(); c.fill(); c.restore();
  c.fillStyle='#2a1030'; c.beginPath(); c.moveTo(-56,-26); c.lineTo(-30,-42); c.lineTo(20,-40); c.lineTo(52,-30); c.lineTo(56,-20); c.lineTo(10,-16); c.lineTo(-46,-16); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.fillStyle='#ff8a3c'; c.beginPath(); c.moveTo(-30,-42); c.lineTo(20,-40); c.lineTo(24,-34); c.lineTo(-26,-36); c.closePath(); c.fill();
  [-38,30].forEach(rx=>{ c.fillStyle='#140a20'; c.beginPath(); c.ellipse(rx,-12,16,7,0,0,TAU); c.fill(); c.strokeStyle='#ff8a3c'; c.lineWidth=2.4; c.stroke(); });
  drawGlow(c,66,-34,24,'#ffd84f',0.75);
  c.strokeStyle='#dfe6ff'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(46,-30); c.lineTo(74,-36); c.stroke();
  c.strokeStyle='#ffd84f'; c.lineWidth=2.4; c.beginPath(); c.moveTo(74,-36); c.lineTo(90,-40); c.stroke();
  c.fillStyle='#ff7a3c'; rr(c,-14,-70,26,32,9); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#1a1028'; rr(c,-16,-58,10,22,4); c.fill();
  c.fillStyle='#ff7a3c'; c.beginPath(); c.arc(8,-82,15,0,TAU); c.fill(); ol(c,2.8); c.stroke();
  c.fillStyle='#ffd84f'; c.beginPath(); c.moveTo(4,-86); c.lineTo(22,-84); c.lineTo(20,-78); c.lineTo(4,-80); c.closePath(); c.fill();
  c.fillStyle='#0a0618'; rr(c,-2,-98,10,8,3); c.fill();
  c.strokeStyle='#ff7a3c'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(10,-62); c.lineTo(34,-46); c.stroke();
  c.restore();
}
function drawRex(c,b,t){
  c.save(); c.translate(b.x,GY);
  c.save(); c.globalCompositeOperation='lighter'; for(let i=0;i<2;i++){ c.globalAlpha=0.35+0.2*Math.sin(t*4+i); c.fillStyle='#48f0a8'; c.beginPath(); c.ellipse(-42+i*84,6,30,7,0,0,TAU); c.fill(); } c.restore();
  c.fillStyle='#12302c'; rr(c,-70,-86,140,78,12); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#1d4a42'; rr(c,-62,-78,60,40,8); c.fill(); c.strokeStyle='#48f0a8'; c.lineWidth=1.6; c.stroke();
  c.fillStyle='#0d221f'; rr(c,-66,-40,132,16,5); c.fill();
  c.save(); rr(c,44,-72,34,64,6); c.clip(); c.fillStyle='#ffd84f'; c.fillRect(44,-72,34,64); c.fillStyle='#101a18'; for(let k=-70;k<40;k+=14){ c.beginPath(); c.moveTo(44+k,-72); c.lineTo(50+k,-72); c.lineTo(62+k,-8); c.lineTo(56+k,-8); c.closePath(); c.fill(); } c.restore();
  c.strokeStyle='#0a0618'; c.lineWidth=3; rr(c,44,-72,34,64,6); c.stroke();
  c.fillStyle='#22323a'; rr(c,-10,-74,46,12,4); c.fill(); c.strokeStyle='#48f0a8'; c.lineWidth=1.6; c.stroke();
  drawGlow(c,38,-68,16,'#a8ff6a',0.7);
  c.fillStyle='#0a1e1c'; rr(c,-56,-72,28,22,5); c.fill();
  c.fillStyle='#48f0a8'; c.beginPath(); c.arc(-42,-62,8,0,TAU); c.fill(); c.fillStyle='#0a1e1c'; c.fillRect(-48,-65,12,4);
  [-40,38].forEach(rx=>{ c.fillStyle='#0a0618'; c.beginPath(); c.arc(rx,-8,17,0,TAU); c.fill(); c.strokeStyle='#48f0a8'; c.lineWidth=3; c.stroke(); c.fillStyle='#2a4a44'; c.beginPath(); c.arc(rx,-8,6,0,TAU); c.fill(); });
  c.fillStyle='#a8ff6a'; rr(c,-30,-92,26,7,3); c.fill(); drawGlow(c,-17,-88,18,'#a8ff6a',0.6);
  c.restore();
}
function drawSera(c,b,t){
  const x=b.x, y=GY-40;
  for(let g=0;g<2;g++){ c.save(); c.globalAlpha=(g?0.26:1); c.translate(x+(g?(Math.sin(t*3)*16):0), y+(g?4:0)+Math.sin(t*2.4)*5);
    if(g){ c.fillStyle='#ffd24a'; c.fillRect(-30,-70+Math.sin(t*9)*10,60,2); }
    c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=(g?0.12:0.42);
    for(let k=0;k<4;k++){ c.save(); c.translate(-20,-10); c.rotate(-0.5+k*0.34+Math.sin(t*1.5+k)*0.15); const gr=c.createLinearGradient(0,0,-66,0); gr.addColorStop(0,'#ffd24a'); gr.addColorStop(1,'rgba(255,210,74,0)'); c.fillStyle=gr; c.beginPath(); c.moveTo(0,-5); c.lineTo(-68,-13); c.lineTo(-68,13); c.lineTo(0,5); c.closePath(); c.fill(); c.restore(); }
    c.restore();
    c.fillStyle='#f4e9c8'; rr(c,-14,-56,28,44,10); c.fill(); ol(c,2.6); c.stroke();
    c.fillStyle='#2a1c50'; rr(c,-14,-36,28,12,4); c.fill(); c.fillStyle='#ffd24a'; c.fillRect(-14,-30,28,3);
    c.strokeStyle='#f4e9c8'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-6,-14); c.lineTo(-14,8); c.stroke(); c.beginPath(); c.moveTo(6,-14); c.lineTo(12,10); c.stroke();
    c.fillStyle='#ffd24a'; c.beginPath(); c.arc(-14,10,4,0,TAU); c.fill(); c.beginPath(); c.arc(12,12,4,0,TAU); c.fill();
    c.strokeStyle='#f4e9c8'; c.lineWidth=7; c.beginPath(); c.moveTo(-12,-44); c.lineTo(-2,-30); c.lineTo(14,-34); c.stroke();
    c.fillStyle='#fff8e0'; c.beginPath(); c.arc(0,-76,16,0,TAU); c.fill(); ol(c,2.8); c.stroke();
    c.fillStyle='#ffd24a'; rr(c,-10,-82,22,8,4); c.fill(); c.fillStyle='#fff'; rr(c,-2,-80,8,3,1.5); c.fill();
    c.fillStyle='#ffe8a0'; c.beginPath(); c.moveTo(-12,-84); c.quadraticCurveTo(-44,-70+Math.sin(t*3)*8,-52,-30+Math.sin(t*2.5)*8); c.quadraticCurveTo(-36,-52,-10,-72); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
    c.fillStyle='#ffd24a'; c.beginPath(); c.moveTo(-14,-60); c.lineTo(-26,-74); c.lineTo(-10,-66); c.closePath(); c.fill(); c.beginPath(); c.moveTo(14,-60); c.lineTo(26,-74); c.lineTo(10,-66); c.closePath(); c.fill();
    c.restore(); }
}
function drawZero(c,b,t){
  const p2=b.phase===2, col=p2?'#ff6b8a':'#a8c4ff', col2=p2?'#ffd0da':'#e6f2ff';
  const base=GY-16+Math.sin(t*2)*5;
  c.save(); c.translate(b.x,base); c.scale(1.24,1.24); c.translate(4,2);
  c.save(); c.translate(0,-104); c.rotate(t*(p2?1.6:0.7)); c.globalCompositeOperation='lighter';
  c.strokeStyle=col; c.lineWidth=4; c.setLineDash([16,10]); c.beginPath(); c.arc(0,0,56,0,TAU); c.stroke(); c.setLineDash([]);
  c.strokeStyle=col2; c.lineWidth=2; c.beginPath(); c.arc(0,0,44,0,TAU); c.stroke(); c.restore();
  drawGlow(c,0,-104,92,col,0.55);
  c.strokeStyle='rgba(140,170,255,.55)'; c.lineWidth=3;
  for(let k=0;k<4;k++){ const ox=-30+k*20; c.beginPath(); c.moveTo(ox-6,-30); c.quadraticCurveTo(ox-16+Math.sin(t*2+k)*10,-8,ox-8+Math.sin(t*1.5+k)*8,20); c.stroke(); }
  c.fillStyle=p2?'#3a1a3a':'#1a2a6a'; c.beginPath(); c.moveTo(-24,-72); c.lineTo(24,-72); c.lineTo(34,-6); c.lineTo(14,-24); c.lineTo(0,-4); c.lineTo(-14,-24); c.lineTo(-34,-6); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.fillStyle=col2; c.fillRect(-22,-74,44,3);
  c.fillStyle=col; c.beginPath(); c.arc(0,-52,8,0,TAU); c.fill(); drawGlow(c,0,-52,24,col,0.8); c.strokeStyle='#0a0618'; c.lineWidth=2; c.stroke();
  c.strokeStyle='#e6ecff'; c.lineWidth=8; c.lineCap='round'; c.beginPath(); c.moveTo(-22,-68); c.lineTo(-34,-44); c.lineTo(-30,-30); c.stroke(); c.beginPath(); c.moveTo(22,-68); c.lineTo(36,-52); c.lineTo(40,-34); c.stroke();
  c.fillStyle='#e9eefc'; c.beginPath(); c.arc(0,-96,17,0,TAU); c.fill(); ol(c,3); c.stroke();
  c.fillStyle='#dfe6ff'; c.beginPath(); c.moveTo(-16,-102); c.quadraticCurveTo(-22,-84,-12,-82); c.lineTo(-6,-92); c.closePath(); c.fill();
  c.fillStyle='#cfd8f4'; c.beginPath(); c.moveTo(-8,-114); c.quadraticCurveTo(10,-122,18,-108); c.quadraticCurveTo(2,-110,-8,-102); c.closePath(); c.fill();
  c.fillStyle='#101a3a'; c.beginPath(); c.ellipse(-6,-96,3.4,2.6,0,0,TAU); c.fill(); c.fillStyle=col; c.beginPath(); c.arc(-6,-96,1.5,0,TAU); c.fill();
  c.fillStyle='#0c1232'; rr(c,2,-102,14,12,3); c.fill(); c.fillStyle=col; c.beginPath(); c.arc(9,-96,4.2,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(9,-96,1.6,0,TAU); c.fill();
  c.strokeStyle=col; c.lineWidth=1.2; c.beginPath(); c.moveTo(2,-90); c.lineTo(16,-90); c.stroke();
  c.strokeStyle='#101a3a'; c.lineWidth=2; c.beginPath(); c.moveTo(-4,-86); c.lineTo(6,-86); c.stroke();
  c.fillStyle=col; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-12+k*12,-112); c.lineTo(-6+k*12,-124); c.lineTo(0+k*12,-112); c.closePath(); c.fill(); }
  if(p2){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5+0.2*Math.sin(t*6); for(let s=-1;s<=1;s+=2){ const gr=c.createLinearGradient(s*24,0,s*90,0); gr.addColorStop(0,'#ff8aa0'); gr.addColorStop(1,'rgba(255,107,138,0)'); c.fillStyle=gr; c.beginPath(); c.moveTo(s*22,-70); c.lineTo(s*96,-110); c.lineTo(s*80,-50); c.lineTo(s*30,-24); c.closePath(); c.fill(); } c.restore(); }
  c.restore();
}
function drawBoss(c,b,t){ if(b.id===0) drawKyle(c,b,t); else if(b.id===1) drawRex(c,b,t); else if(b.id===2) drawSera(c,b,t); else drawZero(c,b,t); }
function bossWarn(c,b,t){
  const wx=b.x, wy=b.id===3?GY-290:(b.id===2?GY-200:GY-150);
  if(b.state==='tele'){ c.save(); c.font='900 36px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=6; c.strokeStyle='#000'; c.strokeText('!',wx,wy); c.fillStyle='#ff3b5e'; c.fillText('!',wx,wy); c.restore(); }
  else if(b.state==='stun'){ c.save(); c.globalCompositeOperation='lighter'; const pr=30+8*Math.sin(t*12); c.globalAlpha=0.8; c.strokeStyle='#ff5b8a'; c.lineWidth=3; c.beginPath(); c.arc(wx,wy+20,pr,0,TAU); c.stroke(); c.restore(); c.save(); c.font='900 14px system-ui,sans-serif'; c.textAlign='center'; c.lineWidth=4; c.strokeStyle='#000'; c.strokeText('약점 노출!',wx,wy); c.fillStyle='#ffd6e2'; c.fillText('약점 노출!',wx,wy); c.restore(); }
}
const GameSprites={
 bg:(c,t,kind,opt)=>drawBG(c,t,kind,opt),
 runner:(c,p,t)=>drawRunner(c,p,t),
 obstacle:(c,o,t)=>drawObstacle(c,o,t),
 coin:(c,x,y,t)=>drawCoin(c,x,y,t),
 tape:(c,x,y,t)=>drawTape(c,x,y,t),
 wirePoint:(c,x,y,t,weak)=>drawWirePoint(c,x,y,t,weak),
 shot:(c,s,t)=>drawShot(c,s,t),
 boss:(c,b,t)=>drawBoss(c,b,t)
};
const GameFX={ burst:(x,y,col,n,o)=>FX.burst(x,y,col,n,o), spark:(x,y,col,n,dx,dy)=>FX.spark(x,y,col,n,dx,dy), shake:a=>FX.shake(a), hitStop:t=>FX.hitStop(t), flash:(a,c)=>FX.flash(a,c), ring:(x,y,r0,r1,col,life,lw)=>FX.ring(x,y,r0,r1,col,life,lw), text:(x,y,s,col,size,life)=>FX.text(x,y,s,col,size,life), update:dt=>FX.update(dt), draw:c=>FX.draw(c) };

/* ---------- 초상화 (감정 7종 표정 변화 · 코드 드로잉 버스트) ---------- */
function drawBrow(c,x,y,len,emo,side,col){
  c.save(); c.strokeStyle=col||'#14102a'; c.lineWidth=4.2; c.lineCap='round'; c.beginPath();
  const ix=x-side*len*0.5, ox=x+side*len*0.5;
  if(emo==='angry'){ c.moveTo(ox,y-5); c.lineTo(ix,y+5); }
  else if(emo==='deter'){ c.lineWidth=4.8; c.moveTo(ox,y-3); c.lineTo(ix,y+5); }
  else if(emo==='sad'){ c.moveTo(ox,y+5); c.lineTo(ix,y-4); }
  else if(emo==='shock'){ c.moveTo(ox,y-3); c.quadraticCurveTo(x,y-13,ix,y-5); }
  else if(emo==='smug'){ if(side<0){ c.moveTo(ox,y-9); c.lineTo(ix,y-2); } else { c.moveTo(ox,y-1); c.lineTo(ix,y+4); } }
  else if(emo==='smile'){ c.moveTo(ox,y-2); c.quadraticCurveTo(x,y-10,ix,y-4); }
  else { c.moveTo(ox,y); c.lineTo(ix,y-1); }
  c.stroke(); c.restore();
}
function drawEye(c,x,y,r,emo,iris,side){
  c.save(); c.lineCap='round';
  if(emo==='smile'){ c.strokeStyle='#12102a'; c.lineWidth=3.8; c.beginPath(); c.arc(x,y+r*0.4,r*0.95,Math.PI*1.12,Math.PI*1.88); c.stroke(); c.restore(); return; }
  if(emo==='shock'){
    c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*1.28,0,TAU); c.fill(); ol(c,2.6); c.stroke();
    c.fillStyle=iris; c.beginPath(); c.arc(x,y,r*0.42,0,TAU); c.fill(); c.fillStyle='#12102a'; c.beginPath(); c.arc(x,y,r*0.2,0,TAU); c.fill(); c.restore(); return;
  }
  const hk=emo==='angry'?0.72:(emo==='deter'?0.84:(emo==='smug'?0.64:(emo==='sad'?0.9:1)));
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,y,r*1.08,r*1.12*hk,0,0,TAU); c.fill();
  c.save(); c.beginPath(); c.ellipse(x,y,r*1.08,r*1.12*hk,0,0,TAU); c.clip();
  const iy=y+(emo==='sad'?r*0.24:0), ix=x+(emo==='smug'?side*r*0.16:0);
  c.fillStyle=iris; c.beginPath(); c.arc(ix,iy,r*(emo==='sad'?0.72:0.74),0,TAU); c.fill();
  c.fillStyle='#12102a'; c.beginPath(); c.arc(ix,iy,r*0.34,0,TAU); c.fill();
  c.fillStyle='rgba(255,255,255,.94)'; c.beginPath(); c.arc(ix-r*0.26,iy-r*0.28,r*0.22,0,TAU); c.fill();
  if(emo==='deter'||emo==='smug'){ c.fillStyle='rgba(255,255,255,.6)'; c.beginPath(); c.arc(ix+r*0.3,iy+r*0.3,r*0.13,0,TAU); c.fill(); }
  if(emo==='smug'){ c.fillStyle='rgba(24,12,44,.85)'; c.beginPath(); c.ellipse(x,y-r*4.4,r*1.4,r*4.4,0,0,TAU); c.fill(); }
  c.restore();
  ol(c,2.8); c.beginPath(); c.ellipse(x,y,r*1.08,r*1.12*hk,0,0,TAU); c.stroke();
  if(emo==='sad'){ c.fillStyle='rgba(150,220,255,.95)'; c.beginPath(); c.arc(x+side*r*0.55,y+r*1.25,r*0.3,0,TAU); c.fill(); }
  c.restore();
}
function drawMouth(c,x,y,w,emo,lipCol){
  c.save(); c.lineCap='round'; c.lineJoin='round';
  if(emo==='smile'){ c.fillStyle='#3a1226'; c.beginPath(); c.moveTo(x-w*0.5,y-2); c.quadraticCurveTo(x,y+w*0.5+6,x+w*0.5,y-2); c.quadraticCurveTo(x,y+2,x-w*0.5,y-2); c.closePath(); c.fill(); c.strokeStyle='#12102a'; c.lineWidth=2.4; c.stroke(); c.fillStyle='#ff8aa8'; c.beginPath(); c.ellipse(x,y+6,w*0.24,3,0,0,TAU); c.fill(); }
  else if(emo==='angry'){ c.fillStyle='#3a1226'; rr(c,x-w*0.5,y-4,w,w*0.85,5); c.fill(); c.strokeStyle='#12102a'; c.lineWidth=2.4; c.stroke(); c.fillStyle='#fff'; c.fillRect(x-w*0.4,y-3,w*0.8,3); }
  else if(emo==='shock'){ c.fillStyle='#3a1226'; c.beginPath(); c.ellipse(x,y+3,w*0.24,w*0.32,0,0,TAU); c.fill(); c.strokeStyle='#12102a'; c.lineWidth=2.2; c.stroke(); }
  else if(emo==='sad'){ c.strokeStyle='#3a1428'; c.lineWidth=3.2; c.beginPath(); c.moveTo(x-w*0.42,y+5); c.quadraticCurveTo(x,y-5,x+w*0.42,y+5); c.stroke(); }
  else if(emo==='deter'){ c.strokeStyle='#3a1428'; c.lineWidth=3.6; c.beginPath(); c.moveTo(x-w*0.45,y); c.lineTo(x+w*0.45,y+2); c.stroke(); }
  else if(emo==='smug'){ c.strokeStyle='#3a1428'; c.lineWidth=3.4; c.beginPath(); c.moveTo(x-w*0.42,y+3); c.quadraticCurveTo(x+w*0.1,y+8,x+w*0.52,y-5); c.stroke(); c.fillStyle=lipCol||'#ff8aa8'; c.beginPath(); c.arc(x+w*0.52,y-5,2.4,0,TAU); c.fill(); }
  else { c.strokeStyle='#3a1428'; c.lineWidth=3.2; c.beginPath(); c.moveTo(x-w*0.36,y+1); c.quadraticCurveTo(x,y+3,x+w*0.36,y); c.stroke(); }
  c.restore();
}
function emoExtras(c,e,t){
  if(e==='shock'||e==='sad'){ c.save(); c.fillStyle='rgba(150,225,255,.92)'; c.beginPath(); c.moveTo(44,-34); c.quadraticCurveTo(52,-20,44,-16); c.quadraticCurveTo(36,-20,44,-34); c.fill(); c.strokeStyle='#3a6a8a'; c.lineWidth=2; c.stroke(); c.restore(); }
  if(e==='angry'){ c.save(); c.translate(38,-44); c.strokeStyle='#ff3b5e'; c.lineWidth=3.4; c.lineCap='round'; for(let k=0;k<4;k++){ c.rotate(Math.PI/2); c.beginPath(); c.arc(7,0,7,-0.9,0.9); c.stroke(); } c.restore(); }
  if(e==='smile'){ c.save(); c.fillStyle='rgba(255,110,150,.32)'; c.beginPath(); c.ellipse(-30,20,11,6,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(30,20,11,6,0,0,TAU); c.fill(); c.restore(); }
  if(e==='smug'){ c.save(); c.translate(40,-36); c.fillStyle='#ffe98a'; c.beginPath(); for(let k=0;k<8;k++){ const a=k*TAU/8, r2=k%2?4:10; c.lineTo(Math.cos(a)*r2,Math.sin(a)*r2); } c.closePath(); c.fill(); c.restore(); }
  if(e==='deter'){ c.save(); c.globalCompositeOperation='lighter'; c.strokeStyle='rgba(125,249,255,.55)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-58,-50); c.lineTo(-44,-40); c.moveTo(-60,-36); c.lineTo(-48,-30); c.stroke(); c.restore(); }
}
function pRay(c,e,t){
  // shoulders / bomber jacket
  c.fillStyle='#ff3d7f'; rr(c,-66,46,132,70,22); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#b01a5a'; rr(c,-66,84,132,32,16); c.fill();
  c.fillStyle='#3df2ff'; c.fillRect(-62,62,124,6);
  c.fillStyle='#fff'; c.beginPath(); c.arc(36,96,13,0,TAU); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#b01a5a'; c.font='900 17px system-ui,sans-serif'; c.textAlign='center'; c.fillText('0',36,102); c.textAlign='left';
  // collar
  c.fillStyle='#1a2f80'; c.beginPath(); c.moveTo(-28,48); c.lineTo(0,70); c.lineTo(28,48); c.lineTo(16,38); c.lineTo(-16,38); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.fillStyle='#3df2ff'; c.fillRect(-24,54,48,4);
  // neck
  c.fillStyle='#e2a98e'; rr(c,-13,22,26,28,8); c.fill(); ol(c,2.8); c.stroke();
  // head
  c.fillStyle='#ffd6bd'; c.beginPath(); c.ellipse(0,-2,44,48,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#ffd6bd'; c.beginPath(); c.ellipse(-45,2,8,12,0,0,TAU); c.fill(); ol(c,3); c.stroke();
  // hair tufts
  c.fillStyle='#0d2f40'; c.beginPath(); c.moveTo(-46,-8); c.lineTo(-60,-22); c.lineTo(-42,-30); c.lineTo(-54,-48); c.lineTo(-22,-46); c.closePath(); c.fill(); ol(c,3); c.stroke();
  c.beginPath(); c.moveTo(40,-14); c.lineTo(56,-24); c.lineTo(46,-36); c.closePath(); c.fill(); ol(c,3); c.stroke();
  // cap
  c.fillStyle='#1a2f80'; c.beginPath(); c.arc(0,-12,48,Math.PI*1.0,Math.PI*2.0); c.closePath(); c.fill(); ol(c,3.6); c.stroke();
  c.fillStyle='#0f1c58'; c.beginPath(); c.moveTo(0,-58); c.lineTo(58,-52); c.quadraticCurveTo(76,-47,60,-38); c.lineTo(2,-40); c.closePath(); c.fill(); ol(c,3.2); c.stroke();
  c.fillStyle='#3df2ff'; c.fillRect(-36,-32,72,6);
  c.fillStyle='#ffd84f'; c.beginPath(); c.arc(24,-44,7,0,TAU); c.fill(); ol(c,2.2); c.stroke();
  // eyes + brows
  drawEye(c,-18,4,10,e,'#19c8e8',-1); drawEye(c,18,4,10,e,'#19c8e8',1);
  drawBrow(c,-18,-14,20,e,-1,'#0d2f40'); drawBrow(c,18,-14,20,e,1,'#0d2f40');
  drawMouth(c,0,27,26,e);
  // cheek bandage
  c.save(); c.translate(29,18); c.rotate(-0.5); c.fillStyle='#ffe9d6'; rr(c,-9,-4,18,8,2); c.fill(); ol(c,1.8); c.stroke(); c.restore();
  // headphones
  c.fillStyle='#ffd84f'; c.beginPath(); c.arc(-45,4,11,0,TAU); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle='#1a2f80'; c.beginPath(); c.arc(-45,4,5,0,TAU); c.fill();
  emoExtras(c,e,t);
}
function pMira(c,e,t){
  // hair back
  c.fillStyle='#b81a80'; c.beginPath(); c.ellipse(0,-2,60,60,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  // jacket
  c.fillStyle='#5a1a9a'; rr(c,-62,50,124,66,22); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#3a0e6a'; rr(c,-62,86,124,30,14); c.fill();
  c.fillStyle='#ff5bd0'; c.fillRect(-56,66,112,5);
  c.fillStyle='#ffd84f'; c.beginPath(); c.arc(-36,90,7,0,TAU); c.fill(); ol(c,2); c.stroke(); c.fillStyle='#3df2ff'; c.beginPath(); c.arc(-18,94,5,0,TAU); c.fill(); ol(c,2); c.stroke();
  // neck + choker
  c.fillStyle='#ffd6bd'; rr(c,-11,22,22,28,8); c.fill(); ol(c,2.8); c.stroke();
  c.fillStyle='#1a1040'; c.fillRect(-13,33,26,7); c.fillStyle='#ffd84f'; c.beginPath(); c.arc(10,36.5,3.2,0,TAU); c.fill();
  // face
  c.fillStyle='#ffe0cf'; c.beginPath(); c.ellipse(0,0,41,45,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  // bangs
  c.fillStyle='#e0339a'; c.beginPath(); c.moveTo(-43,-4); c.quadraticCurveTo(-40,-48,0,-52); c.quadraticCurveTo(40,-48,43,-4); c.quadraticCurveTo(31,-20,20,-5); c.quadraticCurveTo(11,-22,0,-7); c.quadraticCurveTo(-12,-24,-22,-5); c.quadraticCurveTo(-32,-18,-43,-4); c.closePath(); c.fill(); ol(c,3); c.stroke();
  // eyes
  drawEye(c,-16,8,9.5,e,'#ffb42e',-1); drawEye(c,16,8,9.5,e,'#ffb42e',1);
  drawBrow(c,-16,-8,18,e,-1,'#8a1670'); drawBrow(c,16,-8,18,e,1,'#8a1670');
  c.save(); c.strokeStyle='#12102a'; c.lineWidth=2.8; c.lineCap='round'; c.beginPath(); c.moveTo(-27,3); c.lineTo(-31,-1); c.moveTo(27,3); c.lineTo(31,-1); c.stroke(); c.restore();
  drawMouth(c,0,29,22,e,'#ff3d8a');
  c.fillStyle='#7a2a4a'; c.beginPath(); c.arc(27,20,2,0,TAU); c.fill();
  // headphones (big, neon rings)
  [[-46,4],[46,4]].forEach(([hx,hy])=>{ c.fillStyle='#2a1058'; c.beginPath(); c.arc(hx,hy,15,0,TAU); c.fill(); ol(c,2.8); c.stroke(); c.fillStyle='#ff5bd0'; c.beginPath(); c.arc(hx,hy,9,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(hx-2,hy-2,3,0,TAU); c.fill(); });
  // antenna star
  c.strokeStyle='#ffd84f'; c.lineWidth=2.6; c.beginPath(); c.moveTo(58,-6); c.lineTo(68,-26); c.stroke(); drawGlow(c,70,-30,14,'#ffd84f',0.8); c.fillStyle='#ffd84f'; c.beginPath(); c.arc(70,-30,4.5,0,TAU); c.fill();
  emoExtras(c,e,t);
}
function pKyle(c,e,t){
  // armor shoulders
  c.fillStyle='#ff7a3c'; rr(c,-68,48,136,68,22); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#1a1028'; c.fillRect(-60,74,120,9); c.fillStyle='#ffd84f'; for(let k=0;k<6;k++) c.fillRect(-58+k*20,74,10,9);
  c.fillStyle='#2a1a3a'; rr(c,-22,42,44,18,8); c.fill(); ol(c,2.8); c.stroke();
  // helmet
  c.fillStyle='#ff7a3c'; c.beginPath(); c.ellipse(0,-4,48,52,0,0,TAU); c.fill(); ol(c,3.6); c.stroke();
  c.save(); c.beginPath(); c.ellipse(0,-4,48,52,0,0,TAU); c.clip(); c.fillStyle='#d8561f'; c.fillRect(-52,14,104,44); c.restore(); ol(c,3.6); c.beginPath(); c.ellipse(0,-4,48,52,0,0,TAU); c.stroke();
  // crest fin
  c.fillStyle='#ffd84f'; c.beginPath(); c.moveTo(-12,-54); c.lineTo(16,-74); c.lineTo(24,-52); c.closePath(); c.fill(); ol(c,3); c.stroke();
  // visor dark band
  c.fillStyle='#1a0c22'; rr(c,-36,-20,72,30,11); c.fill(); ol(c,3); c.stroke();
  // glowing eyes (shape per emotion)
  const tilt=e==='angry'?7:(e==='deter'?4:(e==='sad'?-5:(e==='shock'?0:0)));
  const hgt=e==='shock'?12:(e==='smug'?5:(e==='angry'?7:8));
  c.save(); c.globalCompositeOperation='lighter'; drawGlow(c,-17,-5,20,'#ffd84f',0.7); drawGlow(c,17,-5,20,'#ffd84f',0.7);
  c.fillStyle='#ffe98a';
  if(e==='smile'){ c.strokeStyle='#ffe98a'; c.lineWidth=4; c.beginPath(); c.arc(-17,-2,8,Math.PI*1.1,Math.PI*1.9); c.stroke(); c.beginPath(); c.arc(17,-2,8,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  else if(e==='smug'){ c.beginPath(); c.moveTo(-28,-4); c.lineTo(-4,-2); c.lineTo(-6,3); c.lineTo(-26,3); c.closePath(); c.fill(); c.beginPath(); c.moveTo(6,0); c.lineTo(28,-6); c.lineTo(26,1); c.lineTo(8,5); c.closePath(); c.fill(); }
  else { c.beginPath(); c.moveTo(-29,-4-tilt); c.lineTo(-4,-4+tilt*0.4); c.lineTo(-6,-4+hgt); c.lineTo(-27,-4+hgt); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(29,-4-tilt); c.lineTo(4,-4+tilt*0.4); c.lineTo(6,-4+hgt); c.lineTo(27,-4+hgt); c.closePath(); c.fill(); }
  c.restore();
  // vents
  c.fillStyle='#1a0c22'; rr(c,2,16,24,4,2); c.fill(); rr(c,2,23,20,4,2); c.fill();
  // comm ear
  c.fillStyle='#2a1a3a'; c.beginPath(); c.arc(-46,-2,10,0,TAU); c.fill(); ol(c,2.6); c.stroke(); c.fillStyle='#ffd84f'; c.beginPath(); c.arc(-46,-2,4,0,TAU); c.fill();
  emoExtras(c,e,t);
}
function pRex(c,e,t){
  // jade riot armor shoulders
  c.fillStyle='#143a30'; rr(c,-76,46,152,70,24); c.fill(); ol(c,3.6); c.stroke();
  c.fillStyle='#1f5a4a'; rr(c,-70,54,54,40,12); c.fill(); c.strokeStyle='#48f0a8'; c.lineWidth=2; c.stroke(); rr(c,16,54,54,40,12); c.fill(); c.stroke();
  c.fillStyle='#48f0a8'; c.font='900 10px system-ui,sans-serif'; c.textAlign='center'; c.fillText('BREAKER',0,106); c.textAlign='left';
  c.fillStyle='#2a5a4c'; c.beginPath(); c.arc(-58,62,4,0,TAU); c.fill(); c.beginPath(); c.arc(58,62,4,0,TAU); c.fill();
  // thick neck
  c.fillStyle='#c98e62'; rr(c,-20,26,40,26,8); c.fill(); ol(c,2.8); c.stroke();
  // square jaw head
  c.fillStyle='#e0a878'; rr(c,-42,-8,84,64,18); c.fill(); ol(c,3.4); c.stroke();
  // stubble
  c.save(); rr(c,-42,-8,84,64,18); c.clip(); c.fillStyle='rgba(40,30,30,.28)'; c.fillRect(-42,28,84,30); c.restore(); ol(c,3.4); rr(c,-42,-8,84,64,18); c.stroke();
  // flat-top buzz hair
  c.fillStyle='#1c1c24'; rr(c,-38,-52,76,30,8); c.fill(); ol(c,3.2); c.stroke();
  c.strokeStyle='rgba(255,255,255,.12)'; c.lineWidth=1.6; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-30+k*18,-48); c.lineTo(-30+k*18,-28); c.stroke(); }
  // left eye (human, jade)
  drawEye(c,-18,8,9.5,e,'#48f0a8',-1);
  // right eye: targeting lens
  const lc=e==='angry'?'#ff5b6a':'#48f0a8';
  drawGlow(c,20,8,20,lc,0.75);
  c.fillStyle='#0c1a18'; c.beginPath(); c.arc(20,8,13,0,TAU); c.fill(); ol(c,2.8); c.stroke();
  c.strokeStyle=lc; c.lineWidth=2.4; c.beginPath(); c.arc(20,8,8,0,TAU); c.stroke();
  c.fillStyle=lc; c.beginPath(); c.arc(20,8,e==='shock'?3:5,0,TAU); c.fill();
  c.strokeStyle=lc; c.lineWidth=1.6; c.beginPath(); c.moveTo(20,8-11); c.lineTo(20,8-5); c.moveTo(20,8+5); c.lineTo(20,8+11); c.moveTo(20-11,8); c.lineTo(20-5,8); c.moveTo(20+5,8); c.lineTo(20+11,8); c.stroke();
  // brows thick
  c.save(); c.strokeStyle='#1c1c24'; c.lineWidth=6.5; c.lineCap='round'; c.beginPath();
  if(e==='angry'||e==='deter'){ c.moveTo(-30,-12); c.lineTo(-8,-4); c.moveTo(30,-12); c.lineTo(8,-4); } else if(e==='sad'){ c.moveTo(-30,-4); c.lineTo(-8,-12); c.moveTo(30,-4); c.lineTo(8,-12); } else if(e==='shock'){ c.moveTo(-30,-16); c.lineTo(-8,-16); c.moveTo(30,-16); c.lineTo(8,-16); } else { c.moveTo(-30,-10); c.lineTo(-8,-10); c.moveTo(30,-10); c.lineTo(8,-10); }
  c.stroke(); c.restore();
  // scar
  c.strokeStyle='#a8604a'; c.lineWidth=2.6; c.beginPath(); c.moveTo(-34,18); c.lineTo(-24,34); c.stroke();
  // mouth
  drawMouth(c,0,36,30,e,'#8a4a4a');
  emoExtras(c,e,t);
}
function pSera(c,e,t){
  // white-gold suit shoulders
  c.fillStyle='#f4e9c8'; rr(c,-58,48,116,68,24); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#ffd24a'; c.fillRect(-52,68,104,6); c.fillStyle='#2a1c50'; rr(c,-20,42,40,16,8); c.fill(); ol(c,2.8); c.stroke();
  // collar light fans
  c.fillStyle='#ffd24a'; c.beginPath(); c.moveTo(-40,52); c.lineTo(-62,22); c.lineTo(-28,40); c.closePath(); c.fill(); ol(c,2.8); c.stroke(); c.beginPath(); c.moveTo(40,52); c.lineTo(62,22); c.lineTo(28,40); c.closePath(); c.fill(); ol(c,2.8); c.stroke();
  // ponytail
  c.strokeStyle='#12102a'; c.lineWidth=20; c.lineCap='round'; c.beginPath(); c.moveTo(-34,-34); c.quadraticCurveTo(-78,-6+Math.sin(t*2)*6,-72,62+Math.sin(t*2.4)*8); c.stroke();
  c.strokeStyle='#ffe8a0'; c.lineWidth=14; c.beginPath(); c.moveTo(-34,-34); c.quadraticCurveTo(-78,-6+Math.sin(t*2)*6,-72,62+Math.sin(t*2.4)*8); c.stroke();
  c.strokeStyle='#fff8e0'; c.lineWidth=4; c.beginPath(); c.moveTo(-36,-34); c.quadraticCurveTo(-76,-8+Math.sin(t*2)*6,-70,58+Math.sin(t*2.4)*8); c.stroke();
  // head helmet
  c.fillStyle='#fff8e0'; c.beginPath(); c.ellipse(0,-2,44,50,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#f0ddb0'; c.beginPath(); c.ellipse(0,-2,44,50,0,Math.PI*0.2,Math.PI*0.8); c.closePath(); c.fill();
  ol(c,3.4); c.beginPath(); c.ellipse(0,-2,44,50,0,0,TAU); c.stroke();
  // golden visor band (emotion shape)
  drawGlow(c,0,-2,46,'#ffd24a',0.65);
  c.save(); c.fillStyle='#ffd24a'; c.beginPath();
  if(e==='angry'){ c.moveTo(-34,-10); c.lineTo(34,-14); c.lineTo(34,4); c.lineTo(-34,10); c.closePath(); }
  else if(e==='deter'){ c.moveTo(-34,-6); c.lineTo(34,-12); c.lineTo(34,2); c.lineTo(-34,8); c.closePath(); }
  else if(e==='sad'){ c.moveTo(-34,-14); c.lineTo(34,-8); c.lineTo(34,8); c.lineTo(-34,2); c.closePath(); }
  else if(e==='shock'){ c.ellipse(0,-2,34,15,0,0,TAU); }
  else if(e==='smug'){ c.moveTo(-34,-2); c.quadraticCurveTo(0,-22,34,-8); c.quadraticCurveTo(0,-4,-34,6); c.closePath(); }
  else if(e==='smile'){ c.moveTo(-34,-6); c.quadraticCurveTo(0,-18,34,-6); c.quadraticCurveTo(0,4,-34,-6); c.closePath(); }
  else { c.moveTo(-34,-6); c.quadraticCurveTo(0,-12,34,-6); c.lineTo(34,2); c.quadraticCurveTo(0,-2,-34,2); c.closePath(); }
  c.fill(); c.restore();
  c.fillStyle='rgba(255,255,255,.85)'; c.fillRect(-22,-8,16,3.4); c.fillRect(8,-8,10,3.4);
  // side nodes
  [[-44,2],[44,2]].forEach(([hx,hy])=>{ c.fillStyle='#2a1c50'; c.beginPath(); c.arc(hx,hy,8,0,TAU); c.fill(); ol(c,2.4); c.stroke(); c.fillStyle='#ffd24a'; c.beginPath(); c.arc(hx,hy,3,0,TAU); c.fill(); });
  // forehead gem
  c.fillStyle='#ff7a3c'; c.beginPath(); c.moveTo(0,-40); c.lineTo(6,-32); c.lineTo(0,-24); c.lineTo(-6,-32); c.closePath(); c.fill(); ol(c,2);
  // hologram glitch lines
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.3; c.fillStyle='#7ef9ff'; c.fillRect(-52,Math.sin(t*9)*18-6,104,2); c.fillRect(-40,Math.cos(t*7)*24+10,80,1.6); c.restore();
  emoExtras(c,e,t);
}
function pZero(c,e,t){
  const hot=(e==='angry'||e==='deter'), col=hot?'#ff5b7a':'#a8c4ff', col2=hot?'#ffd0da':'#e6f2ff';
  // halo ring behind
  c.save(); c.translate(0,-6); c.rotate(t*0.6); c.globalCompositeOperation='lighter'; c.strokeStyle=col; c.lineWidth=4; c.setLineDash([18,10]); c.beginPath(); c.arc(0,0,68,0,TAU); c.stroke(); c.setLineDash([]); c.strokeStyle=col2; c.lineWidth=1.6; c.beginPath(); c.arc(0,0,58,0,TAU); c.stroke(); c.restore();
  // coat shoulders
  c.fillStyle='#e9eefc'; rr(c,-62,46,124,70,22); c.fill(); ol(c,3.4); c.stroke();
  c.fillStyle='#1a2a6a'; c.beginPath(); c.moveTo(-24,48); c.lineTo(0,74); c.lineTo(24,48); c.lineTo(12,40); c.lineTo(-12,40); c.closePath(); c.fill(); ol(c,2.8); c.stroke();
  c.fillStyle=col; c.beginPath(); c.arc(0,86,8,0,TAU); c.fill(); drawGlow(c,0,86,20,col,0.8); c.fillStyle='#fff'; c.beginPath(); c.arc(0,86,3,0,TAU); c.fill();
  c.strokeStyle=hexA(col,0.8); c.lineWidth=2; c.beginPath(); c.moveTo(-40,74); c.lineTo(-16,74); c.moveTo(16,74); c.lineTo(40,74); c.stroke();
  // neck
  c.fillStyle='#dfe6ff'; rr(c,-12,24,24,24,8); c.fill(); ol(c,2.8); c.stroke();
  // head
  c.fillStyle='#eef1ff'; c.beginPath(); c.ellipse(0,0,40,46,0,0,TAU); c.fill(); ol(c,3.4); c.stroke();
  // machine plating (right side)
  c.save(); c.beginPath(); c.ellipse(0,0,40,46,0,0,TAU); c.clip(); c.fillStyle='#c9d4f2'; c.fillRect(10,-50,40,100); c.fillStyle='rgba(20,30,70,.3)'; c.fillRect(10,-50,3,100); c.restore();
  c.fillStyle='#eef1ff'; c.beginPath(); c.ellipse(0,0,40,46,0,0,TAU); c.fill(); c.save(); c.beginPath(); c.ellipse(0,0,40,46,0,0,TAU); c.clip(); c.fillStyle='#c9d4f2'; c.fillRect(12,-50,40,100); c.restore(); c.strokeStyle='#12102a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(12,-42); c.lineTo(12,44); c.stroke();
  ol(c,3.4); c.beginPath(); c.ellipse(0,0,40,46,0,0,TAU); c.stroke();
  c.fillStyle='#8a96bc'; for(let k=0;k<3;k++){ c.beginPath(); c.arc(30,-22+k*20,2.2,0,TAU); c.fill(); }
  // swept silver hair
  c.fillStyle='#f4f7ff'; c.beginPath(); c.moveTo(-42,-8); c.quadraticCurveTo(-44,-52,2,-54); c.quadraticCurveTo(40,-52,42,-16); c.quadraticCurveTo(28,-34,12,-38); c.quadraticCurveTo(-6,-28,-22,-38); c.quadraticCurveTo(-32,-28,-42,-8); c.closePath(); c.fill(); ol(c,3); c.stroke();
  // left human eye
  drawEye(c,-16,4,9.5,e,col,-1);
  // right machine eye
  drawGlow(c,20,4,20,col,0.8);
  c.fillStyle='#0c1232'; rr(c,8,-8,24,22,6); c.fill(); ol(c,2.6); c.stroke();
  c.strokeStyle=col; c.lineWidth=2.4; c.beginPath(); c.arc(20,4,7,0,TAU); c.stroke(); c.fillStyle=col; c.beginPath(); c.arc(20,4,e==='shock'?2.4:4,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(20,4,1.5,0,TAU); c.fill();
  // brows
  drawBrow(c,-16,-14,18,e,-1,'#c9d4f2'); drawBrow(c,22,-14,18,e,1,'#8a96bc');
  // mouth
  drawMouth(c,0,28,24,e,'#c9d4f2');
  emoExtras(c,e,t);
}
function pHelix(c,e,t){
  const hot=(e==='angry'||e==='shock'), col=hot?'#ff4a6a':(e==='sad'?'#6f8cff':(e==='smile'?'#7effd8':'#7fa8ff'));
  drawGlow(c,0,-4,120,col,0.6);
  // hex frame
  c.save(); c.translate(0,-6);
  [[78,0],[78,Math.PI],[78,Math.PI*2],[56,Math.PI*0.5]].forEach(([r2,r3])=>{ c.save(); c.rotate(r3+t*(r2>60?0.3:-0.5)); c.strokeStyle=hexA(col,r2>60?0.5:0.4); c.lineWidth=r2>60?2.4:2; c.setLineDash([22,14]); c.beginPath(); c.arc(0,0,r2,0,TAU); c.stroke(); c.restore(); });
  c.setLineDash([]);
  c.fillStyle='#080e2a'; c.beginPath(); for(let k=0;k<6;k++){ const a=k*TAU/6+Math.PI/6; c.lineTo(Math.cos(a)*62,Math.sin(a)*62); } c.closePath(); c.fill(); c.strokeStyle=col; c.lineWidth=3.6; c.stroke();
  // aperture blades
  c.save(); c.rotate(t*(hot?1.2:0.35));
  const ap=e==='shock'?10:(e==='angry'?16:(e==='smile'?30:(e==='smug'?24:26)));
  for(let k=0;k<6;k++){ c.save(); c.rotate(k*TAU/6); c.fillStyle=hexA(col,0.5); c.beginPath(); c.moveTo(0,ap); c.lineTo(44,-14); c.lineTo(48,10); c.closePath(); c.fill(); c.strokeStyle=col; c.lineWidth=1.6; c.stroke(); c.restore(); }
  c.restore();
  // iris
  c.fillStyle=rgrad(c,0,0,2,ap+6,[[0,'#fff'],[0.4,col],[1,hexA(col,0.2)]]); c.beginPath(); c.arc(0,0,ap,e==='smile'?Math.PI:0,e==='smile'?TAU:TAU); c.fill();
  if(e==='smile'){ c.fillStyle='#080e2a'; c.beginPath(); c.arc(0,0,ap,0,Math.PI); c.fill(); } // crescent smile aperture
  c.strokeStyle=col; c.lineWidth=2.6; c.beginPath(); c.arc(0,0,ap+5,0,TAU); c.stroke();
  // scan lines
  c.save(); c.globalAlpha=0.25; c.fillStyle=col; for(let k=-52;k<52;k+=8){ c.fillRect(-56,k,112,1.6); } c.restore();
  // voice waveform bar
  c.save(); c.strokeStyle=col; c.lineWidth=2.6; c.lineCap='round'; c.beginPath();
  for(let k=0;k<=24;k++){ const x=-54+k*4.5, y=84+Math.sin(t*6+k*0.9)*Math.abs(Math.sin(k*0.8+t))*10; k?c.lineTo(x,y):c.moveTo(x,y); } c.stroke(); c.restore();
  c.font='900 13px system-ui,sans-serif'; c.textAlign='center'; c.fillStyle=hexA(col,0.9); c.fillText('H E L I X',0,112); c.textAlign='left';
  c.restore();
  if(e==='angry'){ emoExtras(c,'angry',t); }
}
function drawPortrait(c,who,emo,cx,cy,s,t){
  c.save(); c.translate(cx,cy); c.scale(s,s); c.translate(0,-14);
  c.lineJoin='round'; c.lineCap='round';
  if(who==='ray') pRay(c,emo,t);
  else if(who==='mira') pMira(c,emo,t);
  else if(who==='kyle') pKyle(c,emo,t);
  else if(who==='rex') pRex(c,emo,t);
  else if(who==='sera') pSera(c,emo,t);
  else if(who==='zero') pZero(c,emo,t);
  else if(who==='helix') pHelix(c,emo,t);
  c.restore();
}
GameSprites.portrait=(c,who,emo,cx,cy,s,t)=>drawPortrait(c,who,emo,cx,cy,s,t);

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
 *  v2.0 독립 모듈 공개 API — window.NeonCityRunnerSpritesV2
 * ========================================================================== */
global.NeonCityRunnerSpritesV2 = {
  VERSION: 'v2.0',
  W: W, H: H, GY: GY, HR: HR,
  ZONES: ZONES, CHARS: CHARS, WHO_IDS: ['ray', 'mira', 'kyle', 'rex', 'sera', 'zero', 'helix'],
  EMOS: ['normal', 'smile', 'angry', 'shock', 'sad', 'deter', 'smug'], EMO_NAME: EMO_NAME,
  drawPortrait: drawPortrait,
  drawBG: drawBG, drawRadio: drawRadio, drawDawn: drawDawn,
  drawRunner: drawRunner, drawPit: drawPit, drawObstacle: drawObstacle,
  drawCoin: drawCoin, drawTape: drawTape, drawWirePoint: drawWirePoint, drawShot: drawShot,
  drawKyle: drawKyle, drawRex: drawRex, drawSera: drawSera, drawZero: drawZero, drawBoss: drawBoss, bossWarn: bossWarn,
  GameSprites: GameSprites, FX: FX, GameFX: GameFX, drawGlow: drawGlow,
  FILTERS: FILTERS, setFilter: setFilter, getFilter: getFilter, applyFilter: applyFilter,
};

})(typeof window !== 'undefined' ? window : this);
