/* ============================================================================
 * 033-balloon-wyvern-sprites.v2.js — [033] 벌룬 와이번 ULTRA v2.0 코드 아트 모듈
 * 「철의 구름 너머 — 마지막 비행선장」 (v1.0 assets/code/033-balloon-wyvern-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 포함: 초상화 6인 × 감정 표정 10종(Portraits) · 황금 벌룬 와이번 엠버(GameSprites.balloonWyvern)
 *       적 2종 + 보스 3인(모르간·보일러스·아우렐) · 탄환 3종/적탄 · GameFX(파티클·폭발·링·전격 아크)
 *       GameArt(가산 글로우 스프라이트 캐시·하프톤 타일·유화 붓터치 텍스처·구름 스프라이트)
 *       Sky(3공역 하늘 유화 배경 캐시 + 구름 패럴랙스·햇살·증기·번개·비 동적 레이어)
 *       paintStoryBg(스토리 배경 6종: harbor·canyon·iron·beyond·true·epilogue)
 * 사용: <script src="../code/033-balloon-wyvern-sprites.v2.js"></script>
 *       → window.BalloonWyvernArtV2 (단독 API) · window.GameArt / GameSprites / GameFX / Sky / Portraits 전역 단축
 *       예) Sky.setSize(cv.width, cv.height, 1); ctx.drawImage(Sky.build(0), 0, 0, W, H); Sky.drawDynamic(ctx, 0, t, dt);
 *           Portraits.draw(ctx, 'haneul', 'resolve', x, y, 0.9, t);
 *           GameSprites.balloonWyvern(ctx, x, y, t, 1); GameSprites.morgan(ctx, x, y, t, 1.2, 0.8);
 * 데모: assets/demos/033-balloon-wyvern-v2-demo.html
 * 원본: games/033-balloon-wyvern-v2.html (단독 HTML · 외부 요청 0) — 같은 코드 아트를 인라인으로 담음
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.BalloonWyvernArtV2 = api;
  root.GameArt = api.GameArt; root.GameSprites = api.GameSprites; root.GameFX = api.GameFX;
  root.Sky = api.Sky; root.Portraits = api.Portraits;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';
let W = 390, H = 630, DPR = 1;
const G = { flash: 0, flashCol: '#ffffff' };   // Sky.drawDynamic 번개 플래시 신호용(모듈 로컬)
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a), irand=(a,b)=>Math.floor(rand(a,b+1));
const choice=a=>a[Math.floor(Math.random()*a.length)];
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeOutBack=t=>{const c=1.9;return 1+c*Math.pow(t-1,3)+c*1.3*Math.pow(t-1,2);};
function hexRGB(h){if(!h||h[0]!=='#')h='#888888';h=h.slice(1);if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255];}
function mix(c1,c2,t){const a=hexRGB(c1),b=hexRGB(c2);return 'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')+')';}
function rgba(c,a){const v=hexRGB(c);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function seeded(s){let x=(s*9301+49297)%233280;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
function escH(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
const dd=(a,b,c,d)=>Math.hypot(a-c,b-d);



const AIRSPACES=[
 {id:'harbor',name:'하늘 항구',sub:'봉쇄된 항구',eng:'SKY HARBOR',icon:'⚓',
  boss:{id:'morgan',name:'해적 제독 모르간',ship:'붉은 갈퀴'},
  relic:'wing',pool:['drone','drone','gunship'],bpm:134,
  pal:{top:'#144f93',mid:'#5fb0e6',low:'#ffe6bd',sun:'#fff3c4',cloud:'#fff7ea',cloudSh:'#9db9d6',brass:'#cf8c2c',ink:'#2a1d14',accent:'#ffcf6a',haze:'#bfe0f7',far:'#7fa6cf'}},
 {id:'canyon',name:'증기 협곡',sub:'노을과 증기의 틈',eng:'STEAM CANYON',icon:'🌋',
  boss:{id:'boilerus',name:'증기 거신 보일러스',ship:'끓는 용광로'},
  relic:'boiler',pool:['drone','gunship','gunship'],bpm:138,
  pal:{top:'#2a1247',mid:'#a63a61',low:'#ffb066',sun:'#ffe2a0',cloud:'#ffcfa0',cloudSh:'#6f2f52',brass:'#d9942e',ink:'#2a1712',accent:'#ff9550',haze:'#ffc07a',far:'#8a3d5b'}},
 {id:'iron',name:'철의 구름',sub:'폭풍의 심장부',eng:'IRON CLOUDS',icon:'🌩️',
  boss:{id:'aurel',name:'하늘의 심장 아우렐',ship:'심장'},
  relic:'charm',pool:['gunship','drone','gunship'],bpm:144,
  pal:{top:'#050a1a',mid:'#14234a',low:'#3d5484',sun:'#bcd2ff',cloud:'#4f6490',cloudSh:'#0a1228',brass:'#8fa3c8',ink:'#080e1c',accent:'#7fd8ff',haze:'#2a3f6a',far:'#1c2b52'}}
];

const ENEMY={
 drone:{n:'증기 드론',hp:6,spd:70,gold:3,r:11,fire:0,desc:'하늘 항구 경비용 소형 증기 기구. 프로펠러를 돌리며 하늘을 내려온다.'},
 gunship:{n:'포격 비행정',hp:22,spd:36,gold:7,r:16,fire:2.4,desc:'철갑 선체에 박격포를 단 비행정. 천천히 고도를 낮추며 포탄을 쏜다.'},
 morgan:{n:'해적 제독 모르간',hp:260,spd:28,gold:60,r:30,fire:1.2,boss:1,desc:'하늘 항구를 봉쇄한 철갑 함대의 제독. 붉은 삼각모 아래 한쪽 눈은 황동 안경이다. 북쪽의 심장에 끌려왔다.'},
 boilerus:{n:'증기 거신 보일러스',hp:360,spd:34,gold:90,r:28,fire:1.0,boss:1,desc:'증기 협곡의 낡은 보일러들이 뭉쳐 깨어난 거신. 숨을 쉴 때마다 용광로가 타오른다.'},
 aurel:{n:'하늘의 심장 아우렐',hp:480,spd:22,gold:120,r:34,fire:0.9,boss:1,desc:'철의 구름 너머에서 선단을 삼킨 거대한 심장. 그 안에 사라진 선단장의 의식이 잠들어 있다.'}
};

/* ===== 초상화 메타 (6인 × 감정 표정 10종) ===== */
const EMOS=['calm','resolve','smile','happy','shock','sad','cry','angry','corrupt','smug'];
const PORTRAITS={
 haneul:{name:'하늘',title:'견습 조종사',col:'#ffd166',col2:'#e8674a'},
 ember:{name:'엠버',title:'황금 벌룬 와이번',col:'#ffcf5a',col2:'#f07a3c'},
 tognii:{name:'톱니',title:'정비사',col:'#d9d0bd',col2:'#8a6a3c'},
 morgan:{name:'모르간',title:'해적 제독',col:'#ff7a63',col2:'#7a2a2a'},
 boilerus:{name:'보일러스',title:'증기 거신',col:'#ff9a3c',col2:'#6a4a2a'},
 aurel:{name:'아우렐',title:'선단장 · 하늘의 심장',col:'#ffe1a0',col2:'#7aa7d6'}
};

const GameArt={
 _glow:{},
 glow(col){let g=this._glow[col];if(g)return g;const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d');
  const gr=x.createRadialGradient(64,64,0,64,64,64);gr.addColorStop(0,rgba(col,1));gr.addColorStop(0.22,rgba(col,0.72));gr.addColorStop(0.5,rgba(col,0.26));gr.addColorStop(1,rgba(col,0));
  x.fillStyle=gr;x.fillRect(0,0,128,128);g=c;this._glow[col]=g;return g;},
 clearGlow(){this._glow={};},
 drawGlow(c,x,y,r,col,a){if(r<=0||a<=0)return;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=Math.min(1,a);c.drawImage(this.glow(col),x-r,y-r,r*2,r*2);c.restore();},
 _ht:null,
 halftone(){if(this._ht)return this._ht;const c=document.createElement('canvas');c.width=c.height=8;const x=c.getContext('2d');
  x.fillStyle='rgba(20,26,42,.55)';x.beginPath();x.arc(2,2,1.05,0,TAU);x.fill();x.fillStyle='rgba(255,255,255,.28)';x.beginPath();x.arc(6,6,0.85,0,TAU);x.fill();this._ht=c;return c;},
 halftoneFill(c,w,h,a){const p=c.createPattern(this.halftone(),'repeat');c.save();c.globalAlpha=a;c.fillStyle=p;c.fillRect(0,0,w,h);c.restore();},
 _brush:null,
 brushTex(){if(this._brush)return this._brush;const c=document.createElement('canvas');c.width=c.height=192;const x=c.getContext('2d');const r=seeded(77);
  for(let i=0;i<170;i++){const px=r()*192,py=r()*192,len=6+r()*22,ang=(r()-0.5)*1.1;x.save();x.translate(px,py);x.rotate(ang);x.globalAlpha=.05+r()*.09;x.fillStyle=r()<.5?'#ffffff':(r()<.5?'#ffd9a0':'#1b2b4a');x.beginPath();x.ellipse(0,0,len/2,1.2+r()*2.4,0,0,TAU);x.fill();x.restore();}
  this._brush=c;return c;},
 oilOverlay(c,w,h,a){const p=c.createPattern(this.brushTex(),'repeat');c.save();c.globalAlpha=a;c.fillStyle=p;c.fillRect(0,0,w,h);c.restore();},
 _clouds:{},
 cloud(seed,light,shade){const key=seed+'|'+light+'|'+shade;if(this._clouds[key])return this._clouds[key];
  const w=260,h=130,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');const r=seeded(seed*13+5);
  const blobs=[];for(let i=0;i<11;i++){const t=i/10;blobs.push({x:34+t*192+(r()-.5)*20,y:80-Math.sin(t*Math.PI)*34+(r()-.5)*12,r:20+r()*22});}
  blobs.sort((a,b)=>b.y-a.y);
  for(const b of blobs){ // 그늘 (아래)
   const g=x.createRadialGradient(b.x,b.y+6,2,b.x,b.y+6,b.r*1.15);g.addColorStop(0,rgba(shade,.55));g.addColorStop(1,rgba(shade,0));
   x.fillStyle=g;x.beginPath();x.arc(b.x,b.y+6,b.r*1.15,0,TAU);x.fill();}
  for(const b of blobs){ // 빛 (위)
   const g=x.createRadialGradient(b.x-b.r*.25,b.y-b.r*.35,2,b.x,b.y,b.r);g.addColorStop(0,rgba(light,.95));g.addColorStop(0.55,rgba(light,.78));g.addColorStop(1,rgba(light,0));
   x.fillStyle=g;x.beginPath();x.arc(b.x,b.y,b.r,0,TAU);x.fill();}
  // 붓터치 하이라이트
  for(let i=0;i<16;i++){const bx=30+r()*200,by=50+r()*40;x.save();x.globalAlpha=.16+r()*.14;x.fillStyle=light;x.beginPath();x.ellipse(bx,by,10+r()*16,2+r()*3,-.2+r()*.4,0,TAU);x.fill();x.restore();}
  this._clouds[key]=c;return c;},
 _vignette:null,
 vignette(c,w,h,a){c.save();const g=c.createRadialGradient(w/2,h/2,Math.min(w,h)*0.34,w/2,h/2,Math.max(w,h)*0.72);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(4,8,16,'+(a||.55)+')');c.fillStyle=g;c.fillRect(0,0,w,h);c.restore();},
 ring(c,x,y,r,col,lw,a){c.save();c.globalAlpha=a===undefined?1:a;c.strokeStyle=col;c.lineWidth=lw||2;c.beginPath();c.arc(x,y,Math.max(0,r),0,TAU);c.stroke();c.restore();}
};
function drawGlow(c,x,y,r,col,a){GameArt.drawGlow(c,x,y,r,col,a);}

/* ===== Sky — 3공역 하늘 유화 캐시 (게임 배경) ===== */
const Sky={
 _cache:{}, _key:'', _next:null,
 clear(){this._cache={};this._next=null;},
 palette(ai,over){return Object.assign({},AIRSPACES[ai].pal,over||{});},
 build(ai){
  const key=ai+':'+W+'x'+H+':'+DPR;if(this._cache[key])return this._cache[key];
  const P=this.palette(ai),A=AIRSPACES[ai];
  const b=document.createElement('canvas');b.width=Math.round(W*DPR);b.height=Math.round(H*DPR);const c=b.getContext('2d');c.setTransform(DPR,0,0,DPR,0,0);
  const r=seeded(ai*31+11);
  // 하늘 그라디언트
  const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,P.top);g.addColorStop(0.52,P.mid);g.addColorStop(1,P.low);c.fillStyle=g;c.fillRect(0,0,W,H);
  // 태양/광원
  const sunX=ai===0?W*0.78:(ai===1?W*0.5:W*0.3), sunY=ai===0?H*0.16:(ai===1?H*0.62:H*0.24), sunR=ai===1?58:44;
  if(ai===0){const sg=c.createRadialGradient(sunX,sunY,4,sunX,sunY,sunR*3.4);sg.addColorStop(0,rgba(P.sun,.95));sg.addColorStop(0.18,rgba(P.sun,.55));sg.addColorStop(0.5,rgba(P.sun,.16));sg.addColorStop(1,rgba(P.sun,0));c.fillStyle=sg;c.fillRect(0,0,W,H);}
  if(ai===1){const sg=c.createRadialGradient(sunX,sunY,6,sunX,sunY,150);sg.addColorStop(0,rgba(P.sun,1));sg.addColorStop(0.16,rgba(P.sun,.75));sg.addColorStop(0.45,rgba(P.low,.36));sg.addColorStop(1,rgba(P.low,0));c.fillStyle=sg;c.fillRect(0,0,W,H);
   c.fillStyle=rgba(P.sun,.92);c.beginPath();c.arc(sunX,sunY,40,0,TAU);c.fill();}
  if(ai===2){const sg=c.createRadialGradient(sunX,sunY,4,sunX,sunY,120);sg.addColorStop(0,rgba(P.sun,.34));sg.addColorStop(1,rgba(P.sun,0));c.fillStyle=sg;c.fillRect(0,0,W,H);}

  if(ai===0){ // 하늘 항구 — 맑은 하늘 · 구름 바다 · 항구 탑과 풍선 실루엣
   // 먼 구름 바다 (아래)
   for(let i=0;i<24;i++){const x=r()*W,y=H*0.74+r()*H*0.24,rr=24+r()*40;c.fillStyle=rgba(P.cloud,.24+r()*.22);c.beginPath();c.ellipse(x,y,rr*1.6,rr*.55,0,0,TAU);c.fill();}
   // 먼 항구 실루엣 (아래쪽)
   c.save();c.globalAlpha=.42;c.fillStyle=P.far;
   const baseY=H*0.86;for(let i=0;i<9;i++){const bx=r()*W,bw=14+r()*26,bh=30+r()*90;c.fillRect(bx,baseY-bh,bw,bh+60);
    if(r()<.6){c.beginPath();c.arc(bx+bw/2,baseY-bh-16,13+r()*6,0,TAU);c.fill();}}
   c.restore();
   // 먼 구름 띠
   for(let i=0;i<7;i++){const cx=r()*W,cy=H*(0.12+r()*0.5),cl=GameArt.cloud(20+ai*10+i,P.cloud,P.cloudSh);const sc=0.5+r()*0.9;c.globalAlpha=.42+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
   // 햇살 빛줄기 (정적)
   c.save();c.globalCompositeOperation='lighter';for(let i=0;i<6;i++){const x0=sunX-30+i*14;c.globalAlpha=.03+r()*.018;c.fillStyle=P.sun;c.beginPath();c.moveTo(x0,H*0.12);c.lineTo(x0+18,H*0.12);c.lineTo(x0-120+i*44,H);c.lineTo(x0-170+i*44,H);c.closePath();c.fill();}c.restore();
  }else if(ai===1){ // 증기 협곡 — 노을 · 절벽 · 증기
   // 노을 구름 띠
   for(let i=0;i<9;i++){const cx=r()*W,cy=H*(0.08+r()*0.5),cl=GameArt.cloud(60+i,P.cloud,P.cloudSh);const sc=0.55+r()*1.0;c.globalAlpha=.5+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
   // 원경 협곡 절벽 (좌우 벽 · 굽이치는 절벽선)
   const cliff=(side,scale,alpha,col)=>{c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();
    const n=16;const edge=(y)=>{const k=y/H;return W*(0.13+0.08*Math.sin(y*0.011+side*1.3)+0.045*Math.sin(y*0.033+side*0.7)+k*0.04)*scale;};
    if(side<0){c.moveTo(0,0);for(let i=0;i<=n;i++){const y=H*i/n;c.lineTo(edge(y),y);}c.lineTo(0,H);}
    else{c.moveTo(W,0);for(let i=0;i<=n;i++){const y=H*i/n;c.lineTo(W-edge(y),y);}c.lineTo(W,H);}
    c.closePath();c.fill();c.restore();};
   cliff(-1,1.32,0.32,P.far);cliff(1,1.32,0.32,P.far);
   cliff(-1,1.0,0.85,mix(P.far,P.ink,0.5));cliff(1,1.0,0.85,mix(P.far,P.ink,0.5));
   // 절벽 층리 붓질
   c.save();for(let i=0;i<34;i++){const sd=r()<.5?-1:1;const x=sd<0?r()*W*0.2:W-r()*W*0.2,y=r()*H;c.globalAlpha=.12+r()*.12;c.strokeStyle=r()<.5?P.low:mix(P.far,P.ink,.3);c.lineWidth=1.5+r()*2;c.beginPath();c.moveTo(x,y);c.lineTo(x+sd*22,y+8+r()*20);c.stroke();}c.restore();
   // 협곡의 보일러 탑 실루엣 (아래)
   c.save();c.globalAlpha=.6;c.fillStyle=mix(P.ink,P.far,.3);for(let i=0;i<5;i++){const bx=W*0.3+i*W*0.09,bw=16+r()*12,bh=46+r()*70;c.fillRect(bx,H-bh-40,bw,bh+60);c.fillStyle=P.accent;c.globalAlpha=.35;c.fillRect(bx+4,H-bh-18,bw-8,8);c.fillStyle=mix(P.ink,P.far,.3);c.globalAlpha=.6;}c.restore();
  }else{ // 철의 구름 — 폭풍 · 거대 구름 · 번개 · 함대 실루엣
   // 거대한 뇌운 층
   for(let i=0;i<16;i++){const cx=r()*W,cy=H*(0.06+r()*0.62),cl=GameArt.cloud(80+i,P.cloud,P.cloudSh);const sc=0.9+r()*1.7;c.globalAlpha=.62+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
   // 구름 사이 심장의 빛
   const hx=W*0.5,hy=H*0.34;const hg=c.createRadialGradient(hx,hy,2,hx,hy,130);hg.addColorStop(0,'rgba(255,150,110,.55)');hg.addColorStop(0.3,'rgba(255,120,90,.22)');hg.addColorStop(1,'rgba(255,120,90,0)');c.fillStyle=hg;c.fillRect(0,0,W,H);
   // 먼 철갑 함대 실루엣
   c.save();c.globalAlpha=.6;c.fillStyle=P.ink;for(let i=0;i<6;i++){const bx=r()*W,by=H*(0.55+r()*0.3),bw=26+r()*36;c.beginPath();c.ellipse(bx,by,bw,bw*0.26,0,0,TAU);c.fill();c.fillRect(bx-bw*0.55,by+bw*0.24,bw*1.1,3);c.fillRect(bx-2,by+bw*0.24,4,bw*0.2);c.beginPath();c.moveTo(bx-bw,by);c.lineTo(bx-bw-10,by-7);c.lineTo(bx-bw,by+5);c.closePath();c.fill();}c.restore();
  }
  // 유화 붓질 오버레이 + 하프톤
  GameArt.oilOverlay(c,W,H,ai===2?0.5:0.6);
  GameArt.halftoneFill(c,W,H,0.07);
  c.save();c.globalCompositeOperation='soft-light';const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'rgba(255,255,255,.16)');gr.addColorStop(1,'rgba(0,0,0,.22)');c.fillStyle=gr;c.fillRect(0,0,W,H);c.restore();
  this._cache=this._cache||{};this._cache[key]=b;return b;
 }
};

/* =====================================================================
   GameSprites — 엠버 · 적 · 보스 · 탄환 (Canvas 2D 벡터 드로잉)
   ===================================================================== */
const GameSprites={
 palette:{top:'#144f93',mid:'#5fb0e6',low:'#ffe6bd',sun:'#fff3c4',cloud:'#fff7ea',cloudSh:'#9db9d6',brass:'#cf8c2c',ink:'#2a1d14',accent:'#ffcf6a',haze:'#bfe0f7',far:'#7fa6cf'},

 /* ── 벌룬 와이번 엠버 (플레이어) ── */
 balloonWyvern(c,x,y,t,k,opt){
  opt=opt||{};const K=k||1;
  c.save();c.translate(x,y);c.scale(K,K);
  const flap=Math.sin(t*6.5)*10;
  if(opt.glow!==false) drawGlow(c,0,-26,70,'#ffd27a',0.22+Math.sin(t*3)*0.04);
  // 꼬리 깃발 (2가닥)
  for(let i=0;i<2;i++){const col=i?'#ffcf6a':'#e8674a';c.save();c.strokeStyle=col;c.lineCap='round';c.lineWidth=4.2-i*1.2;c.beginPath();c.moveTo(0,7);
   for(let s=1;s<=5;s++){const px=Math.sin(t*5-s*0.9+i*1.4)*(1.5+s*1.9);const py=7+s*7;c.lineTo(px,py);}c.stroke();c.restore();}
  // 날갯짓 관절 (좌우)
  const wing=sgn=>{c.save();c.scale(sgn,1);
   const ex=-36,ey=-16+flap,tx=-62,ty=2+flap*1.5;
   const g=c.createLinearGradient(-12,-10,-60,6);g.addColorStop(0,'#f2a23b');g.addColorStop(0.55,'#d9702e');g.addColorStop(1,'#9c3a2a');
   c.fillStyle=g;c.strokeStyle='#3a1d12';c.lineWidth=2;
   c.beginPath();c.moveTo(-13,-8);c.quadraticCurveTo(ex-6,ey-16,ex,ey);c.quadraticCurveTo(-46,ey+4,tx,ty);c.quadraticCurveTo(-38,4+flap*0.5,-13,4);c.closePath();c.fill();c.stroke();
   c.strokeStyle='rgba(58,29,18,.6)';c.lineWidth=1.2;
   for(let i=0;i<3;i++){c.beginPath();c.moveTo(-13,-6);c.lineTo(ex-i*7,ey+2+i*3);c.stroke();}
   c.fillStyle='#ffe08a';c.beginPath();c.arc(ex,ey,2.6,0,TAU);c.fill();
   c.restore();};
  wing(-1);wing(1);
  // 풍선 껍질 (금빛 라디얼 그라디언트)
  const eg=c.createRadialGradient(-10,-44,4,0,-24,42);eg.addColorStop(0,'#fff3c0');eg.addColorStop(0.35,'#ffc94f');eg.addColorStop(0.75,'#e8832e');eg.addColorStop(1,'#9c3a22');
  c.fillStyle=eg;c.strokeStyle='#3a1d12';c.lineWidth=2.2;
  c.beginPath();c.ellipse(0,-24,30,36,0,0,TAU);c.fill();c.stroke();
  c.save();c.beginPath();c.ellipse(0,-24,30,36,0,0,TAU);c.clip();
  c.strokeStyle='rgba(120,48,20,.5)';c.lineWidth=1.4;
  for(let i=-2;i<=2;i++){c.beginPath();c.ellipse(i*11,-24,7,36,0,0,TAU);c.stroke();}
  c.fillStyle='rgba(232,103,74,.32)';c.beginPath();c.ellipse(0,-24,8,36,0,0,TAU);c.fill();
  c.fillStyle='rgba(255,250,225,.55)';c.beginPath();c.ellipse(-11,-40,5,11,-.4,0,TAU);c.fill();
  c.restore();
  // 황동 밴드
  c.fillStyle='#cf8c2c';c.strokeStyle='#3a1d12';c.lineWidth=2;c.beginPath();c.roundRect(-13,-2,26,9,3);c.fill();c.stroke();
  for(let i=-1;i<=1;i++){c.fillStyle='#ffe08a';c.beginPath();c.arc(i*8,-8+Math.sin(t*7+i)*0.6,1.8,0,TAU);c.fill();}
  // 버너 화염
  const fl=6+Math.sin(t*22)*3+Math.sin(t*13)*2;
  c.save();c.globalCompositeOperation='lighter';const fg=c.createLinearGradient(0,3,0,3+fl*2.2);fg.addColorStop(0,'rgba(255,240,170,.95)');fg.addColorStop(0.5,'rgba(255,150,60,.75)');fg.addColorStop(1,'rgba(255,90,40,0)');
  c.fillStyle=fg;c.beginPath();c.moveTo(-5,3);c.quadraticCurveTo(0,3+fl*2.4,0,3+fl*2.4);c.quadraticCurveTo(5,3+fl*2,5,3);c.closePath();c.fill();c.restore();
  // 바구니 + 밧줄
  c.strokeStyle='rgba(42,29,18,.6)';c.lineWidth=1;c.beginPath();c.moveTo(-12,2);c.lineTo(-5,10);c.moveTo(12,2);c.lineTo(5,10);c.stroke();
  c.fillStyle='#7a4a22';c.strokeStyle='#2a1712';c.lineWidth=1.6;c.beginPath();c.roundRect(-6,9,12,10,2);c.fill();c.stroke();
  // 와이번 머리 (위 정면)
  c.save();c.translate(1,-52);c.rotate(-0.06);
  c.fillStyle='#e8933a';c.strokeStyle='#3a1d12';c.lineWidth=2;
  c.beginPath();c.moveTo(-8,-8);c.quadraticCurveTo(-17,-21,-6,-14);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(8,-8);c.quadraticCurveTo(17,-21,6,-14);c.closePath();c.fill();c.stroke();
  c.beginPath();c.ellipse(0,-10,11,10,0,0,TAU);c.fill();c.stroke();
  c.beginPath();c.ellipse(0,-19,6.5,5.5,0,0,TAU);c.fill();c.stroke();
  c.fillStyle='#ffe08a';c.beginPath();c.arc(0,-23,1.4,0,TAU);c.fill();
  drawGlow(c,0,-11,8,'#fff3a0',0.85);c.fillStyle='#fffbe0';c.beginPath();c.ellipse(0,-11,2.6,2,0,0,TAU);c.fill();c.fillStyle='#3a1d12';c.beginPath();c.arc(0,-11,1.1,0,TAU);c.fill();
  c.restore();
  // 프로펠러 잔상
  for(const sgn of [-1,1]){c.save();c.translate(sgn*20,-5);c.globalAlpha=0.5+0.2*Math.sin(t*30+sgn);c.strokeStyle='#ffe6a8';c.lineWidth=2.2;c.beginPath();c.ellipse(0,0,7,2.2,0,0,TAU);c.stroke();c.restore();}
  c.restore();
 },

 /* ── 증기 드론 ── */
 drone(c,x,y,t,hit){
  const P=this.palette;c.save();c.translate(x,y);
  const bob=Math.sin(t*3)*1.5;
  // 프로펠러
  c.save();c.translate(0,-13+bob);c.strokeStyle='rgba(255,240,200,.65)';c.lineWidth=2;c.beginPath();c.ellipse(0,0,13,2.4,0,0,TAU);c.stroke();c.restore();
  c.fillStyle='#6b4a26';c.fillRect(-1.5,-12+bob,3,5);
  // 황동 구체
  const g=c.createRadialGradient(-3,-3+bob,1,0,bob,12);g.addColorStop(0,'#ffe2a0');g.addColorStop(0.5,'#cf8c2c');g.addColorStop(1,'#5a3a1c');
  c.fillStyle=g;c.strokeStyle=P.ink;c.lineWidth=1.8;c.beginPath();c.arc(0,bob,11,0,TAU);c.fill();c.stroke();
  c.strokeStyle='rgba(42,29,18,.5)';c.lineWidth=1;c.beginPath();c.ellipse(0,bob,11,4.5,0,0,TAU);c.stroke();
  // 붉은 눈
  drawGlow(c,0,bob,9,'#ff6b4a',0.8);c.fillStyle='#ffd0b0';c.beginPath();c.arc(0,bob,3,0,TAU);c.fill();c.fillStyle='#7a1a10';c.beginPath();c.arc(0,bob,1.5,0,TAU);c.fill();
  // 작은 날개
  c.fillStyle='#8a5a30';c.beginPath();c.moveTo(-10,bob);c.lineTo(-19,bob-4+Math.sin(t*20)*1.5);c.lineTo(-10,bob+3);c.closePath();c.fill();
  c.beginPath();c.moveTo(10,bob);c.lineTo(19,bob-4-Math.sin(t*20)*1.5);c.lineTo(10,bob+3);c.closePath();c.fill();
  if(hit>0){c.fillStyle='rgba(255,255,255,'+(hit*7)+')';c.beginPath();c.arc(0,bob,12,0,TAU);c.fill();}
  c.restore();
 },

 /* ── 포격 비행정 ── */
 gunship(c,x,y,t,hit){
  const P=this.palette;c.save();c.translate(x,y);
  // 프로펠러 잔상 (뒤)
  c.strokeStyle='rgba(255,230,170,.45)';c.lineWidth=2.4;c.beginPath();c.ellipse(0,4,26,3,0,0,TAU);c.stroke();
  // 선체
  const g=c.createLinearGradient(0,-14,0,12);g.addColorStop(0,'#9fb0cf');g.addColorStop(0.5,'#5c6d92');g.addColorStop(1,'#2d3856');
  c.fillStyle=g;c.strokeStyle=P.ink;c.lineWidth=2;
  c.beginPath();c.moveTo(-26,-2);c.quadraticCurveTo(-14,-14,6,-12);c.quadraticCurveTo(24,-10,27,0);c.quadraticCurveTo(22,10,4,11);c.quadraticCurveTo(-16,12,-26,-2);c.closePath();c.fill();c.stroke();
  // 상부 포탑
  c.fillStyle='#7a4a26';c.beginPath();c.roundRect(-6,-19,13,9,3);c.fill();c.stroke();
  c.fillStyle='#cf8c2c';c.beginPath();c.roundRect(5,-17,12,4,2);c.fill();c.stroke();
  // 창문 불빛
  for(let i=0;i<3;i++){c.fillStyle='#ffcf6a';c.globalAlpha=.7+Math.sin(t*5+i)*0.25;c.beginPath();c.arc(-13+i*9,0,2,0,TAU);c.fill();}
  c.globalAlpha=1;
  // 선수 붉은 등
  drawGlow(c,23,0,7,'#ff6b4a',0.7);
  c.fillStyle='#ffb090';c.beginPath();c.arc(23,0,2.2,0,TAU);c.fill();
  // 꼬리 날개
  c.fillStyle='#3a4a6c';c.beginPath();c.moveTo(-22,-2);c.lineTo(-31,-10);c.lineTo(-25,4);c.closePath();c.fill();c.stroke();
  if(hit>0){c.fillStyle='rgba(255,255,255,'+(hit*6)+')';c.beginPath();c.ellipse(0,-2,27,14,0,0,TAU);c.fill();}
  c.restore();
 },

 /* ── 보스 1: 해적 제독 모르간 (붉은 돛의 기함 「붉은 갈퀴」) ── */
 morgan(c,x,y,t,k,hpRatio){
  const K=k||1;c.save();c.translate(x,y);c.scale(K,K);
  const rage=hpRatio!==undefined&&hpRatio<0.5;
  // 기함 풍선 (붉은 돛)
  const bg=c.createLinearGradient(0,-52,0,0);bg.addColorStop(0,'#e8533f');bg.addColorStop(0.55,'#a52a2a');bg.addColorStop(1,'#54161c');
  c.fillStyle=bg;c.strokeStyle='#2a1012';c.lineWidth=2.4;
  c.beginPath();c.ellipse(0,-30,52,24,0,0,TAU);c.fill();c.stroke();
  // 금장 띠 + 삼각모 문장
  c.strokeStyle='rgba(255,207,106,.75)';c.lineWidth=2;
  c.beginPath();c.ellipse(0,-30,52,10,0,0,TAU);c.stroke();
  c.fillStyle='#ffcf6a';c.beginPath();c.moveTo(-14,-30);c.lineTo(-6,-42);c.lineTo(0,-34);c.lineTo(6,-42);c.lineTo(14,-30);c.lineTo(8,-29);c.lineTo(-8,-29);c.closePath();c.fill();
  // 돛 골격
  c.strokeStyle='rgba(42,16,18,.55)';c.lineWidth=1.4;for(let i=-2;i<=2;i++){c.beginPath();c.ellipse(i*16,-30,9,24,0,0,TAU);c.stroke();}
  // 선체
  const hg=c.createLinearGradient(0,-6,0,22);hg.addColorStop(0,'#8a6a4a');hg.addColorStop(1,'#3a2418');
  c.fillStyle=hg;c.beginPath();c.moveTo(-56,2);c.quadraticCurveTo(-30,20,0,20);c.quadraticCurveTo(34,20,58,0);c.quadraticCurveTo(30,8,0,8);c.quadraticCurveTo(-28,8,-56,2);c.closePath();c.fill();c.strokeStyle='#2a1012';c.lineWidth=2.4;c.stroke();
  // 대포 3문
  for(let i=-1;i<=1;i++){c.fillStyle='#2a1a14';c.beginPath();c.roundRect(i*20-4,10,8,12,2);c.fill();c.stroke();
   if(rage){drawGlow(c,i*20,20,10,'#ff7a3c',0.6+0.3*Math.sin(t*9+i));}}
  // 선수 포탑 + 눈
  c.fillStyle='#cf8c2c';c.beginPath();c.roundRect(-8,-10,16,12,4);c.fill();c.stroke();
  drawGlow(c,0,-4,16,rage?'#ff5a3c':'#ffcf6a',0.85);
  c.fillStyle='#fff3d0';c.beginPath();c.arc(0,-4,4.2,0,TAU);c.fill();c.fillStyle='#54161c';c.beginPath();c.arc(0,-4,2,0,TAU);c.fill();
  // 붉은 깃발
  c.strokeStyle='#2a1012';c.lineWidth=2;c.beginPath();c.moveTo(0,-54);c.lineTo(0,-70);c.stroke();
  c.fillStyle='#e8533f';c.beginPath();c.moveTo(0,-70);c.quadraticCurveTo(16,-66+Math.sin(t*5)*3,30,-64);c.quadraticCurveTo(14,-58,0,-60);c.closePath();c.fill();
  if(rage) drawGlow(c,0,-28,80,'#ff5a3c',0.18+0.08*Math.sin(t*6));
  c.restore();
 },

 /* ── 보스 2: 증기 거신 보일러스 ── */
 boilerus(c,x,y,t,k,hpRatio){
  const K=k||1;c.save();c.translate(x,y);c.scale(K,K);
  const rage=hpRatio!==undefined&&hpRatio<0.5;
  // 증기 배출
  for(let i=0;i<2;i++){const px=(i?34:-34),py=-34;for(let j=0;j<3;j++){const ph=(t*0.9+j*0.33+i*0.5)%1;c.fillStyle='rgba(255,220,190,'+(0.35*(1-ph))+')';c.beginPath();c.arc(px+Math.sin(ph*6+i)*8,py-ph*36,5+ph*10,0,TAU);c.fill();}}
  // 몸통 (거대 보일러)
  const g=c.createLinearGradient(0,-46,0,36);g.addColorStop(0,'#8a97ad');g.addColorStop(0.4,'#4a5568');g.addColorStop(1,'#222a3a');
  c.fillStyle=g;c.strokeStyle='#161a24';c.lineWidth=2.6;
  c.beginPath();c.roundRect(-42,-40,84,70,20);c.fill();c.stroke();
  // 어깨 피스톤
  c.fillStyle='#5a667a';c.beginPath();c.roundRect(-58,-34,20,28,6);c.fill();c.stroke();c.beginPath();c.roundRect(38,-34,20,28,6);c.fill();c.stroke();
  // 리벳
  c.fillStyle='#b8c2d4';for(let i=0;i<7;i++){c.beginPath();c.arc(-36+i*12,-36,2,0,TAU);c.fill();}
  // 두 눈 (압력계)
  for(const sx of [-1,1]){drawGlow(c,sx*18,-22,16,rage?'#ff5a2a':'#ffb14a',0.85);c.fillStyle='#1a1f2a';c.beginPath();c.arc(sx*18,-22,9,0,TAU);c.fill();c.fillStyle=rage?'#ff8a4a':'#ffd27a';c.beginPath();c.arc(sx*18,-22,5.5,0,TAU);c.fill();c.fillStyle='#1a1f2a';c.beginPath();c.arc(sx*18+Math.sin(t*3)*1.5,-22,2.2,0,TAU);c.fill();}
  // 용광로 입
  c.fillStyle='#140c08';c.beginPath();c.moveTo(-22,2);c.quadraticCurveTo(0,-10,22,2);c.lineTo(22,20);c.lineTo(-22,20);c.closePath();c.fill();
  c.save();c.globalCompositeOperation='lighter';
  const fg=c.createLinearGradient(0,18,0,-2);fg.addColorStop(0,'rgba(255,240,170,.95)');fg.addColorStop(0.5,'rgba(255,140,50,'+(0.75+Math.sin(t*11)*0.1)+')');fg.addColorStop(1,'rgba(255,80,30,0.15)');
  c.fillStyle=fg;c.beginPath();c.moveTo(-18,19);c.quadraticCurveTo(0,2+Math.sin(t*9)*2,18,19);c.closePath();c.fill();
  c.restore();
  // 굴뚝
  c.fillStyle='#3a4354';c.fillRect(-10,-52,20,14);c.strokeStyle='#161a24';c.strokeRect(-10,-52,20,14);
  if(rage) drawGlow(c,0,8,64,'#ff7a2a',0.16+0.06*Math.sin(t*7));
  c.restore();
 },

 /* ── 보스 3: 하늘의 심장 아우렐 ── */
 aurel(c,x,y,t,k,hpRatio){
  const K=k||1;c.save();c.translate(x,y);c.scale(K,K);
  const beat=0.5+0.5*Math.sin(t*4.2), rage=hpRatio!==undefined&&hpRatio<0.5;
  // 바깥 톱니 링
  c.save();c.rotate(t*0.35);c.fillStyle='#2a3a5c';c.strokeStyle='#0a1224';c.lineWidth=2;
  c.beginPath();c.arc(0,0,56,0,TAU);c.fill();c.stroke();
  for(let i=0;i<16;i++){const a=i/16*TAU;c.save();c.rotate(a);c.fillStyle='#46567a';c.beginPath();c.roundRect(-5,-64,10,14,3);c.fill();c.stroke();c.restore();}
  c.restore();
  // 안쪽 금빛 링
  c.strokeStyle='rgba(255,225,160,'+(0.6+beat*0.4)+')';c.lineWidth=3;c.beginPath();c.arc(0,0,40,0,TAU);c.stroke();
  // 심장 코어
  drawGlow(c,0,0,66,'#ffb14a',0.30+beat*0.25);
  const cg=c.createRadialGradient(-6,-8,2,0,0,30);cg.addColorStop(0,'#fffbe6');cg.addColorStop(0.35,rage?'#ff9a5a':'#ffd166');cg.addColorStop(0.75,'#e0702e');cg.addColorStop(1,'#7a2a1a');
  c.fillStyle=cg;c.beginPath();c.arc(0,0,26+beat*2.5,0,TAU);c.fill();
  // 선단장의 실루엣 (어깨·모자)
  c.fillStyle='rgba(20,26,44,.82)';c.beginPath();c.moveTo(-18,22);c.quadraticCurveTo(-14,2,-6,-4);c.lineTo(6,-4);c.quadraticCurveTo(14,2,18,22);c.closePath();c.fill();
  c.beginPath();c.ellipse(0,-10,8,9,0,0,TAU);c.fill();c.beginPath();c.moveTo(-12,-14);c.lineTo(0,-24);c.lineTo(12,-14);c.closePath();c.fill();
  // 눈 (금빛)
  drawGlow(c,-3,-10,6,'#ffe9b0',0.9);drawGlow(c,3,-10,6,'#ffe9b0',0.9);
  // 회전하는 황금 궤도
  for(let i=0;i<2;i++){c.save();c.rotate(t*(i?0.9:-0.7));c.strokeStyle='rgba(255,225,170,'+(0.45+i*0.15)+')';c.lineWidth=2;c.beginPath();c.ellipse(0,0,70,22,i*0.9,0,TAU);c.stroke();c.restore();}
  // 번개 파편
  c.strokeStyle='rgba(160,220,255,'+(0.35+beat*0.3)+')';c.lineWidth=1.6;
  for(let i=0;i<3;i++){const a=t*(0.8+i*0.3)+i*2.1;c.beginPath();c.moveTo(Math.cos(a)*58,Math.sin(a)*58);c.lineTo(Math.cos(a+0.2)*46,Math.sin(a+0.2)*46);c.stroke();}
  c.restore();
 },

 /* ── 탄환 ── */
 bullet(c,s){
  if(s.kind===0){ // 기관포 예광탄
   const px=s.px===undefined?s.x:s.px, py=s.py===undefined?s.y+8:s.py;
   c.save();c.globalCompositeOperation='lighter';
   const g=c.createLinearGradient(px,py,s.x,s.y);g.addColorStop(0,'rgba(255,200,90,0)');g.addColorStop(1,'rgba(255,245,200,.95)');
   c.strokeStyle=g;c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(px,py);c.lineTo(s.x,s.y);c.stroke();
   c.strokeStyle='rgba(255,255,240,.95)';c.lineWidth=1.2;c.beginPath();c.moveTo((px+s.x)/2,(py+s.y)/2);c.lineTo(s.x,s.y);c.stroke();
   c.restore();drawGlow(c,s.x,s.y,10,'#ffe08a',0.85);
  }else if(s.kind===1){ // 화염탄
   drawGlow(c,s.x,s.y,26,'#ff8a3c',0.85);
   const g=c.createRadialGradient(s.x-2,s.y-2,1,s.x,s.y,8);g.addColorStop(0,'#fff6d0');g.addColorStop(0.4,'#ffb14a');g.addColorStop(1,'rgba(220,70,20,.1)');
   c.fillStyle=g;c.beginPath();c.arc(s.x,s.y,8+Math.sin(s.life*20)*1.2,0,TAU);c.fill();
  }else{ // 전격뢰
   const px=s.px===undefined?s.x:s.px, py=s.py===undefined?s.y+10:s.py;
   c.save();c.globalCompositeOperation='lighter';
   for(let pass=0;pass<2;pass++){
    c.strokeStyle=pass?'rgba(255,255,255,.95)':'rgba(110,210,255,.55)';c.lineWidth=pass?1.4:4;c.beginPath();c.moveTo(px,py);
    const n=4;for(let i=1;i<=n;i++){const k=i/n, jx=(i===n)?0:(Math.random()-0.5)*9, jy=(i===n)?0:(Math.random()-0.5)*9;c.lineTo(px+(s.x-px)*k+jx,py+(s.y-py)*k+jy);}
    c.stroke();
   }
   c.restore();drawGlow(c,s.x,s.y,12,'#8fe4ff',0.9);
  }
 },
 enemyShot(c,b){
  const px=b.px===undefined?b.x:b.px, py=b.py===undefined?b.y:b.py;
  c.save();c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,110,70,.45)';c.lineWidth=3;c.lineCap='round';c.beginPath();c.moveTo(px,py);c.lineTo(b.x,b.y);c.stroke();c.restore();
  drawGlow(c,b.x,b.y,14,'#ff6b4a',0.85);
  c.fillStyle='#ffd0b0';c.beginPath();c.arc(b.x,b.y,3.4,0,TAU);c.fill();
  c.fillStyle='#c8362f';c.beginPath();c.arc(b.x,b.y,1.8,0,TAU);c.fill();
 }
};

/* =====================================================================
   GameFX — 파티클 · 폭발 · 연기 · 번개 아크 · 링 · 플래시 · 플로터
   ===================================================================== */
const GameFX={
 parts:[], texts:[], rings:[], arcs:[], max:420,
 clear(){this.parts=[];this.texts=[];this.rings=[];this.arcs=[];},
 burst(x,y,col,n,sp){n=n||10;sp=sp||150;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=sp*(0.3+Math.random()*0.9);
  if(this.parts.length>this.max)this.parts.shift();
  this.parts.push({type:'spark',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.35+Math.random()*0.45,max:0.8,size:1.6+Math.random()*2.4,col,drag:2.4});}},
 ember(x,y,vx,vy,col,life,size){if(this.parts.length>this.max)this.parts.shift();this.parts.push({type:'spark',x,y,vx:vx||0,vy:vy||0,life:life||0.5,max:life||0.5,size:size||2,col:col||'#ffb14a',drag:1.2});},
 smoke(x,y,col,size,vy){if(this.parts.length>this.max)this.parts.shift();this.parts.push({type:'smoke',x,y,vx:(Math.random()-0.5)*18,vy:vy===undefined?-26-Math.random()*18:-vy,life:0.9+Math.random()*0.6,max:1.5,size:size||8,col:col||'#3a3a4a',drag:1.6});},
 debris(x,y,col,n){n=n||6;for(let i=0;i<n;i++){const a=Math.random()*TAU,s=60+Math.random()*160;if(this.parts.length>this.max)this.parts.shift();
  this.parts.push({type:'debris',x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,life:0.6+Math.random()*0.5,max:1.1,size:2+Math.random()*3,col,rot:Math.random()*6,vr:(Math.random()-0.5)*14,grav:220});}},
 ring(x,y,r,col,lw,life){this.rings.push({x,y,r,col,lw:lw||3,life:life||0.4,max:life||0.4});},
 flash(x,y,r,col,a){this.rings.push({x,y,r,col,lw:0,life:0.16,max:0.16,flash:true,alpha:a===undefined?0.7:a});},
 arc(x1,y1,x2,y2,col){this.arcs.push({x1,y1,x2,y2,col:col||'#8fe4ff',life:0.18,max:0.18});},
 text(x,y,s,col){this.texts.push({x,y,s,col:col||'#ffe08a',life:1,max:1});},
 wave(x,y,r,col){this.rings.push({x,y,r,col,lw:5,life:0.5,max:0.5});},
 update(dt){
  for(const p of this.parts){const dr=Math.max(0,1-(p.drag||0)*dt);p.vx*=dr;p.vy*=dr;if(p.grav)p.vy+=p.grav*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.rot!==undefined)p.rot+=p.vr*dt;p.life-=dt;}
  if(this.parts.length>this.max)this.parts.splice(0,this.parts.length-this.max);
  this.parts=this.parts.filter(p=>p.life>0);
  for(const t of this.texts){t.y-=34*dt;t.life-=dt;}
  this.texts=this.texts.filter(t=>t.life>0);
  for(const r of this.rings)r.life-=dt;
  this.rings=this.rings.filter(r=>r.life>0);
  for(const a of this.arcs)a.life-=dt;
  this.arcs=this.arcs.filter(a=>a.life>0);
 },
 draw(c){
  // 링 · 플래시 (가산)
  c.save();c.globalCompositeOperation='lighter';
  for(const r of this.rings){const k=r.life/r.max;
   if(r.flash){drawGlow(c,r.x,r.y,r.r*(1.3-k*0.5),r.col,r.alpha*k);}
   else if(r.lw>0){c.globalAlpha=k;c.strokeStyle=r.col;c.lineWidth=r.lw*k+0.6;c.beginPath();c.arc(r.x,r.y,r.r*(1.15-k*0.5),0,TAU);c.stroke();c.globalAlpha=1;}
   else {drawGlow(c,r.x,r.y,r.r*(1.2-k),r.col,0.55*k);}
  }
  // 전격 아크
  for(const a of this.arcs){const k=a.life/a.max;c.globalAlpha=k;c.strokeStyle=a.col;c.lineWidth=2.4;c.beginPath();c.moveTo(a.x1,a.y1);
   const n=5;for(let i=1;i<=n;i++){const t=i/n;c.lineTo(a.x1+(a.x2-a.x1)*t+(i<n?(Math.random()-0.5)*14:0),a.y1+(a.y2-a.y1)*t+(i<n?(Math.random()-0.5)*14:0));}c.stroke();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=1;c.stroke();}
  c.globalAlpha=1;
  // 스파크
  for(const p of this.parts){if(p.type!=='spark')continue;const k=Math.max(0,p.life/p.max);drawGlow(c,p.x,p.y,p.size*4.2,p.col,k*0.85);c.fillStyle='#fffbe8';c.globalAlpha=k;c.beginPath();c.arc(p.x,p.y,p.size*k,0,TAU);c.fill();}
  c.restore();
  // 연기 (일반 합성)
  for(const p of this.parts){if(p.type!=='smoke')continue;const k=Math.max(0,p.life/p.max);c.save();c.globalAlpha=k*0.42;c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1.6-k*0.7),0,TAU);c.fill();c.restore();}
  // 파편
  for(const p of this.parts){if(p.type!=='debris')continue;const k=Math.max(0,p.life/p.max);c.save();c.globalAlpha=Math.min(1,k*1.6);c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle=p.col;c.fillRect(-p.size/2,-p.size/2,p.size,p.size*0.7);c.restore();}
  // 플로터 텍스트
  c.save();c.font='900 14px system-ui,sans-serif';c.textAlign='center';
  for(const t of this.texts){c.globalAlpha=Math.min(1,t.life*1.6);c.strokeStyle='rgba(20,12,8,.75)';c.lineWidth=3;c.strokeText(t.s,t.x,t.y);c.fillStyle=t.col;c.fillText(t.s,t.x,t.y);}
  c.restore();
 }
};

Sky.dyn={lightT:0,bolts:[],rain:null,steam:null,t:0};
Sky.resetDyn=function(ai){this.dyn={lightT:1.2+Math.random()*2,bolts:[],rain:null,steam:[],t:0,stars:null};
 if(ai===2){const r=seeded(5);this.dyn.rain=[];for(let i=0;i<70;i++)this.dyn.rain.push({x:r(),y:r(),sp:0.55+r()*0.5,len:8+r()*14});}
 if(ai===1){const r=seeded(9);this.dyn.steam=[];for(let i=0;i<8;i++)this.dyn.steam.push({x:W*(0.08+r()*0.84),ph:r(),sp:0.12+r()*0.12,sz:10+r()*16});}
};
Sky.drawDynamic=function(c,ai,t,dt){
 const P=this.palette(ai),d=this.dyn;d.t+=dt;
 if(ai===0){
  // 구름 패럴랙스 3레이어
  for(let L=0;L<3;L++){const sp=[7,14,24][L],sc=[1.15,0.85,0.6][L],al=[0.34,0.48,0.62][L];
   for(let i=0;i<3;i++){const cl=GameArt.cloud(20+i+L*7,P.cloud,P.cloudSh);const span=W+340;let x=((i*span/3+t*sp+L*90)%span)-170;const y=H*(0.12+0.22*L)+Math.sin(t*0.3+i+L)*8;
    c.save();c.globalAlpha=al;c.drawImage(cl,x-130*sc,y-65*sc,260*sc,130*sc);c.restore();}}
  // 햇살 일렁임
  c.save();c.globalCompositeOperation='lighter';const sx=W*0.78,sy=H*0.16;
  for(let i=0;i<5;i++){const a=0.035+0.025*Math.sin(t*0.8+i*1.3);c.globalAlpha=Math.max(0,a);c.fillStyle=P.sun;c.beginPath();c.moveTo(sx-20+i*10,sy);c.lineTo(sx-4+i*10,sy);c.lineTo(sx-150+i*52+Math.sin(t*0.4+i)*20,H);c.lineTo(sx-200+i*52,H);c.closePath();c.fill();}
  c.restore();
  // 먼 풍선 부유
  for(let i=0;i<4;i++){const bx=((i*W/4+t*5+40)%(W+80))-40,by=H*(0.28+0.1*i)+Math.sin(t*0.7+i)*10;c.save();c.globalAlpha=.5;c.fillStyle='#e8a05a';c.beginPath();c.ellipse(bx,by,7,9,0,0,TAU);c.fill();c.fillStyle='#7a4a22';c.fillRect(bx-1.5,by+9,3,4);c.restore();}
 }else if(ai===1){
  // 노을 구름
  for(let L=0;L<2;L++){const sp=[6,15][L],sc=[1.3,0.8][L],al=[0.36,0.5][L];
   for(let i=0;i<3;i++){const cl=GameArt.cloud(60+i+L*5,P.cloud,P.cloudSh);const span=W+340;let x=((i*span/3+t*sp+L*70)%span)-170;const y=H*(0.1+0.28*L)+Math.sin(t*0.4+i)*6;
    c.save();c.globalAlpha=al;c.drawImage(cl,x-130*sc,y-65*sc,260*sc,130*sc);c.restore();}}
  // 상승 증기 (동적)
  for(const s of d.steam){const ph=(s.ph+t*s.sp)%1;const y=H+20-ph*(H*0.92);const x=s.x+Math.sin(ph*9+s.ph*20)*14;GameArt.drawGlow(c,x,y,s.sz*(1.2+ph*2.2),'#ffe6cc',0.14*(1-ph));}
  // 태양 글로우 펄스
  drawGlow(c,W*0.5,H*0.62,170,'#ffb066',0.10+0.04*Math.sin(t*1.2));
 }else{
  // 폭풍 구름
  for(let L=0;L<2;L++){const sp=[10,22][L],sc=[1.5,1.0][L],al=[0.42,0.55][L];
   for(let i=0;i<3;i++){const cl=GameArt.cloud(80+i+L*4,P.cloud,P.cloudSh);const span=W+380;let x=((i*span/3+t*sp+L*60)%span)-190;const y=H*(0.08+0.3*L)+Math.sin(t*0.5+i)*10;
    c.save();c.globalAlpha=al;c.drawImage(cl,x-130*sc,y-65*sc,260*sc,130*sc);c.restore();}}
  // 번개
  d.lightT-=dt;
  if(d.lightT<=0){d.lightT=1.6+Math.random()*2.8;
   const x0=40+Math.random()*(W-80);const pts=[[x0,-10]];let x=x0,y=-10;while(y<H*0.62){y+=14+Math.random()*22;x+=(Math.random()-0.5)*36;pts.push([x,y]);}
   d.bolts.push({pts,life:0.22,max:0.22});G.flash=Math.max(G.flash,0.22);G.flashCol='#cfe4ff';}
  for(const b of d.bolts){const k=b.life/b.max;c.save();c.globalCompositeOperation='lighter';c.globalAlpha=k;
   for(let pass=0;pass<2;pass++){c.strokeStyle=pass?'rgba(255,255,255,.95)':'rgba(130,190,255,.55)';c.lineWidth=pass?1.6:5;c.beginPath();c.moveTo(b.pts[0][0],b.pts[0][1]);for(let i=1;i<b.pts.length;i++)c.lineTo(b.pts[i][0],b.pts[i][1]);c.stroke();}
   c.restore();b.life-=dt;}
  d.bolts=d.bolts.filter(b=>b.life>0);
  // 비
  if(d.rain){c.save();c.strokeStyle='rgba(170,205,255,.30)';c.lineWidth=1.2;c.beginPath();
   for(const r of d.rain){const y=((r.y+t*r.sp)%1)*H;const x=((r.x*W-t*40*r.sp)%W+W)%W;c.moveTo(x,y);c.lineTo(x-3,y+r.len);}c.stroke();c.restore();}
  // 심장의 빛 펄스
  drawGlow(c,W*0.5,H*0.34,120,'#ff9a6a',0.10+0.07*Math.sin(t*2.6));
 }
};

/* =====================================================================
   초상화 6인 × 감정 표정 10종 — 벡터 드로잉 (스토리 컷신용)
   하늘 · 엠버 · 톱니 · 모르간 · 보일러스 · 아우렐
   ===================================================================== */
const LINE='#2a1a12';
function el(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,TAU);}

/* ── 표준 인간형 눈 ── */
function stdEye(c,emo,cx,cy,sx,w,h,iris,sclera,glow){
 c.save();
 if(emo==='smile'||emo==='happy'){
  c.strokeStyle=LINE;c.lineWidth=3.4;c.lineCap='round';c.beginPath();
  if(emo==='happy'){c.moveTo(cx-w,cy+h*0.35);c.quadraticCurveTo(cx,cy-h*1.35,cx+w,cy+h*0.35);}
  else{c.moveTo(cx-w,cy+2);c.quadraticCurveTo(cx,cy-h*1.05,cx+w,cy+2);}
  c.stroke();
  if(emo==='happy'){c.strokeStyle='rgba(42,26,18,.45)';c.lineWidth=1.6;c.beginPath();c.moveTo(cx-w*0.7,cy+h*0.42);c.quadraticCurveTo(cx,cy-h*0.5,cx+w*0.7,cy+h*0.42);c.stroke();}
 }else if(emo==='cry'){
  c.strokeStyle=LINE;c.lineWidth=3.4;c.lineCap='round';c.beginPath();
  if(sx<0){c.moveTo(cx-w,cy-h*0.5);c.lineTo(cx+w*0.6,cy);c.lineTo(cx-w,cy+h*0.5);}
  else{c.moveTo(cx+w,cy-h*0.5);c.lineTo(cx-w*0.6,cy);c.lineTo(cx+w,cy+h*0.5);}
  c.stroke();
 }else{
  const eh=emo==='shock'?h*1.28:emo==='resolve'||emo==='angry'?h*0.8:emo==='sad'?h*0.86:emo==='corrupt'?h*0.92:emo==='smug'?h*0.98:h;
  const ew=emo==='shock'?w*1.1:w;
  c.fillStyle=sclera;el(c,cx,cy,ew,eh);c.fill();
  const ix=cx, iy=emo==='sad'?cy+eh*0.22:cy;
  const ir=Math.min(ew*0.64,eh*0.72)*(emo==='shock'?0.58:1);
  if(emo==='corrupt')drawGlow(c,cx,cy,ew*2.6,glow,0.95);
  c.fillStyle=emo==='corrupt'?glow:iris;c.beginPath();c.arc(ix,iy,ir,0,TAU);c.fill();
  c.fillStyle=emo==='corrupt'?'#fff6d0':'#1a100a';c.beginPath();c.arc(ix,iy,ir*0.52,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.92)';c.beginPath();c.arc(ix-ir*0.35,iy-ir*0.42,ir*0.3,0,TAU);c.fill();
  c.strokeStyle=LINE;c.lineWidth=2.8;c.lineCap='round';
  if(emo==='angry'){
   c.beginPath();c.moveTo(cx-sx*ew*1.05,cy-eh*0.08);c.lineTo(cx+sx*ew*1.05,cy-eh*0.82);c.stroke();
   c.beginPath();c.moveTo(cx-sx*ew*1.05,cy+eh*0.55);c.quadraticCurveTo(cx,cy+eh*1.04,cx+sx*ew*1.05,cy+eh*0.5);c.stroke();
  }else if(emo==='resolve'){
   c.beginPath();c.moveTo(cx-sx*ew*1.05,cy-eh*0.7);c.lineTo(cx+sx*ew*1.05,cy-eh*0.48);c.stroke();
  }else if(emo==='smug'){
   c.beginPath();c.moveTo(cx-ew*1.05,cy-eh*0.12);c.lineTo(cx+ew*1.05,cy-eh*0.12);c.stroke();
  }else if(emo==='sad'){
   c.beginPath();c.moveTo(cx-ew*1.05,cy-eh*0.58);c.lineTo(cx+ew*1.05,cy-eh*0.38);c.stroke();
  }else{
   c.beginPath();c.arc(cx,cy,ew,Math.PI*1.06,Math.PI*1.94);c.stroke();
  }
  if(emo!=='angry'){c.strokeStyle='rgba(42,26,18,.32)';c.lineWidth=1.4;c.beginPath();c.arc(cx,cy,eh*1.0,Math.PI*0.15,Math.PI*0.85);c.stroke();}
 }
 c.restore();
}
/* ── 눈썹 ── */
function stdBrow(c,emo,cx,cy,sx,w,h,brow,bw){
 const y=cy-h-9;
 c.save();c.strokeStyle=brow;c.lineWidth=bw||4.6;c.lineCap='round';
 let inner=y,outer=y,lift=0;
 if(emo==='resolve'){inner=y+4;outer=y-2;}
 else if(emo==='angry'){inner=y+9;outer=y-5;}
 else if(emo==='sad'||emo==='cry'){inner=y-6;outer=y+3;}
 else if(emo==='shock'){lift=-7;}
 else if(emo==='corrupt'){inner=y+5;outer=y-2;}
 else if(emo==='smug'){if(sx>0)lift=-6;}
 c.beginPath();c.moveTo(cx-sx*w,outer);c.quadraticCurveTo(cx,Math.min(outer,inner)-3+lift,cx+sx*w,inner);c.stroke();
 c.restore();
}
/* ── 입 ── */
function stdMouth(c,emo,x,y,mw,lip){
 c.save();c.strokeStyle=lip||'#5a2a22';c.fillStyle=lip||'#5a2a22';c.lineWidth=3;c.lineCap='round';c.lineJoin='round';
 if(emo==='happy'){
  c.beginPath();c.moveTo(x-mw,y-3);c.quadraticCurveTo(x,y+mw*1.2,x+mw,y-3);c.closePath();c.fillStyle='#6a2a22';c.fill();
  c.fillStyle='#f4a6a0';c.beginPath();c.ellipse(x,y+mw*0.45,mw*0.45,mw*0.28,0,0,TAU);c.fill();
  c.strokeStyle='#fff3e0';c.lineWidth=2;c.beginPath();c.moveTo(x-mw*0.75,y-1.5);c.lineTo(x+mw*0.75,y-1.5);c.stroke();
 }else if(emo==='smile'){c.beginPath();c.moveTo(x-mw*0.8,y-1);c.quadraticCurveTo(x,y+mw*0.68,x+mw*0.8,y-1);c.stroke();}
 else if(emo==='smug'){c.beginPath();c.moveTo(x-mw*0.8,y+1);c.quadraticCurveTo(x+mw*0.1,y+mw*0.38,x+mw*0.98,y-mw*0.38);c.stroke();}
 else if(emo==='shock'){c.fillStyle='#5a2a22';c.beginPath();c.ellipse(x,y+2,mw*0.44,mw*0.58,0,0,TAU);c.fill();c.fillStyle='#2a1210';c.beginPath();c.ellipse(x,y+3,mw*0.32,mw*0.4,0,0,TAU);c.fill();}
 else if(emo==='sad'){c.beginPath();c.moveTo(x-mw*0.7,y+4);c.quadraticCurveTo(x,y-mw*0.28,x+mw*0.7,y+4);c.stroke();}
 else if(emo==='cry'){c.fillStyle='#6a2a22';c.beginPath();c.ellipse(x,y+3,mw*0.62,mw*0.74,0,0,TAU);c.fill();c.fillStyle='#f4a6a0';c.beginPath();c.ellipse(x,y+mw*0.36,mw*0.36,mw*0.22,0,0,TAU);c.fill();}
 else if(emo==='angry'){
  c.fillStyle='#fff6e6';c.strokeStyle='#5a2a22';c.lineWidth=2.4;c.beginPath();c.roundRect(x-mw*0.88,y-3,mw*1.76,mw*0.74,4);c.fill();c.stroke();
  c.beginPath();c.moveTo(x-mw*0.88,y+mw*0.07);c.lineTo(x+mw*0.88,y+mw*0.07);c.stroke();
  for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(x+i*mw*0.44,y-3);c.lineTo(x+i*mw*0.44,y-3+mw*0.74);c.stroke();}
 }else if(emo==='corrupt'){
  c.beginPath();c.moveTo(x-mw,y+2);c.quadraticCurveTo(x-mw*0.2,y+mw*0.78,x+mw,y-2);c.quadraticCurveTo(x,y+mw*0.22,x-mw,y+2);c.closePath();c.fillStyle='#2a1018';c.fill();
  c.fillStyle='#fff6e6';c.beginPath();c.moveTo(x-mw*0.5,y+3);c.lineTo(x-mw*0.1,y+2);c.lineTo(x-mw*0.3,y+mw*0.32);c.closePath();c.fill();
 }else if(emo==='resolve'){c.beginPath();c.moveTo(x-mw*0.7,y+1);c.lineTo(x+mw*0.7,y+1);c.stroke();}
 else{c.beginPath();c.moveTo(x-mw*0.55,y);c.quadraticCurveTo(x,y+mw*0.22,x+mw*0.55,y);c.stroke();}
 c.restore();
}
/* ── 감정 보조 (눈물·볼터치) ── */
function tearsAndBlush(c,emo,ex,ey,gap,h){
 if(emo==='cry'){
  for(const sx of [-1,1]){
   const cx=ex+sx*gap/2;
   const g=c.createLinearGradient(0,ey+h*0.4,0,ey+h*3.2);g.addColorStop(0,'rgba(150,220,255,.9)');g.addColorStop(1,'rgba(150,220,255,0)');
   c.save();c.fillStyle=g;c.beginPath();c.moveTo(cx-3,ey+h*0.45);c.lineTo(cx+3,ey+h*0.45);c.lineTo(cx+5,ey+h*3.2);c.lineTo(cx-5,ey+h*3.2);c.closePath();c.fill();
   c.fillStyle='rgba(190,235,255,.95)';c.beginPath();c.ellipse(cx,ey+h*1.7,3.4,4.8,0,0,TAU);c.fill();c.restore();
  }
 }
 if(emo==='happy'||emo==='smile'){
  c.save();c.fillStyle='rgba(255,110,100,.30)';
  for(const sx of [-1,1]){c.beginPath();c.ellipse(ex+sx*gap*0.95,ey+h+7,10,5.5,0,0,TAU);c.fill();}
  c.restore();
 }
 if(emo==='shock'){
  c.save();c.fillStyle='rgba(170,225,255,.9)';c.beginPath();c.moveTo(ex+gap*0.95,ey-h*2.4);c.quadraticCurveTo(ex+gap*0.95+5,ey-h*1.6,ex+gap*0.95,ey-h*1.2);c.quadraticCurveTo(ex+gap*0.95-5,ey-h*1.6,ex+gap*0.95,ey-h*2.4);c.fill();c.restore();
 }
}
/* ── 표준 얼굴 표정 ── */
function faceExpr(c,emo,o){
 o=o||{};const ex=o.ex||0,ey=o.ey||0,gap=o.gap||40,w=o.w||14,h=o.h||11,iris=o.iris||'#5a3a1c',sclera=o.sclera||'#fffaf0',brow=o.brow||'#3a2418',mouthY=o.mouthY||36,mw=o.mw||14,glow=o.glow||'#ffcf6a';
 const eyes=o.eyes||[-1,1];
 if(emo==='corrupt'){c.save();c.fillStyle='rgba(18,18,42,.34)';c.beginPath();c.ellipse(ex,ey-4,gap*1.08,h*2.4,0,0,TAU);c.fill();c.restore();}
 for(const sx of eyes){stdEye(c,emo,ex+sx*gap/2,ey,sx,w,h,iris,sclera,glow);}
 for(const sx of eyes){if(o.noBrow)continue;stdBrow(c,emo,ex+sx*gap/2,ey,sx,w+2,h,brow,o.browW);}
 tearsAndBlush(c,emo,ex,ey,gap,h);
 stdMouth(c,emo,ex,mouthY,mw,o.lip);
}

/* =====================================================================
   1) 하늘 — 견습 조종사 (고글 모자 · 붉은 스카프)
   ===================================================================== */
function drawHaneul(c,emo,t){
 // 뒷머리
 c.fillStyle='#6b4226';c.strokeStyle=LINE;c.lineWidth=2.4;
 el(c,0,-8,68,70);c.fill();c.stroke();
 c.beginPath();c.roundRect(-76,-6,24,84,12);c.fill();c.stroke();
 c.beginPath();c.roundRect(52,-6,24,84,12);c.fill();c.stroke();
 // 어깨 외투
 const jg=c.createLinearGradient(0,64,0,190);jg.addColorStop(0,'#f0dfb8');jg.addColorStop(1,'#c9a869');
 c.fillStyle=jg;c.strokeStyle=LINE;c.lineWidth=2.6;
 c.beginPath();c.moveTo(-122,190);c.quadraticCurveTo(-116,90,-42,68);c.lineTo(42,68);c.quadraticCurveTo(116,90,122,190);c.closePath();c.fill();c.stroke();
 // 스카프
 c.fillStyle='#d5473b';c.strokeStyle='#5a1812';c.lineWidth=2.2;
 c.beginPath();c.moveTo(-34,80);c.quadraticCurveTo(-80,86+Math.sin(t*3)*4,-96,104+Math.sin(t*3+1)*6);c.lineTo(-74,118+Math.sin(t*3+1)*6);c.quadraticCurveTo(-56,98,-20,96);c.closePath();c.fill();c.stroke();
 el(c,0,78,44,15);c.fillStyle='#d5473b';c.fill();c.strokeStyle='#5a1812';c.stroke();
 // 모피 깃
 c.fillStyle='#fff3dc';c.strokeStyle=LINE;c.lineWidth=2;el(c,0,70,52,15);c.fill();c.stroke();
 // 황동 단추
 c.fillStyle='#cf8c2c';c.strokeStyle=LINE;c.lineWidth=1.6;
 for(const [bx,by] of [[-22,116],[0,120],[22,116]]){c.beginPath();c.arc(bx,by,5,0,TAU);c.fill();c.stroke();}
 // 목
 c.fillStyle='#e9b890';c.fillRect(-14,44,28,24);
 // 귀
 c.fillStyle='#f7d3ae';c.strokeStyle=LINE;c.lineWidth=2.2;el(c,-55,8,9,13);c.fill();c.stroke();el(c,55,8,9,13);c.fill();c.stroke();
 // 얼굴
 const sg=c.createRadialGradient(-14,-16,8,0,0,64);sg.addColorStop(0,'#ffe2c2');sg.addColorStop(1,'#f0c194');
 c.fillStyle=sg;c.strokeStyle=LINE;c.lineWidth=2.6;el(c,0,0,54,60);c.fill();c.stroke();
 // 앞머리
 c.fillStyle='#6b4226';c.strokeStyle=LINE;c.lineWidth=2.2;
 c.beginPath();c.moveTo(-54,-18);c.quadraticCurveTo(-48,-52,0,-58);c.quadraticCurveTo(48,-52,54,-18);
 c.quadraticCurveTo(40,-34,26,-16);c.quadraticCurveTo(16,-34,2,-18);c.quadraticCurveTo(-12,-36,-26,-16);c.quadraticCurveTo(-40,-34,-54,-18);c.closePath();c.fill();c.stroke();
 c.beginPath();c.roundRect(-58,-8,11,30,5);c.fill();c.stroke();
 c.beginPath();c.roundRect(47,-8,11,30,5);c.fill();c.stroke();
 // 가죽 비행 모자
 c.fillStyle='#8a5a30';c.strokeStyle=LINE;c.lineWidth=2.4;
 c.beginPath();c.moveTo(-56,-26);c.quadraticCurveTo(-52,-78,0,-80);c.quadraticCurveTo(52,-78,56,-26);c.closePath();c.fill();c.stroke();
 // 모자 털 테두리
 c.fillStyle='#e6cf9f';c.strokeStyle=LINE;c.lineWidth=2;c.beginPath();c.roundRect(-58,-32,116,14,7);c.fill();c.stroke();
 // 고글 (이마)
 for(const sx of [-1,1]){
  c.fillStyle='#cf8c2c';c.strokeStyle=LINE;c.lineWidth=2.4;c.beginPath();c.arc(sx*22,-42,15,0,TAU);c.fill();c.stroke();
  c.fillStyle='#8fd4ff';c.beginPath();c.arc(sx*22,-42,10,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(sx*22-3,-45,3,0,TAU);c.fill();
 }
 c.strokeStyle='#3a2418';c.lineWidth=4;c.beginPath();c.moveTo(-8,-42);c.lineTo(8,-42);c.stroke();
 // 주근깨
 c.fillStyle='rgba(170,100,60,.5)';for(const [fx,fy] of [[-18,16],[-10,20],[12,16],[20,20]]){c.beginPath();c.arc(fx,fy,1.8,0,TAU);c.fill();}
 // 표정
 faceExpr(c,emo,{ey:-2,gap:42,w:14,h:11.5,iris:'#7a4a22',brow:'#4a2c18',mouthY:37,mw:14,glow:'#ffcf6a'});
}

/* =====================================================================
   2) 엠버 — 황금 벌룬 와이번
   ===================================================================== */
function drawEmber(c,emo,t){
 // 풍선 능선 (뒤)
 const eg=c.createRadialGradient(-30,-90,10,0,-64,100);eg.addColorStop(0,'#fff3c0');eg.addColorStop(0.4,'#ffc94f');eg.addColorStop(0.8,'#e8832e');eg.addColorStop(1,'#a04426');
 c.fillStyle=eg;c.strokeStyle='#3a1d12';c.lineWidth=3;el(c,0,-64,94,78);c.fill();c.stroke();
 c.save();el(c,0,-64,94,78);c.clip();
 c.strokeStyle='rgba(120,48,20,.4)';c.lineWidth=2;for(let i=-2;i<=2;i++){el(c,i*30,-64,18,78);c.stroke();}
 c.fillStyle='rgba(232,103,74,.3)';el(c,0,-64,22,78);c.fill();
 c.restore();
 // 붕대 (상처)
 c.save();c.translate(-56,-98);c.rotate(-0.5);c.fillStyle='#f6ecd4';c.strokeStyle='#8a7a62';c.lineWidth=2;c.beginPath();c.roundRect(-22,-9,44,18,5);c.fill();c.stroke();
 c.beginPath();c.moveTo(-8,-9);c.lineTo(-8,9);c.moveTo(10,-9);c.lineTo(10,9);c.stroke();c.restore();
 // 목 · 가슴
 const ng=c.createLinearGradient(0,60,0,190);ng.addColorStop(0,'#ffb14a');ng.addColorStop(1,'#b8541f');
 c.fillStyle=ng;c.strokeStyle='#3a1d12';c.lineWidth=2.8;
 c.beginPath();c.moveTo(-44,90);c.quadraticCurveTo(-28,130,-40,190);c.lineTo(80,190);c.quadraticCurveTo(56,126,40,90);c.closePath();c.fill();c.stroke();
 // 가슴 비늘
 c.fillStyle='#ffe0a0';for(let i=0;i<3;i++){c.beginPath();c.arc(-10,120+i*22,22-i*3,0,Math.PI);c.fill();c.strokeStyle='rgba(58,29,18,.5)';c.lineWidth=1.6;c.stroke();}
 // 뿔 (뒤로 휜 두 뿔)
 c.fillStyle='#6b3d2a';c.strokeStyle='#2a1712';c.lineWidth=2.4;
 c.beginPath();c.moveTo(-36,-34);c.quadraticCurveTo(-78,-52,-86,-84);c.quadraticCurveTo(-60,-68,-24,-46);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(-6,-48);c.quadraticCurveTo(-34,-78,-32,-104);c.quadraticCurveTo(-16,-82,8,-54);c.closePath();c.fill();c.stroke();
 // 옆 아가미 지느러미
 c.fillStyle='#e8674a';c.strokeStyle='#3a1d12';c.lineWidth=2.2;
 c.beginPath();c.moveTo(-52,-8);c.lineTo(-100,-26);c.quadraticCurveTo(-90,4,-72,18);c.closePath();c.fill();c.stroke();
 c.strokeStyle='rgba(58,29,18,.5)';c.lineWidth=1.4;c.beginPath();c.moveTo(-56,-4);c.lineTo(-90,-14);c.moveTo(-58,4);c.lineTo(-82,6);c.stroke();
 // 머리
 const hg=c.createRadialGradient(-14,-14,8,0,8,72);hg.addColorStop(0,'#ffe6a8');hg.addColorStop(0.55,'#ffb84a');hg.addColorStop(1,'#c9622a');
 c.fillStyle=hg;c.strokeStyle='#3a1d12';c.lineWidth=2.8;el(c,0,8,64,56);c.fill();c.stroke();
 // 주둥이
 c.save();c.translate(36,26);c.rotate(0.18);
 const muzzle=emo==='angry'||emo==='corrupt'||emo==='happy'||emo==='shock';
 c.fillStyle='#ffcf6a';c.strokeStyle='#3a1d12';c.lineWidth=2.6;el(c,4,0,40,29);c.fill();c.stroke();
 // 콧구멍
 c.fillStyle='#3a1d12';c.beginPath();c.ellipse(30,-8,3.5,2.6,0.3,0,TAU);c.fill();c.beginPath();c.ellipse(22,-11,3.2,2.4,0.3,0,TAU);c.fill();
 if(muzzle){
  // 벌린 입 · 이빨
  c.fillStyle='#6a2a22';c.beginPath();c.moveTo(-12,12);c.quadraticCurveTo(12,30,36,18);c.quadraticCurveTo(14,10,-12,12);c.closePath();c.fill();
  c.fillStyle='#fff6e6';for(const tx of [-4,8,20]){c.beginPath();c.moveTo(tx,13);c.lineTo(tx+6,13);c.lineTo(tx+3,21);c.closePath();c.fill();}
 }else if(emo==='smile'||emo==='smug'){
  c.strokeStyle='#3a1d12';c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(-12,14);c.quadraticCurveTo(10,26,34,16);c.stroke();
 }else if(emo==='sad'||emo==='cry'){
  c.strokeStyle='#3a1d12';c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(-8,20);c.quadraticCurveTo(10,12,30,20);c.stroke();
 }else{c.strokeStyle='#3a1d12';c.lineWidth=2.8;c.lineCap='round';c.beginPath();c.moveTo(-10,16);c.lineTo(28,16);c.stroke();}
 c.restore();
 // 눈 두 개 (호박색 세로동공)
 const eyes=[[-16,-6,1],[24,-2,0.82]];
 for(const [ex,ey,sc] of eyes){
  const w=17*sc,h=15*sc;
  if(emo==='smile'||emo==='happy'){
   c.strokeStyle='#2a1712';c.lineWidth=3.6;c.lineCap='round';c.beginPath();
   c.moveTo(ex-w,ey+h*0.2);c.quadraticCurveTo(ex,ey-h*1.15,ex+w,ey+h*0.2);c.stroke();
   continue;
  }
  if(emo==='cry'){
   c.strokeStyle='#2a1712';c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(ex-w,ey-h*0.4);c.lineTo(ex,ey);c.lineTo(ex-w,ey+h*0.4);c.stroke();
   continue;
  }
  const wide=emo==='shock'?1.2:emo==='angry'?0.78:emo==='sad'?0.85:1;
  if(emo==='angry'||emo==='corrupt')drawGlow(c,ex,ey,w*2.2,emo==='corrupt'?'#ff3a2a':'#ff9a3a',0.9);
  c.fillStyle=emo==='corrupt'?'#ffd0b0':'#fff6dc';el(c,ex,ey,w, h*wide);c.fill();
  c.strokeStyle='#2a1712';c.lineWidth=2.4;c.stroke();
  c.fillStyle=emo==='corrupt'?'#ff3a2a':'#ffb01a';c.beginPath();c.arc(ex+(emo==='sad'?0:0),ey+(emo==='sad'?h*0.2:0),Math.min(w*0.66,h*0.7)*(emo==='shock'?0.6:1),0,TAU);c.fill();
  c.fillStyle='#2a1712';c.beginPath();c.ellipse(ex,ey+(emo==='sad'?h*0.2:0),2.4,Math.min(w*0.6,h*0.56)*(emo==='shock'?0.55:1),0,0,TAU);c.fill();
  c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(ex-4,ey-4,2.6,0,TAU);c.fill();
  // 눈꺼풀 / 눈썹 능선
  c.strokeStyle='#2a1712';c.lineWidth=3.2;c.lineCap='round';c.beginPath();
  if(emo==='angry'){c.moveTo(ex-w,ey-h*0.2);c.lineTo(ex+w,ey-h*0.85);}
  else if(emo==='sad'){c.moveTo(ex-w,ey-h*0.6);c.lineTo(ex+w,ey-h*0.25);}
  else if(emo==='resolve'){c.moveTo(ex-w,ey-h*0.75);c.lineTo(ex+w,ey-h*0.55);}
  else if(emo==='smug'&&ex>0){c.moveTo(ex-w,ey-h*0.2);c.lineTo(ex+w,ey-h*0.2);}
  c.stroke();
 }
 // 눈물
 if(emo==='cry'){for(const [ex,ey] of [[-16,10],[24,12]]){const g=c.createLinearGradient(0,ey,0,ey+42);g.addColorStop(0,'rgba(150,220,255,.9)');g.addColorStop(1,'rgba(150,220,255,0)');c.fillStyle=g;c.beginPath();c.moveTo(ex-3,ey);c.lineTo(ex+3,ey);c.lineTo(ex+5,ey+42);c.lineTo(ex-5,ey+42);c.closePath();c.fill();}}
 // 콧김 (angry)
 if(emo==='angry'){for(let i=0;i<3;i++){const ph=(t*1.5+i*0.33)%1;c.fillStyle='rgba(255,240,220,'+(0.45*(1-ph))+')';c.beginPath();c.arc(84+ph*26,18-ph*22,5+ph*8,0,TAU);c.fill();}}
}

/* =====================================================================
   3) 톱니 — 늙은 정비사 (가죽 모자 · 회색 수염 · 렌치)
   ===================================================================== */
function drawTognii(c,emo,t){
 // 렌치 (어깨 뒤)
 c.save();c.translate(92,64);c.rotate(0.35);c.fillStyle='#9aa6b8';c.strokeStyle='#2a2a32';c.lineWidth=2.4;
 c.beginPath();c.roundRect(-7,-10,14,108,5);c.fill();c.stroke();
 c.beginPath();c.arc(0,-18,17,0.5,TAU-0.5);c.lineTo(0,-18);c.closePath();c.fill();c.stroke();c.restore();
 // 어깨 (작업복 + 가죽 앞치마)
 const jg=c.createLinearGradient(0,66,0,190);jg.addColorStop(0,'#8a9a62');jg.addColorStop(1,'#56633c');
 c.fillStyle=jg;c.strokeStyle=LINE;c.lineWidth=2.6;
 c.beginPath();c.moveTo(-122,190);c.quadraticCurveTo(-116,90,-42,68);c.lineTo(42,68);c.quadraticCurveTo(116,90,122,190);c.closePath();c.fill();c.stroke();
 c.fillStyle='#7a5636';c.strokeStyle=LINE;c.lineWidth=2.4;
 c.beginPath();c.moveTo(-62,190);c.lineTo(-46,96);c.lineTo(46,96);c.lineTo(62,190);c.closePath();c.fill();c.stroke();
 c.fillStyle='#cf8c2c';c.beginPath();c.arc(-36,104,5,0,TAU);c.fill();c.stroke();c.beginPath();c.arc(36,104,5,0,TAU);c.fill();c.stroke();
 // 뒷머리
 c.fillStyle='#b8b2a4';c.strokeStyle=LINE;c.lineWidth=2.2;el(c,-50,-6,18,30);c.fill();c.stroke();el(c,50,-6,18,30);c.fill();c.stroke();
 // 얼굴
 const sg=c.createRadialGradient(-12,-14,8,0,0,60);sg.addColorStop(0,'#f2cda2');sg.addColorStop(1,'#d9a374');
 c.fillStyle=sg;c.strokeStyle=LINE;c.lineWidth=2.6;el(c,0,0,52,58);c.fill();c.stroke();
 // 주름
 c.strokeStyle='rgba(120,80,50,.5)';c.lineWidth=2;c.beginPath();c.moveTo(-40,-2);c.lineTo(-30,-4);c.moveTo(30,-4);c.lineTo(40,-2);c.stroke();
 // 큰 코
 c.fillStyle='#e0a878';c.strokeStyle=LINE;c.lineWidth=2;el(c,4,14,13,11);c.fill();c.stroke();
 // 수염 (회색)
 c.fillStyle='#d6cfc0';c.strokeStyle=LINE;c.lineWidth=2.4;
 c.beginPath();c.moveTo(-50,26);c.quadraticCurveTo(-60,70,-30,96);c.quadraticCurveTo(-8,116,0,104);c.quadraticCurveTo(8,116,30,96);c.quadraticCurveTo(60,70,50,26);c.quadraticCurveTo(30,44,0,40);c.quadraticCurveTo(-30,44,-50,26);c.closePath();c.fill();c.stroke();
 // 콧수염
 c.beginPath();c.moveTo(0,22);c.quadraticCurveTo(-26,14,-46,30);c.quadraticCurveTo(-24,34,0,32);c.quadraticCurveTo(24,34,46,30);c.quadraticCurveTo(26,14,0,22);c.closePath();c.fillStyle='#e6e0d2';c.fill();c.stroke();
 // 가죽 모자
 c.fillStyle='#5a3a22';c.strokeStyle=LINE;c.lineWidth=2.4;
 c.beginPath();c.moveTo(-54,-24);c.quadraticCurveTo(-56,-78,0,-84);c.quadraticCurveTo(56,-78,54,-24);c.closePath();c.fill();c.stroke();
 c.fillStyle='#6d4a2c';c.beginPath();c.roundRect(-62,-30,124,14,7);c.fill();c.stroke();
 // 모자 위 고글
 for(const sx of [-1,1]){c.fillStyle='#cf8c2c';c.strokeStyle=LINE;c.lineWidth=2.4;c.beginPath();c.arc(sx*22,-46,14,0,TAU);c.fill();c.stroke();c.fillStyle='#ffb14a';c.beginPath();c.arc(sx*22,-46,9,0,TAU);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.arc(sx*22-3,-49,2.6,0,TAU);c.fill();}
 // 표정
 if(emo==='corrupt'){c.save();c.fillStyle='rgba(18,18,42,.32)';c.beginPath();c.ellipse(0,-4,54,26,0,0,TAU);c.fill();c.restore();}
 for(const sx of [-1,1]){stdEye(c,emo,sx*19,-6,sx,11,9,'#4a3a2a','#fffaf0','#ffcf6a');stdBrow(c,emo,sx*19,-6,sx,14,9,'#d6cfc0',7);}
 tearsAndBlush(c,emo,0,-6,38,9);
 stdMouth(c,emo,0,46,12,'#7a3a2a');
}

/* =====================================================================
   4) 모르간 — 해적 제독 (붉은 삼각모 · 황동 안경 · 수염)
   ===================================================================== */
function drawMorgan(c,emo,t){
 // 망토/코트
 const cg=c.createLinearGradient(0,64,0,190);cg.addColorStop(0,'#a02832');cg.addColorStop(1,'#54141c');
 c.fillStyle=cg;c.strokeStyle='#2a0a0e';c.lineWidth=2.8;
 c.beginPath();c.moveTo(-130,190);c.quadraticCurveTo(-120,84,-44,64);c.lineTo(44,64);c.quadraticCurveTo(120,84,130,190);c.closePath();c.fill();c.stroke();
 // 견장
 c.fillStyle='#ffcf6a';c.strokeStyle='#5a3a12';c.lineWidth=2.2;
 c.beginPath();c.roundRect(-116,86,44,22,8);c.fill();c.stroke();c.beginPath();c.roundRect(72,86,44,22,8);c.fill();c.stroke();
 // 하이 칼라
 c.fillStyle='#7a1c26';c.strokeStyle='#2a0a0e';c.lineWidth=2.4;
 c.beginPath();c.moveTo(-44,66);c.lineTo(-28,40);c.lineTo(-10,66);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(44,66);c.lineTo(28,40);c.lineTo(10,66);c.closePath();c.fill();c.stroke();
 // 뒷머리
 c.fillStyle='#2c2630';c.strokeStyle='#120c14';c.lineWidth=2.4;el(c,0,-6,62,64);c.fill();c.stroke();
 c.beginPath();c.roundRect(-74,-10,22,92,10);c.fill();c.stroke();c.beginPath();c.roundRect(52,-10,22,92,10);c.fill();c.stroke();
 // 얼굴
 const sg=c.createRadialGradient(-12,-14,8,0,0,60);sg.addColorStop(0,'#e8b384');sg.addColorStop(1,'#c48a58');
 c.fillStyle=sg;c.strokeStyle='#2a1a12';c.lineWidth=2.6;el(c,0,2,50,56);c.fill();c.stroke();
 // 흉터
 c.strokeStyle='rgba(130,40,40,.75)';c.lineWidth=2.6;c.beginPath();c.moveTo(30,-14);c.lineTo(44,22);c.stroke();
 // 수염 (짙은 회색) + 콧수염
 c.fillStyle='#4a4450';c.strokeStyle='#1a161e';c.lineWidth=2.2;
 c.beginPath();c.moveTo(-44,28);c.quadraticCurveTo(-54,76,-22,98);c.quadraticCurveTo(-4,114,0,100);c.quadraticCurveTo(4,114,22,98);c.quadraticCurveTo(54,76,44,28);c.quadraticCurveTo(24,44,0,42);c.quadraticCurveTo(-24,44,-44,28);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(0,24);c.quadraticCurveTo(-24,16,-42,34);c.quadraticCurveTo(-20,36,0,34);c.quadraticCurveTo(20,36,42,34);c.quadraticCurveTo(24,16,0,24);c.closePath();c.fillStyle='#5a5462';c.fill();c.stroke();
 // 큰 코
 c.fillStyle='#c48a58';c.strokeStyle='#2a1a12';c.lineWidth=2;el(c,2,14,12,11);c.fill();c.stroke();
 // 삼각모
 c.fillStyle='#1e1a26';c.strokeStyle='#0a0810';c.lineWidth=2.8;
 c.beginPath();c.moveTo(-96,-30);c.quadraticCurveTo(-58,-56,0,-78);c.quadraticCurveTo(58,-56,96,-30);c.quadraticCurveTo(60,-40,-54,-38);c.quadraticCurveTo(-62,-36,-96,-30);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(-96,-30);c.quadraticCurveTo(-60,-44,0,-48);c.quadraticCurveTo(60,-44,96,-30);c.quadraticCurveTo(40,-26,0,-28);c.quadraticCurveTo(-40,-26,-96,-30);c.closePath();c.fill();c.stroke();
 // 금장 브레이드 + 해골 문장
 c.strokeStyle='#ffcf6a';c.lineWidth=3;c.beginPath();c.moveTo(-86,-32);c.quadraticCurveTo(0,-58,86,-32);c.stroke();
 c.fillStyle='#ffcf6a';c.beginPath();c.arc(0,-52,9,0,TAU);c.fill();c.fillStyle='#1e1a26';c.beginPath();c.arc(-3.4,-53,2.3,0,TAU);c.fill();c.beginPath();c.arc(3.4,-53,2.3,0,TAU);c.fill();c.fillRect(-4,-46,8,5);
 // 왼쪽 눈(화면 오른쪽) — 표준
 if(emo==='corrupt'){c.save();c.fillStyle='rgba(16,12,26,.4)';c.beginPath();c.ellipse(0,-4,52,26,0,0,TAU);c.fill();c.restore();}
 stdEye(c,emo,22,-4,1,13,10.5,'#6a5a44','#fffaf0','#ffcf6a');
 stdBrow(c,emo,22,-4,1,16,10.5,'#2c2630',5.4);
 // 오른쪽 눈(화면 왼쪽) — 황동 단안경
 const lensCol=(()=>{switch(emo){case 'angry':case 'corrupt':return '#ff4a2a';case 'shock':return '#fff0a0';case 'sad':case 'cry':return '#c98a4a';case 'calm':return '#ffb14a';default:return '#ffd166';}})();
 c.save();
 c.fillStyle='#2a1a12';c.beginPath();c.arc(-22,-4,19,0,TAU);c.fill();
 el(c,-22,-4,15,15);c.fillStyle='rgba(20,10,8,.85)';c.fill();
 drawGlow(c,-22,-4,26,lensCol,0.9);
 c.fillStyle=lensCol;c.beginPath();c.arc(-22,-4,8+Math.sin(t*4)*(emo==='corrupt'?2:0.6),0,TAU);c.fill();
 c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.arc(-26,-8,2.6,0,TAU);c.fill();
 c.strokeStyle='#cf8c2c';c.lineWidth=4.4;c.beginPath();c.arc(-22,-4,18.5,0,TAU);c.stroke();
 c.strokeStyle='#8a6a2c';c.lineWidth=2;c.beginPath();c.moveTo(-40,-2);c.quadraticCurveTo(-58,4,-64,22);c.stroke();
 c.restore();
 // 단안경 위 눈썹
 stdBrow(c,emo,-22,-4,-1,16,10.5,'#2c2630',5.4);
 tearsAndBlush(c,emo,0,-4,44,10);
 stdMouth(c,emo,0,50,13,'#6a2a22');
}

/* =====================================================================
   5) 보일러스 — 증기 거신 (강철 두상 · 압력계 눈 · 용광로 입)
   ===================================================================== */
function drawBoilerus(c,emo,t){
 // 어깨 · 몸통 보일러
 const bg=c.createLinearGradient(0,40,0,190);bg.addColorStop(0,'#8a97ad');bg.addColorStop(0.5,'#4a5568');bg.addColorStop(1,'#1f2634');
 c.fillStyle=bg;c.strokeStyle='#161a24';c.lineWidth=3.2;
 c.beginPath();c.moveTo(-130,190);c.lineTo(-118,86);c.quadraticCurveTo(-70,52,0,52);c.quadraticCurveTo(70,52,118,86);c.lineTo(130,190);c.closePath();c.fill();c.stroke();
 // 굴뚝 2개 + 증기
 for(const sx of [-1,1]){
  c.fillStyle='#3a4354';c.strokeStyle='#161a24';c.lineWidth=2.6;c.beginPath();c.roundRect(sx*84-13,30,26,46,5);c.fill();c.stroke();
  for(let j=0;j<3;j++){const ph=(t*(0.8+0.1*j)+j*0.33+(sx>0?0.5:0))%1;c.fillStyle='rgba(255,225,200,'+(0.5*(1-ph))+')';c.beginPath();c.arc(sx*84+Math.sin(ph*7+j)*8,24-ph*44,5+ph*11,0,TAU);c.fill();}
 }
 // 리벳
 c.fillStyle='#c8d2e4';for(let i=0;i<9;i++){c.beginPath();c.arc(-100+i*25,110+Math.abs(i-4)*-3,3,0,TAU);c.fill();}
 // 두상 (강철 돔)
 const hg=c.createLinearGradient(0,-72,0,52);hg.addColorStop(0,'#b0bcd2');hg.addColorStop(0.45,'#6a778e');hg.addColorStop(1,'#2c3546');
 c.fillStyle=hg;c.strokeStyle='#161a24';c.lineWidth=3.4;
 c.beginPath();c.roundRect(-66,-70,132,120,32);c.fill();c.stroke();
 // 상단 해치 리벳
 for(let i=0;i<6;i++){c.fillStyle='#c8d2e4';c.beginPath();c.arc(-48+i*19,-60,2.6,0,TAU);c.fill();}
 // 얼굴 판 이음매
 c.strokeStyle='rgba(16,22,36,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-64,2);c.lineTo(64,2);c.stroke();
 // 눈 (압력계) 2개
 const intensity={calm:0.55,resolve:0.85,smile:0.8,happy:1,shock:1,sad:0.35,cry:0.5,angry:1,corrupt:0.95,smug:0.7}[emo]||0.7;
 const eyeCol=emo==='corrupt'?'#ff3a2a':emo==='angry'?'#ff6a2a':emo==='sad'?'#9ab8d8':emo==='cry'?'#a8d4ff':'#ffb14a';
 for(const sx of [-1,1]){
  const cx=sx*27,cy=-22;
  drawGlow(c,cx,cy,30,eyeCol,0.55+intensity*0.4);
  c.fillStyle='#cf8c2c';c.strokeStyle='#161a24';c.lineWidth=2.8;c.beginPath();c.arc(cx,cy,19,0,TAU);c.fill();c.stroke();
  c.fillStyle='#141820';c.beginPath();c.arc(cx,cy,14,0,TAU);c.fill();
  if(emo==='smile'||emo==='happy'){
   c.strokeStyle=eyeCol;c.lineWidth=4;c.lineCap='round';c.beginPath();c.arc(cx,cy+3,9,Math.PI*1.1,Math.PI*1.9);c.stroke();
  }else if(emo==='cry'){
   c.strokeStyle=eyeCol;c.lineWidth=4;c.beginPath();c.moveTo(cx-sx*8,cy-4);c.lineTo(cx,cy+3);c.lineTo(cx-sx*8,cy+8);c.stroke();
  }else{
   const rr=(emo==='shock'?5:emo==='angry'?8:7)*1;
   c.fillStyle=eyeCol;c.beginPath();c.arc(cx,cy,rr,0,TAU);c.fill();
   c.fillStyle='#fff6d0';c.beginPath();c.arc(cx-2,cy-2,rr*0.4,0,TAU);c.fill();
  }
 }
 // 쇠 눈썹 판
 c.fillStyle='#2c3546';c.strokeStyle='#161a24';c.lineWidth=2.4;
 const tilt=emo==='angry'?1:(emo==='sad'||emo==='cry')?-1:0;
 for(const sx of [-1,1]){
  c.save();c.translate(sx*27,-46);c.rotate(sx*tilt*0.28);
  c.beginPath();c.roundRect(-20,-5,40,10,4);c.fill();c.stroke();c.restore();
 }
 // 용광로 입
 const mw={calm:26,resolve:32,smile:30,happy:34,shock:20,sad:20,cry:24,angry:38,corrupt:34,smug:30}[emo]||28;
 const mh=emo==='angry'||emo==='corrupt'?30:emo==='shock'?22:emo==='happy'?26:18;
 c.fillStyle='#120a08';c.strokeStyle='#0a0606';c.lineWidth=2.6;
 c.beginPath();c.moveTo(-mw,46);c.quadraticCurveTo(0,46-mh, mw,46);c.lineTo(mw-4,62);c.lineTo(-mw+4,62);c.closePath();c.fill();c.stroke();
 // 불꽃
 c.save();c.globalCompositeOperation='lighter';
 const fa={calm:0.55,resolve:0.8,smile:0.7,happy:0.95,shock:0.5,sad:0.25,cry:0.35,angry:1,corrupt:0.9,smug:0.7}[emo]||0.6;
 const fg=c.createLinearGradient(0,58,0,22);fg.addColorStop(0,'rgba(255,240,170,'+(0.9*fa)+')');fg.addColorStop(0.5,'rgba(255,140,50,'+(0.8*fa)+')');fg.addColorStop(1,'rgba(255,70,20,0)');
 c.fillStyle=fg;c.beginPath();c.moveTo(-mw+4,58);c.quadraticCurveTo(0,44-mh*0.5+Math.sin(t*9)*4,mw-4,58);c.closePath();c.fill();
 if(emo==='cry'){for(const sx of [-1,1]){const ph=(t*2+sx*0.5)%1;c.fillStyle='rgba(200,235,255,'+(0.6*(1-ph))+')';c.beginPath();c.arc(sx*22,44+ph*30,4+ph*4,0,TAU);c.fill();}}
 c.restore();
 if(emo==='corrupt'||emo==='angry')drawGlow(c,0,6,80,'#ff5a2a',0.14+0.06*Math.sin(t*7));
}

/* =====================================================================
   6) 아우렐 — 선단장 · 하늘의 심장 (은발 · 기계 반얼굴 · 금빛 후광)
   ===================================================================== */
function drawAurel(c,emo,t){
 // 후광 톱니 링
 c.save();c.translate(0,-16);c.rotate(t*0.25);
 c.strokeStyle='rgba(255,220,150,'+(emo==='corrupt'?0.5:0.75)+')';c.lineWidth=5;c.beginPath();c.arc(0,0,96,0,TAU);c.stroke();
 for(let i=0;i<14;i++){const a=i/14*TAU;c.save();c.rotate(a);c.fillStyle=emo==='corrupt'?'rgba(255,120,90,.7)':'rgba(255,220,150,.75)';c.beginPath();c.roundRect(-4,-108,8,16,3);c.fill();c.restore();}
 c.restore();
 drawGlow(c,0,-16,110,emo==='corrupt'?'#ff7a5a':'#ffd27a',0.20+0.08*Math.sin(t*2.2));
 // 망토 + 선단장 제복
 const cg=c.createLinearGradient(0,64,0,190);cg.addColorStop(0,'#2a4270');cg.addColorStop(1,'#12203e');
 c.fillStyle=cg;c.strokeStyle='#0a1224';c.lineWidth=2.8;
 c.beginPath();c.moveTo(-128,190);c.quadraticCurveTo(-120,84,-44,64);c.lineTo(44,64);c.quadraticCurveTo(120,84,128,190);c.closePath();c.fill();c.stroke();
 // 금장 라펠 + 견장
 c.strokeStyle='#ffcf6a';c.lineWidth=3.4;c.beginPath();c.moveTo(-34,74);c.lineTo(-14,140);c.moveTo(34,74);c.lineTo(14,140);c.stroke();
 c.fillStyle='#ffcf6a';c.strokeStyle='#5a3a12';c.lineWidth=2;c.beginPath();c.roundRect(-114,86,42,20,8);c.fill();c.stroke();c.beginPath();c.roundRect(72,86,42,20,8);c.fill();c.stroke();
 // 흰 크라바트
 c.fillStyle='#f6f1e4';c.strokeStyle='#8a806e';c.lineWidth=2;c.beginPath();c.moveTo(-20,68);c.lineTo(0,96);c.lineTo(20,68);c.closePath();c.fill();c.stroke();
 // 은발 (뒤)
 c.fillStyle='#dce6f2';c.strokeStyle='#5a6a82';c.lineWidth=2.4;el(c,0,-6,58,62);c.fill();c.stroke();
 c.beginPath();c.roundRect(-72,-6,20,88,10);c.fill();c.stroke();
 // 얼굴
 const sg=c.createRadialGradient(-14,-14,8,0,0,60);sg.addColorStop(0,'#fff0da');sg.addColorStop(1,'#e2c3a2');
 c.fillStyle=sg;c.strokeStyle='#3a2a22';c.lineWidth=2.6;el(c,0,0,50,57);c.fill();c.stroke();
 // 은발 앞머리 (왼쪽으로 흐르는 머리)
 c.fillStyle='#e8eff8';c.strokeStyle='#5a6a82';c.lineWidth=2.2;
 c.beginPath();c.moveTo(-52,-14);c.quadraticCurveTo(-44,-58,4,-62);c.quadraticCurveTo(-10,-40,-24,-16);c.quadraticCurveTo(-36,-30,-52,-14);c.closePath();c.fill();c.stroke();
 // 기계 반얼굴 (화면 오른쪽)
 c.save();
 c.fillStyle='#cf8c2c';c.strokeStyle='#3a2a12';c.lineWidth=2.4;
 c.beginPath();c.moveTo(10,-44);c.lineTo(48,-26);c.quadraticCurveTo(56,10,38,36);c.lineTo(14,44);c.lineTo(6,0);c.closePath();c.fill();c.stroke();
 // 이음매 · 톱니
 c.strokeStyle='#7a5a20';c.lineWidth=1.8;c.beginPath();c.moveTo(12,-30);c.lineTo(44,-20);c.moveTo(14,8);c.lineTo(46,4);c.stroke();
 c.fillStyle='#fff0c0';for(const [rx,ry] of [[18,-34],[40,-22],[22,20],[42,10]]){c.beginPath();c.arc(rx,ry,2.4,0,TAU);c.fill();}
 c.restore();
 // 오른눈 (기계 홍채) — 화면 오른쪽
 const gcol=emo==='corrupt'?'#ff5a3a':emo==='sad'||emo==='cry'?'#d8b070':'#ffcf5a';
 drawGlow(c,24,-4,26,gcol,0.65+(emo==='corrupt'?0.3:0.15*Math.sin(t*3)));
 c.fillStyle='#1a1410';c.beginPath();c.arc(24,-4,13,0,TAU);c.fill();
 c.strokeStyle='#ffcf6a';c.lineWidth=3;c.beginPath();c.arc(24,-4,13,0,TAU);c.stroke();
 if(emo==='smile'||emo==='happy'){c.strokeStyle=gcol;c.lineWidth=3.4;c.beginPath();c.arc(24,-2,7,Math.PI*1.1,Math.PI*1.9);c.stroke();}
 else if(emo==='cry'){c.strokeStyle=gcol;c.lineWidth=3.4;c.beginPath();c.moveTo(16,-8);c.lineTo(24,-1);c.lineTo(16,4);c.stroke();}
 else{c.fillStyle=gcol;c.beginPath();c.arc(24,-4,emo==='shock'?5:7,0,TAU);c.fill();c.fillStyle='#fffbe6';c.beginPath();c.arc(22,-6,2.4,0,TAU);c.fill();}
 // 왼눈 (인간) — 표준
 stdEye(c,emo,-22,-4,-1,13,10.5,'#5a7a9a','#fffaf0',gcol);
 stdBrow(c,emo,-22,-4,-1,15,10.5,'#c8d2e0',4.8);
 stdBrow(c,emo,24,-4,1,15,10.5,'#8a6a2c',4.8);
 tearsAndBlush(c,emo,0,-4,44,10);
 // 부유하는 금빛 입자
 for(let i=0;i<7;i++){const a=t*0.5+i*0.9,r=70+Math.sin(t*1.3+i)*14;const px=Math.cos(a)*r,py=-10+Math.sin(a)*r*0.5;drawGlow(c,px,py,9,'#ffd98a',0.5+0.3*Math.sin(t*2+i));}
 stdMouth(c,emo,0,38,13,'#7a5142');
 if(emo==='corrupt'){c.save();c.globalCompositeOperation='lighter';drawGlow(c,30,0,70,'#ff5a3a',0.28);c.restore();}
}

/* ── 공개: 초상화 렌더 ── */
function drawPortrait(c,id,emo,x,y,s,t){
 c.save();c.translate(x,y+Math.sin(t*1.6)*2.2);c.scale(s,s);
 if(id==='haneul')drawHaneul(c,emo,t);
 else if(id==='ember')drawEmber(c,emo,t);
 else if(id==='tognii')drawTognii(c,emo,t);
 else if(id==='morgan')drawMorgan(c,emo,t);
 else if(id==='boilerus')drawBoilerus(c,emo,t);
 else if(id==='aurel')drawAurel(c,emo,t);
 c.restore();
}

function paintStoryBg(c,w,h,id){
 const r=seeded(id.length*17+id.charCodeAt(0));
 if(id==='harbor'||id==='canyon'||id==='iron'){
  const ai=id==='harbor'?0:id==='canyon'?1:2;const P=AIRSPACES[ai].pal;
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,P.top);g.addColorStop(0.52,P.mid);g.addColorStop(1,P.low);c.fillStyle=g;c.fillRect(0,0,w,h);
  if(ai===0){
   const sx=w*0.8,sy=h*0.14;const sg=c.createRadialGradient(sx,sy,4,sx,sy,h*0.5);sg.addColorStop(0,rgba(P.sun,.95));sg.addColorStop(0.2,rgba(P.sun,.5));sg.addColorStop(0.6,rgba(P.sun,.12));sg.addColorStop(1,rgba(P.sun,0));c.fillStyle=sg;c.fillRect(0,0,w,h);
   for(let i=0;i<24;i++){const x=r()*w,y=h*0.72+r()*h*0.28,rr=26+r()*46;c.fillStyle=rgba(P.cloud,.3+r()*.32);c.beginPath();c.ellipse(x,y,rr*1.6,rr*.55,0,0,TAU);c.fill();}
   c.save();c.globalAlpha=.42;c.fillStyle=P.far;const baseY=h*0.88;for(let i=0;i<9;i++){const bx=r()*w,bw=16+r()*30,bh=34+r()*100;c.fillRect(bx,baseY-bh,bw,bh+60);if(r()<.6){c.beginPath();c.arc(bx+bw/2,baseY-bh-18,14+r()*7,0,TAU);c.fill();}}c.restore();
   for(let i=0;i<6;i++){const cx=r()*w,cy=h*(0.1+r()*0.48),cl=GameArt.cloud(30+i,P.cloud,P.cloudSh);const sc=0.7+r()*1.3;c.globalAlpha=.45+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
  }else if(ai===1){
   const sx=w*0.5,sy=h*0.6;const sg=c.createRadialGradient(sx,sy,6,sx,sy,h*0.5);sg.addColorStop(0,rgba(P.sun,1));sg.addColorStop(0.18,rgba(P.sun,.7));sg.addColorStop(0.5,rgba(P.low,.34));sg.addColorStop(1,rgba(P.low,0));c.fillStyle=sg;c.fillRect(0,0,w,h);
   c.fillStyle=rgba(P.sun,.92);c.beginPath();c.arc(sx,sy,h*0.1,0,TAU);c.fill();
   for(let i=0;i<8;i++){const cx=r()*w,cy=h*(0.08+r()*0.46),cl=GameArt.cloud(60+i,P.cloud,P.cloudSh);const sc=0.8+r()*1.3;c.globalAlpha=.5+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
   const cliff=(side,scale,alpha,col)=>{c.save();c.globalAlpha=alpha;c.fillStyle=col;c.beginPath();
    const n=14;const edge=(y)=>{const k=y/h;return w*(0.13+0.08*Math.sin(y*0.014+side*1.3)+0.045*Math.sin(y*0.042+side*0.7)+k*0.04)*scale;};
    if(side<0){c.moveTo(0,0);for(let i=0;i<=n;i++){const y=h*i/n;c.lineTo(edge(y),y);}c.lineTo(0,h);}
    else{c.moveTo(w,0);for(let i=0;i<=n;i++){const y=h*i/n;c.lineTo(w-edge(y),y);}c.lineTo(w,h);}
    c.closePath();c.fill();c.restore();};
   cliff(-1,1.32,0.32,P.far);cliff(1,1.32,0.32,P.far);cliff(-1,0.95,0.85,mix(P.far,P.ink,0.5));cliff(1,0.95,0.85,mix(P.far,P.ink,0.5));
  }else{
   for(let i=0;i<14;i++){const cx=r()*w,cy=h*(0.06+r()*0.6),cl=GameArt.cloud(80+i,P.cloud,P.cloudSh);const sc=1.0+r()*1.7;c.globalAlpha=.62+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
   const hx=w*0.5,hy=h*0.36;const hg=c.createRadialGradient(hx,hy,2,hx,hy,h*0.34);hg.addColorStop(0,'rgba(255,150,110,.6)');hg.addColorStop(0.35,'rgba(255,120,90,.22)');hg.addColorStop(1,'rgba(255,120,90,0)');c.fillStyle=hg;c.fillRect(0,0,w,h);
   c.save();c.globalAlpha=.6;c.fillStyle=P.ink;for(let i=0;i<5;i++){const bx=r()*w,by=h*(0.56+r()*0.3),bw=28+r()*40;c.beginPath();c.ellipse(bx,by,bw,bw*0.26,0,0,TAU);c.fill();c.fillRect(bx-bw*0.55,by+bw*0.24,bw*1.1,3);c.fillRect(bx-2,by+bw*0.24,4,bw*0.2);}c.restore();
  }
  GameArt.oilOverlay(c,w,h,ai===2?0.5:0.6);GameArt.halftoneFill(c,w,h,0.06);
  return;
 }
 if(id==='beyond'){ // 구름 너머 — 일출 · 구름 바다 · 새벽 선단
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#141f52');g.addColorStop(0.3,'#5a357e');g.addColorStop(0.56,'#e0715a');g.addColorStop(0.7,'#ffc46e');g.addColorStop(1,'#ffe9b8');c.fillStyle=g;c.fillRect(0,0,w,h);
  const sx=w*0.52,sy=h*0.6;
  const sg=c.createRadialGradient(sx,sy,4,sx,sy,h*0.5);sg.addColorStop(0,'rgba(255,247,214,1)');sg.addColorStop(0.12,'rgba(255,225,150,.85)');sg.addColorStop(0.4,'rgba(255,170,100,.32)');sg.addColorStop(1,'rgba(255,170,100,0)');c.fillStyle=sg;c.fillRect(0,0,w,h);
  c.fillStyle='#fff6d8';c.beginPath();c.arc(sx,sy,h*0.105,0,TAU);c.fill();
  // 햇살
  c.save();c.globalCompositeOperation='lighter';for(let i=0;i<9;i++){const a=Math.PI+ i*(Math.PI/8);c.globalAlpha=.05+r()*.04;c.fillStyle='#ffe9b0';c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+Math.cos(a)*w*1.2,sy+Math.sin(a)*w*1.2);c.lineTo(sx+Math.cos(a+0.09)*w*1.2,sy+Math.sin(a+0.09)*w*1.2);c.closePath();c.fill();}c.restore();
  // 위쪽 보라 구름
  for(let i=0;i<6;i++){const cx=r()*w,cy=h*(0.04+r()*0.3),cl=GameArt.cloud(120+i,'#c98aa8','#3a2456');const sc=0.9+r()*1.3;c.globalAlpha=.55+r()*.25;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
  // 구름 바다 (수평선 아래 물결)
  for(let L=0;L<4;L++){const y0=sy+18+L*h*0.085;c.fillStyle=['rgba(255,226,170,.9)','rgba(255,196,130,.92)','rgba(214,136,110,.95)','rgba(140,84,120,.96)'][L];
   c.beginPath();c.moveTo(0,h);c.lineTo(0,y0);for(let x=0;x<=w;x+=18){c.lineTo(x,y0+Math.sin(x*0.035+L*1.7)*9+L*4);}c.lineTo(w,h);c.closePath();c.fill();
   c.strokeStyle='rgba(255,248,220,.5)';c.lineWidth=2;c.beginPath();for(let x=0;x<=w;x+=18){const y=y0+Math.sin(x*0.035+L*1.7)*9+L*4;if(x===0)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
  // 새벽 선단 실루엣 (작은 기선들 + 풍선)
  const ship=(bx,by,sc,al)=>{c.save();c.translate(bx,by);c.scale(sc,sc);c.globalAlpha=al;c.fillStyle='#3a2448';
   c.beginPath();c.ellipse(0,-26,34,15,0,0,TAU);c.fill();c.beginPath();c.moveTo(-40,4);c.quadraticCurveTo(0,16,40,0);c.quadraticCurveTo(0,8,-40,4);c.fill();c.fillRect(-2,-44,4,14);c.fillStyle='#ffcf6a';c.beginPath();c.arc(0,2,2.4,0,TAU);c.fill();c.restore();};
  ship(w*0.3,h*0.66,0.7,.8);ship(w*0.62,h*0.63,0.55,.7);ship(w*0.78,h*0.69,0.85,.78);ship(w*0.44,h*0.72,1.0,.85);ship(w*0.15,h*0.73,0.6,.7);
  // 둥실 떠오르는 빛 입자
  for(let i=0;i<26;i++){const x=r()*w,y=h*(0.3+r()*0.6);drawGlow(c,x,y,6+r()*8,'#fff0c0',0.35+r()*0.4);}
  GameArt.oilOverlay(c,w,h,0.55);GameArt.halftoneFill(c,w,h,0.06);
  return;
 }
 if(id==='true'){ // 진엔딩 — 황금 여명 · 오로라 · 선단 행렬
  const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#071a36');g.addColorStop(0.32,'#1d3a6e');g.addColorStop(0.58,'#d0704a');g.addColorStop(0.78,'#ffc45a');g.addColorStop(1,'#fff0c4');c.fillStyle=g;c.fillRect(0,0,w,h);
  // 오로라 리본
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){const col=['#7fe3c4','#ffd166','#c9a4ff'][i];c.strokeStyle=rgba(col,.36);c.lineWidth=22-i*4;c.beginPath();for(let x=0;x<=w;x+=16){const y=h*(0.2+i*0.06)+Math.sin(x*0.02+i*1.3)*26;if(x===0)c.moveTo(x,y);else c.lineTo(x,y);}c.stroke();}
  c.restore();
  // 후광 기어 링
  const sx=w*0.5,sy=h*0.44;
  drawGlow(c,sx,sy,h*0.3,'#ffd27a',0.5);
  c.save();c.translate(sx,sy);c.strokeStyle='rgba(255,230,170,.85)';c.lineWidth=5;c.beginPath();c.arc(0,0,h*0.16,0,TAU);c.stroke();
  for(let i=0;i<16;i++){const a=i/16*TAU;c.save();c.rotate(a);c.fillStyle='rgba(255,230,170,.8)';c.beginPath();c.roundRect(-4,-h*0.185,8,16,3);c.fill();c.restore();}
  c.restore();
  // 구름 바다
  for(let L=0;L<3;L++){const y0=h*0.72+L*h*0.08;c.fillStyle=['rgba(255,236,180,.9)','rgba(255,200,120,.92)','rgba(190,110,90,.95)'][L];
   c.beginPath();c.moveTo(0,h);c.lineTo(0,y0);for(let x=0;x<=w;x+=20){c.lineTo(x,y0+Math.sin(x*0.03+L*2)*8+L*5);}c.lineTo(w,h);c.closePath();c.fill();}
  // 선단 행렬 (기수에 엠버와 하늘)
  const ship=(bx,by,sc,al,flag)=>{c.save();c.translate(bx,by);c.scale(sc,sc);c.globalAlpha=al;
   c.fillStyle='#4a2a44';c.beginPath();c.ellipse(0,-26,34,15,0,0,TAU);c.fill();
   c.fillStyle='#ffe0a0';c.beginPath();c.moveTo(-38,4);c.quadraticCurveTo(0,18,38,2);c.quadraticCurveTo(0,9,-38,4);c.fill();
   c.fillStyle='#cf8c2c';c.fillRect(-2,-44,4,14);
   if(flag){c.fillStyle='#e8533f';c.beginPath();c.moveTo(2,-44);c.quadraticCurveTo(14,-42,24,-38);c.lineTo(2,-34);c.closePath();c.fill();}
   drawGlow(c,0,4,14,'#ffe08a',0.8);c.restore();};
  ship(w*0.22,h*0.68,0.6,.8,1);ship(w*0.8,h*0.67,0.65,.8,1);ship(w*0.36,h*0.71,0.8,.88,1);ship(w*0.66,h*0.72,0.85,.9,1);ship(w*0.5,h*0.74,1.15,1,1);
  for(let i=0;i<34;i++){const x=r()*w,y=h*(0.2+r()*0.7);drawGlow(c,x,y,5+r()*9,'#fff2c8',0.4+r()*0.4);}
  GameArt.oilOverlay(c,w,h,0.5);GameArt.halftoneFill(c,w,h,0.06);
  return;
 }
 // epilogue — 다시 열린 하늘 (맑은 낮 · 항구 · 풍선들)
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#3d86c8');g.addColorStop(0.55,'#9ed6f2');g.addColorStop(1,'#fff2d4');c.fillStyle=g;c.fillRect(0,0,w,h);
 const sx=w*0.2,sy=h*0.16;drawGlow(c,sx,sy,h*0.4,'#fff6cf',0.7);
 for(let i=0;i<8;i++){const cx=r()*w,cy=h*(0.08+r()*0.5),cl=GameArt.cloud(150+i,'#fffaf0','#a9c4de');const sc=0.8+r()*1.2;c.globalAlpha=.55+r()*.3;c.drawImage(cl,cx-130*sc,cy-65*sc,260*sc,130*sc);c.globalAlpha=1;}
 // 항구 언덕 실루엣 + 탑
 c.save();c.globalAlpha=.62;c.fillStyle='#6f93bb';const baseY=h*0.9;for(let i=0;i<8;i++){const bx=r()*w,bw=18+r()*28,bh=40+r()*90;c.fillRect(bx,baseY-bh,bw,bh+60);if(r()<.55){c.beginPath();c.arc(bx+bw/2,baseY-bh-14,14+r()*6,0,TAU);c.fill();}}c.restore();
 // 날아오르는 풍선들 (금빛 · 주황 · 빨강)
 for(let i=0;i<7;i++){const bx=w*(0.1+r()*0.8),by=h*(0.14+r()*0.42),sc=0.5+r()*0.8;c.save();c.translate(bx,by);c.scale(sc,sc);c.globalAlpha=.85;
  c.fillStyle=['#ffcf5a','#e8674a','#ffb14a','#d5473b'][i%4];c.strokeStyle='#3a1d12';c.lineWidth=2;c.beginPath();c.ellipse(0,0,16,20,0,0,TAU);c.fill();c.stroke();
  c.fillStyle='rgba(255,250,220,.6)';c.beginPath();c.ellipse(-5,-7,4,6,-0.4,0,TAU);c.fill();
  c.fillStyle='#7a4a22';c.fillRect(-2,20,4,6);c.restore();}
 for(let i=0;i<16;i++){const x=r()*w,y=h*(0.1+r()*0.7);drawGlow(c,x,y,4+r()*6,'#fff2c0',0.3+r()*0.3);}
 GameArt.oilOverlay(c,w,h,0.55);GameArt.halftoneFill(c,w,h,0.05);
}

/* ===== 모듈 헬퍼 ===== */
Sky.setSize = function (w, h, dpr) { W = w | 0; H = h | 0; DPR = dpr || 1; this.clear(); };
return { VERSION: 'v2.0', GameArt: GameArt, GameSprites: GameSprites, GameFX: GameFX, Sky: Sky,
  Portraits: { draw: drawPortrait, list: Object.keys(PORTRAITS), EMOS: EMOS, meta: PORTRAITS },
  paintStoryBg: paintStoryBg, AIRSPACES: AIRSPACES, ENEMY: ENEMY, EMOS: EMOS, PORTRAITS: PORTRAITS, drawGlow: drawGlow };
});
