/* ============================================================================
 * 032-frost-outpost-sprites.v2.js — [032] 프로스트 아웃포스트 ULTRA v2.0 코드 아트 모듈
 * 「꺼지지 않는 화로 — 영원한 겨울의 기록」 (v1.0 assets/code/032-frost-outpost-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 원본: games/032-frost-outpost-v2.html (단독 HTML · 외부 요청 0) 의 인라인 코드 아트를 그대로 추출
 * 포함: 북유럽 목판화 × 오로라 빙하 배경 5종(0 설원 입구 · 1 얼음 협곡 · 2 빙하 심장 · 'outpost' 초소 · 'aurora' 오로라 하늘)
 *       + 다층 패럴랙스 · 오로라 커튼 · 눈보라 3레이어 · 얼음가루 · 서리 비네팅 · 한지/목판 그레인
 *       초상화 6인(아르민·하얀 송곳니·스비르·크림소·요툰·아르놀) × 감정 7종(normal·smile·angry·shock·sad·resolve·pain)
 *       주인공 아르민(hunter) · 하얀 송곳니(fangs) · 적 2종(서리 늑대·얼음 골렘) · 보스 4인(스비르·크림소·요툰·아르놀)
 *       화로(brazier·brazierGlow) · 투사체 3종(ember·shard·snowball) · 장판 aoe · 텔레그래프 tele
 *       PaletteFX 팔레트/필터 스위처 — filter: 'none' | 'neon' | 'sepia' | 'mono' | 'ink' | 'sunset'
 * 사용: <script src="../code/032-frost-outpost-sprites.v2.js"></script>
 *       → window.FrostOutpostArtV2
 *       예) api.setSize(390, 800, dpr); api.setFilter('ink');
 *           api.GameSprites.bg(ctx, t, 1, {snow: 0.8}); api.GameSprites.frontFX(ctx, t, 1, {snow: 0.8});
 *           api.Portraits.draw(ctx, 'armin', 'resolve', 195, 420, 1.0, t);
 *           api.GameSprites.enemy(ctx, {type:'wolf', x:120, y:560, face:1, state:'chase', id:1}, t);
 *           api.GameSprites.enemy(ctx, {type:'svyr', x:195, y:560, face:1, state:'chase', phase:1}, t);
 * 데모: assets/demos/032-frost-outpost-v2-demo.html
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.FrostOutpostArtV2 = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';
let W = 390, H = 800, DPR = 1;
const TAU = Math.PI * 2;

/* ===== PaletteFX — 코드 아트 팔레트/필터 스위처 (공용 엔진) =====
 * filter: 'none' | 'neon' | 'sepia' | 'mono' | 'ink' | 'sunset'
 * attach(ctx) 한 컨텍스트에서 지정하는 fillStyle·strokeStyle·shadowColor 와
 * createLinearGradient / createRadialGradient 의 addColorStop 색을 필터 팔레트로 변환.
 * newCanvasEl() 로 만든 오프스크린 캔버스의 2d 컨텍스트에도 자동 적용된다. */
const FILTER_ORDER=['none','neon','sepia','mono','ink','sunset'];
const FILTER_META={
 none:{label:'원본',sub:'ORIGINAL',sw:['#f6c15a','#7fe0c0','#5a8fd0']},
 neon:{label:'네온',sub:'NEON',sw:['#35f2ff','#ff2bd6','#3a10a0']},
 sepia:{label:'세피아',sub:'SEPIA',sw:['#e8cfa0','#b08a5a','#4a3220']},
 mono:{label:'모노',sub:'MONO',sw:['#f2f2f2','#9a9a9a','#1a1a1a']},
 ink:{label:'수묵',sub:'INK',sw:['#f2ead6','#8a8478','#14121c']},
 sunset:{label:'노을',sub:'SUNSET',sw:['#ffd27a','#ff6b4a','#5c1a56']}
};
let _pfFilter='none';
const _pfCache=new Map();
const _pfCB=[];
let _pfNorm=null;
function _pfParse(str){
  if(typeof str!=='string') return null;
  const s=str.trim(); if(!s) return null;
  if(s[0]==='#'){
    const h=s.slice(1); let r,g,b;
    if(h.length===3||h.length===4){ r=parseInt(h[0]+h[0],16); g=parseInt(h[1]+h[1],16); b=parseInt(h[2]+h[2],16); }
    else if(h.length>=6){ r=parseInt(h.slice(0,2),16); g=parseInt(h.slice(2,4),16); b=parseInt(h.slice(4,6),16); }
    else return null;
    if(isNaN(r)||isNaN(g)||isNaN(b)) return null;
    return [r,g,b,1];
  }
  const m=/^rgba?\(([^)]+)\)$/i.exec(s);
  if(m){ const p=m[1].split(',').map(x=>parseFloat(x)); if(p.length>=3&&!isNaN(p[0])) return [p[0],p[1],p[2],p.length>3?(isNaN(p[3])?1:p[3]):1]; }
  // hsl()·색 이름 등은 1×1 캔버스 정규화로 해석
  try{
    if(!_pfNorm){ const cvs=document.createElement('canvas'); cvs.width=cvs.height=1; _pfNorm=cvs.getContext('2d'); }
    _pfNorm.fillStyle='#010203'; _pfNorm.fillStyle=s; const v=_pfNorm.fillStyle;
    if(v==='#010203' && s.replace(/\s/g,'').toLowerCase()!=='#010203' && s.replace(/\s/g,'').toLowerCase()!=='rgb(1,2,3)') return null;
    if(v[0]==='#'){ const h=v.slice(1); return [parseInt(h.slice(0,2),16),parseInt(h.slice(2,4),16),parseInt(h.slice(4,6),16),1]; }
    return _pfParse(v);
  }catch(e){ return null; }
}
function _pfRamp(stops,l){
  if(l<=stops[0][0]) return [stops[0][1],stops[0][2],stops[0][3]];
  for(let i=1;i<stops.length;i++){
    if(l<=stops[i][0]){ const a=stops[i-1],b=stops[i]; const k=(l-a[0])/(b[0]-a[0]); return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k,a[3]+(b[3]-a[3])*k]; }
  }
  const z=stops[stops.length-1]; return [z[1],z[2],z[3]];
}
const _PF_RAMP={
 neon:[[0,10,4,40],[.22,58,16,128],[.5,255,43,214],[.78,64,238,255],[1,236,255,255]],
 sunset:[[0,24,8,44],[.28,92,24,92],[.55,214,66,96],[.8,255,150,74],[1,255,230,160]],
 ink:[[0,18,16,28],[.4,70,66,84],[.6,212,204,186],[1,246,240,222]]
};
function _pfTransform(r,g,b){
  const f=_pfFilter;
  if(f==='none') return [r,g,b];
  if(f==='sepia'){
    let R=0.393*r+0.769*g+0.189*b, G=0.349*r+0.686*g+0.168*b, B=0.272*r+0.534*g+0.131*b;
    return [R>255?255:R, G>255?255:G, B>255?255:B];
  }
  const l=(0.2126*r+0.7152*g+0.0722*b)/255;
  if(f==='mono'){ let v=(l-0.5)*1.22+0.54; v=(v<0?0:v>1?1:v)*255; return [v,v,v]; }
  if(f==='ink'){ const t=Math.pow(Math.max(0,Math.min(1,(l-0.10)/0.60)),0.92); return _pfRamp(_PF_RAMP.ink,t); }
  if(f==='neon'){
    const lum=0.2126*r+0.7152*g+0.0722*b;
    const t=Math.pow(Math.max(0,Math.min(1,(lum/255-0.05)/0.80)),0.95);
    const D=_pfRamp(_PF_RAMP.neon,t);
    const S=1.75, R=Math.max(0,Math.min(255,lum+(r-lum)*S)), G=Math.max(0,Math.min(255,lum+(g-lum)*S)), B=Math.max(0,Math.min(255,lum+(b-lum)*S));
    return [0.42*R+0.58*D[0], 0.42*G+0.58*D[1], 0.42*B+0.58*D[2]];
  }
  if(f==='sunset'){ const t=Math.max(0,Math.min(1,(l-0.04)/0.86)); return _pfRamp(_PF_RAMP.sunset,t); }
  return [r,g,b];
}
function _pfMap(str){
  if(_pfFilter==='none'||typeof str!=='string') return str;
  const hit=_pfCache.get(str); if(hit!==undefined) return hit;
  const p=_pfParse(str);
  if(!p||p[3]<=0){ _pfCache.set(str,str); return str; }
  const q=_pfTransform(p[0],p[1],p[2]);
  const R=Math.round(q[0]),G=Math.round(q[1]),B=Math.round(q[2]);
  const out=p[3]>=0.999?'rgb('+R+','+G+','+B+')':'rgba('+R+','+G+','+B+','+(Math.round(p[3]*1000)/1000)+')';
  _pfCache.set(str,out); return out;
}
function _pfHookGrad(g){
  if(!g||g.__pfx) return g;
  try{ const raw=g.addColorStop.bind(g); g.addColorStop=function(o,c){ return raw(o,_pfMap(c)); }; g.__pfx=true; }catch(e){}
  return g;
}
const _PF_PROTO=typeof CanvasRenderingContext2D!=='undefined'?CanvasRenderingContext2D.prototype:null;
function _pfAttach(ctx){
  if(!ctx||ctx.__pfx||!_PF_PROTO) return ctx;
  try{
    const defs={fillStyle:'fillStyle',strokeStyle:'strokeStyle',shadowColor:'shadowColor'};
    for(const name in defs){
      const d=Object.getOwnPropertyDescriptor(_PF_PROTO,name); if(!d||!d.set) continue;
      Object.defineProperty(ctx,name,{configurable:true,enumerable:true,
        get(){ return d.get.call(ctx); },
        set(v){ try{ return d.set.call(ctx, typeof v==='string'?_pfMap(v):v); }catch(e){ return d.set.call(ctx,v); } }});
    }
    const clg=ctx.createLinearGradient, crg=ctx.createRadialGradient;
    if(clg) ctx.createLinearGradient=function(){ return _pfHookGrad(clg.apply(ctx,arguments)); };
    if(crg) ctx.createRadialGradient=function(){ return _pfHookGrad(crg.apply(ctx,arguments)); };
  }catch(e){}
  try{ ctx.__pfx=true; }catch(e){}
  return ctx;
}
function newCanvasEl(w,h){
  const cv2=document.createElement('canvas');
  if(w) cv2.width=w; if(h) cv2.height=h;
  try{
    const g0=cv2.getContext.bind(cv2);
    cv2.getContext=function(type){ const x=g0.apply(null,arguments); if(type==='2d') _pfAttach(x); return x; };
  }catch(e){}
  return cv2;
}
const PaletteFX={
  names:FILTER_ORDER.slice(), meta:FILTER_META,
  get(){ return _pfFilter; },
  set(name){
    if(FILTER_ORDER.indexOf(name)<0) name='none';
    if(name===_pfFilter) return _pfFilter;
    _pfFilter=name; _pfCache.clear();
    for(const cb of _pfCB){ try{ cb(name); }catch(e){} }
    return _pfFilter;
  },
  attach:_pfAttach,
  map:_pfMap,
  onChange(cb){ if(typeof cb==='function') _pfCB.push(cb); },
  newCanvas:newCanvasEl
};

/* ---------- 공용 유틸 ---------- */
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const lerp=(a,b,k)=>a+(b-a)*k;
const dist=(x1,y1,x2,y2)=>Math.hypot(x1-x2,y1-y2);
const easeOut=k=>1-(1-k)*(1-k);
const rnd=(a,b)=>a+Math.random()*(b-a);
function hexA(hex,a){const h=hex.replace('#','');const r=parseInt(h.slice(0,2),16),gg=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return 'rgba('+r+','+gg+','+b+','+a+')';}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.lineTo(x+w-r,y);c.quadraticCurveTo(x+w,y,x+w,y+r);c.lineTo(x+w,y+h-r);c.quadraticCurveTo(x+w,y+h,x+w-r,y+h);c.lineTo(x+r,y+h);c.quadraticCurveTo(x,y+h,x,y+h-r);c.lineTo(x,y+r);c.quadraticCurveTo(x,y,x+r,y);c.closePath();}
function fillRR(c,x,y,w,h,r,col){rr(c,x,y,w,h,r);c.fillStyle=col;c.fill();}
function strokeRR(c,x,y,w,h,r,col,lw){rr(c,x,y,w,h,r);c.strokeStyle=col;c.lineWidth=lw||2;c.stroke();}
function poly(c,pts,close){c.beginPath();for(let i=0;i<pts.length;i++){if(i===0)c.moveTo(pts[i][0],pts[i][1]);else c.lineTo(pts[i][0],pts[i][1]);}if(close!==false)c.closePath();}
function txt(c,s,x,y,font,col,align,strokeCol,strokeW){
  c.font=font; c.textAlign=align||'left'; c.textBaseline='alphabetic';
  if(strokeCol){c.lineWidth=strokeW||4;c.strokeStyle=strokeCol;c.lineJoin='round';c.strokeText(s,x,y);}
  c.fillStyle=col; c.fillText(s,x,y); c.textAlign='left';
}
/* ---------- 캐릭터 · 감정 · 팔레트 ---------- */
const CHARS={
  armin:{name:'아르민', color:'#ff9a4d', side:'left'},
  fangs:{name:'하얀 송곳니', color:'#cfe3ee', side:'left'},
  svyr:{name:'스비르', color:'#7fe3ff', side:'right'},
  krimso:{name:'크림소', color:'#8ab6ff', side:'right'},
  jotun:{name:'요툰', color:'#66d9c8', side:'right'},
  arnol:{name:'아르놀', color:'#ffcf7a', side:'right'},
};
const EMO_NAME={normal:'보통',smile:'미소',angry:'격노',shock:'경악',sad:'슬픔',resolve:'결의',pain:'괴로움'};

/* ---------- 팔레트 ---------- */
const PAL_DEFAULT={ink:'#0e1c2a', snow:'#eaf4f8', ice:'#9fd8ff', wood:'#8a5a3c', red:'#d9503f', fire:'#ffb44a', hood:'#c4473a'};
/* ---------- 글로우 스프라이트 (오프스크린 캐시) ---------- */
function makeGlow(r,gg,b,size){
  const c=newCanvasEl(); c.width=c.height=size||96;
  const x=c.getContext('2d'); const R=(size||96)/2;
  const gr=x.createRadialGradient(R,R,0,R,R,R);
  gr.addColorStop(0,'rgba('+r+','+gg+','+b+',1)');
  gr.addColorStop(0.35,'rgba('+r+','+gg+','+b+',0.55)');
  gr.addColorStop(0.7,'rgba('+r+','+gg+','+b+',0.16)');
  gr.addColorStop(1,'rgba('+r+','+gg+','+b+',0)');
  x.fillStyle=gr; x.fillRect(0,0,size||96,size||96); return c;
}
let GLOW = {};
function drawGlow(c,sprite,x,y,radius,alpha){
  if(alpha==null) alpha=1; if(alpha<=0.003) return;
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=alpha;
  c.drawImage(sprite,x-radius,y-radius,radius*2,radius*2); c.restore();
}
/* ---------- BG : 북유럽 목판화 × 오로라 빙하 ---------- */
/* ============================================================
   BG : 북유럽 목판화 × 오로라 빙하 — 다층 패럴랙스 배경 / 눈보라 / 오로라 / 서리 비네팅
   ============================================================ */
function srnd(seed){ let s=seed%2147483647; if(s<=0) s+=2147483646; return ()=>{ s=(s*16807)%2147483647; return (s-1)/2147483646; }; }
function hatchIn(c,x,y,w,h,gap,col){ c.save(); c.beginPath(); c.rect(x,y,w,h); c.clip(); c.strokeStyle=col||'rgba(10,20,30,.3)'; c.lineWidth=1; c.beginPath(); for(let i=-h;i<w;i+=gap){ c.moveTo(x+i,y+h); c.lineTo(x+i+h,y); } c.stroke(); c.restore(); }
function layerC(){ const cn=newCanvasEl(); cn.width=W*DPR; cn.height=H*DPR; const c=cn.getContext('2d'); c.setTransform(DPR,0,0,DPR,0,0); return {cn,c}; }

const BG={
  cache:{}, dirty:true, grain:null, vig:null, frost:null, ribbons:[], flakes:null,
  init(){
    // 한지/목판 그레인
    const gc=newCanvasEl(); gc.width=W; gc.height=H; const c=gc.getContext('2d');
    const R=srnd(9091);
    for(let i=0;i<2400;i++){ const x=R()*W, y=R()*H, a=0.015+R()*0.05; c.fillStyle=R()<0.5?'rgba(10,18,28,'+a+')':'rgba(255,250,240,'+(a*0.8)+')'; c.fillRect(x,y,1+R()*1.4,1); }
    for(let i=0;i<70;i++){ const y=R()*H; c.strokeStyle='rgba(12,20,30,'+(0.02+R()*0.03)+')'; c.lineWidth=0.8; c.beginPath(); c.moveTo(R()*W,y); c.lineTo(R()*W,y+R()*4-2); c.stroke(); }
    for(let i=0;i<10;i++){ const x=R()*W,y=R()*H,rr0=60+R()*120; const gr=c.createRadialGradient(x,y,0,x,y,rr0); gr.addColorStop(0,'rgba(255,240,215,'+(0.02+R()*0.025)+')'); gr.addColorStop(1,'rgba(255,240,215,0)'); c.fillStyle=gr; c.fillRect(x-rr0,y-rr0,rr0*2,rr0*2); }
    this.grain=gc;
    // 어두운 비네팅
    const vc=newCanvasEl(); vc.width=W; vc.height=H; const v=vc.getContext('2d');
    const vg=v.createRadialGradient(W/2,H*0.46,H*0.28,W/2,H*0.46,H*0.72); vg.addColorStop(0,'rgba(4,10,20,0)'); vg.addColorStop(0.7,'rgba(4,10,20,.26)'); vg.addColorStop(1,'rgba(3,8,16,.66)');
    v.fillStyle=vg; v.fillRect(0,0,W,H); this.vig=vc;
    // 서리 결정 비네팅(체온 저하)
    const fc=newCanvasEl(); fc.width=W; fc.height=H; const f=fc.getContext('2d');
    const eg=f.createLinearGradient(0,0,0,120); eg.addColorStop(0,'rgba(200,238,255,.85)'); eg.addColorStop(1,'rgba(200,238,255,0)'); f.fillStyle=eg; f.fillRect(0,0,W,120);
    const eg2=f.createLinearGradient(0,H,0,H-140); eg2.addColorStop(0,'rgba(200,238,255,.9)'); eg2.addColorStop(1,'rgba(200,238,255,0)'); f.fillStyle=eg2; f.fillRect(0,H-140,W,140);
    const eg3=f.createLinearGradient(0,0,130,0); eg3.addColorStop(0,'rgba(205,240,255,.88)'); eg3.addColorStop(1,'rgba(205,240,255,0)'); f.fillStyle=eg3; f.fillRect(0,0,130,H);
    const eg4=f.createLinearGradient(W,0,W-130,0); eg4.addColorStop(0,'rgba(205,240,255,.88)'); eg4.addColorStop(1,'rgba(205,240,255,0)'); f.fillStyle=eg4; f.fillRect(W-130,0,130,H);
    // 서리 고사리 결정(모서리 4곳)
    const fr=srnd(3131);
    const fern=(x,y,ang,len,depth)=>{ if(depth<=0||len<4) return; const x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
      f.strokeStyle='rgba(232,248,255,'+(0.35+0.12*depth)+')'; f.lineWidth=1.5*(depth/4)+0.6; f.beginPath(); f.moveTo(x,y); f.lineTo(x2,y2); f.stroke();
      const n=3+depth; for(let i=1;i<=n;i++){ const k=i/(n+1), bx=x+(x2-x)*k, by=y+(y2-y)*k, bl=len*(0.34-0.04*i);
        for(const s of [-1,1]){ fern(bx,by,ang+s*(0.7+fr()*0.25),bl,depth-1); } }
    };
    const corners=[[0,0,0.62],[W,0,Math.PI-0.62],[0,H,-0.62],[W,H,Math.PI+0.62]];
    corners.forEach(([cx,cy,a])=>{ for(let i=0;i<4;i++){ fern(cx,cy,a+(i-1.5)*0.33,56+fr()*30,3); } });
    // 결정 씨앗 문양
    for(let i=0;i<22;i++){ const side=i%4, k=fr(); let x,y; if(side===0){x=k*W;y=8+fr()*26;} else if(side===1){x=k*W;y=H-8-fr()*26;} else if(side===2){x=8+fr()*26;y=k*H;} else {x=W-8-fr()*26;y=k*H;}
      f.save(); f.translate(x,y); f.rotate(fr()*TAU); f.strokeStyle='rgba(236,250,255,.6)'; f.lineWidth=1; for(let j=0;j<3;j++){ f.rotate(TAU/3); f.beginPath(); f.moveTo(0,0); f.lineTo(0,5+fr()*4); f.stroke(); } f.restore(); }
    this.frost=fc;
    // 오로라 리본 텍스처 4종
    this.ribbons=[];
    const cols=[[70,240,180],[60,215,255],[150,120,255],[90,255,200]];
    cols.forEach((rgb,i)=>{
      const cn=newCanvasEl(); cn.width=48; cn.height=280; const rc=cn.getContext('2d');
      const gr=rc.createLinearGradient(0,0,0,280); gr.addColorStop(0,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0)'); gr.addColorStop(0.28,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0.5)'); gr.addColorStop(0.62,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0.85)'); gr.addColorStop(1,'rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+',0)');
      rc.fillStyle=gr; rc.fillRect(0,0,48,280);
      const rr2=srnd(400+i*77); for(let k=0;k<10;k++){ const x=rr2()*48, w=1+rr2()*3; rc.fillStyle='rgba('+rgb[0]+','+rgb[1]+','+rgb[2]+','+(0.25+rr2()*0.5)+')'; rc.fillRect(x,0,w,280); }
      this.ribbons.push(cn);
    });
    // 눈송이 3레이어(결정론적)
    const R2=srnd(8080), F={far:[],mid:[],near:[]};
    for(let i=0;i<56;i++) F.far.push({x:R2()*W,y:R2()*H,r:0.6+R2()*0.8,sp:20+R2()*26,ph:R2()*TAU,amp:3+R2()*8,a:0.35+R2()*0.35});
    for(let i=0;i<30;i++) F.mid.push({x:R2()*W,y:R2()*H,r:1.3+R2()*1.1,sp:46+R2()*40,ph:R2()*TAU,amp:8+R2()*12,a:0.5+R2()*0.3});
    for(let i=0;i<14;i++) F.near.push({x:R2()*W,y:R2()*H,r:2.4+R2()*2.2,sp:84+R2()*56,ph:R2()*TAU,amp:15+R2()*20,a:0.65+R2()*0.25});
    this.flakes=F;
    this.dirty=true;
  },
  /* ---------- 구역별 레이어 빌드 ---------- */
  build(zone){
    if(zone===0||zone==='0') return this.buildZ0();
    if(zone===1||zone==='1') return this.buildZ1();
    if(zone===2||zone==='2') return this.buildZ2();
    if(zone==='outpost') return this.buildOutpost();
    if(zone==='aurora') return this.buildAuroraSky();
    return this.buildZ0();
  },
  get(zone){
    const k=String(zone);
    if(this.dirty){ this.cache={}; this.dirty=false; }
    if(!this.cache[k]) this.cache[k]=this.build(zone);
    return this.cache[k];
  },
  buildZ0(){
    const R=srnd(3201), back=layerC(), c=back.c;
    let gr=c.createLinearGradient(0,0,0,340); gr.addColorStop(0,'#0a1630'); gr.addColorStop(0.4,'#1c3861'); gr.addColorStop(0.72,'#4c78a4'); gr.addColorStop(1,'#a8cadc');
    c.fillStyle=gr; c.fillRect(0,0,W,340);
    for(let i=0;i<64;i++){ const x=R()*W,y=R()*210,r=0.5+R()*1.1; c.globalAlpha=0.25+R()*0.6; c.fillStyle='#eaf6ff'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
    c.globalAlpha=1;
    let hg=c.createRadialGradient(296,232,4,296,232,96); hg.addColorStop(0,'rgba(240,250,255,.95)'); hg.addColorStop(0.22,'rgba(214,238,250,.75)'); hg.addColorStop(0.55,'rgba(160,205,230,.25)'); hg.addColorStop(1,'rgba(160,205,230,0)');
    c.fillStyle=hg; c.beginPath(); c.arc(296,232,96,0,TAU); c.fill();
    c.fillStyle='#eef8fd'; c.beginPath(); c.arc(296,232,26,0,TAU); c.fill();
    c.strokeStyle='rgba(255,255,255,.6)'; c.lineWidth=1.2; c.beginPath(); c.arc(296,232,33,0,TAU); c.stroke();
    c.fillStyle='rgba(22,44,76,.5)'; [[40,150,130,13],[200,112,150,10],[110,200,180,9],[250,176,120,8]].forEach(([x,y,w,h])=>{ c.beginPath(); c.ellipse(x,y,w,h,0,0,TAU); c.fill(); });
    const mt=(peaks,col,snow)=>{ poly(c,[[-10,360]].concat(peaks).concat([[W+10,360]])); c.fillStyle=col; c.fill();
      for(let i=1;i<peaks.length-1;i++){ const [px,py]=peaks[i]; if(py<286){ poly(c,[[px,py],[px+12,py+20],[px+4,py+16],[px-3,py+24],[px-11,py+18]]); c.fillStyle=snow; c.fill(); } } };
    mt([[-10,300],[28,232],[60,262],[96,190],[132,246],[168,214],[206,258],[248,206],[282,250],[318,196],[352,246],[392,300]],'#345379','#d7e9f3');
    mt([[-10,316],[30,270],[70,300],[110,258],[150,296],[195,268],[238,302],[286,262],[326,300],[364,274],[400,318]],'#25405f','#c3dceb');
    c.fillStyle='#152738'; for(let i=0;i<30;i++){ const x=i*13.6+R()*6, h=8+R()*10; poly(c,[[x-3.4,320],[x,320-h],[x+3.4,320]]); c.fill(); }
    c.strokeStyle='rgba(233,246,252,.85)'; c.lineWidth=1.4; c.beginPath(); for(let x=0;x<=W;x+=10){ const y=320+Math.sin(x*0.05)*3+Math.sin(x*0.13)*2; if(x===0)c.moveTo(x,y); else c.lineTo(x,y);} c.stroke();

    const gd=layerC(), q=gd.c;
    let gg=q.createLinearGradient(0,318,0,H); gg.addColorStop(0,'#bcd9e9'); gg.addColorStop(0.35,'#9fc1d8'); gg.addColorStop(0.7,'#84a8c2'); gg.addColorStop(1,'#6789a5');
    q.fillStyle=gg; q.fillRect(0,318,W,H-318);
    for(let i=0;i<8;i++){ const y=352+i*58+R()*14; q.beginPath(); q.moveTo(-10,y); q.bezierCurveTo(90,y-22-R()*12,250,y+20+R()*8,W+10,y-8); q.lineTo(W+10,y+32); q.bezierCurveTo(240,y+46,90,y+18,-10,y+30); q.closePath(); q.fillStyle='rgba(129,164,190,.5)'; q.fill();
      q.strokeStyle='rgba(238,249,255,.7)'; q.lineWidth=1.6; q.beginPath(); q.moveTo(-10,y); q.bezierCurveTo(90,y-22-R()*10,250,y+20+R()*8,W+10,y-8); q.stroke(); }
    q.strokeStyle='rgba(14,28,42,.14)'; q.lineWidth=1;
    for(let y=332;y<H;y+=8){ q.beginPath(); for(let x=0;x<=W;x+=13){ const yy=y+Math.sin(x*0.045+y*0.02)*2.4; if(x===0)q.moveTo(x,yy); else q.lineTo(x,yy);} q.stroke(); }
    q.save(); q.lineCap='round';
    q.strokeStyle='rgba(203,235,246,.72)'; q.lineWidth=32; q.beginPath(); q.moveTo(-20,470); q.bezierCurveTo(90,430,150,540,230,560); q.bezierCurveTo(300,576,340,520,410,548); q.stroke();
    q.strokeStyle='rgba(240,251,255,.85)'; q.lineWidth=2.5; q.beginPath(); q.moveTo(-20,452); q.bezierCurveTo(90,412,150,522,230,542); q.bezierCurveTo(300,558,340,502,410,530); q.stroke();
    q.strokeStyle='rgba(86,140,172,.65)'; q.lineWidth=20; q.setLineDash([16,10]); q.beginPath(); q.moveTo(-20,486); q.bezierCurveTo(100,446,160,556,240,576); q.bezierCurveTo(300,590,350,540,410,562); q.stroke(); q.setLineDash([]);
    q.restore();
    const pine=(x,y,h)=>{ q.fillStyle='#3a2a20'; q.fillRect(x-2.5,y-h*0.16,5,h*0.18); for(let k=0;k<3;k++){ const top=y-h*(0.45+0.22*k), half=h*(0.16+0.07*k); poly(q,[[x-half,top+h*0.3],[x,top-h*0.14],[x+half,top+h*0.3]]); q.fillStyle='#1b3147'; q.fill(); q.strokeStyle='#0c1a28'; q.lineWidth=1.2; q.stroke(); poly(q,[[x-half*0.55,top+h*0.12],[x,top-h*0.14],[x-half*0.15,top+h*0.16]]); q.fillStyle='rgba(238,249,255,.9)'; q.fill(); } };
    [[30,372,62],[352,436,70],[64,618,78],[330,640,84],[376,300,52],[16,300,46]].forEach(a=>pine(a[0],a[1],a[2]));
    const banner=(x,y,h,col)=>{ q.strokeStyle='#2a211c'; q.lineWidth=3; q.beginPath(); q.moveTo(x,y); q.lineTo(x,y-h); q.stroke(); q.fillStyle='#0e1c2a'; q.beginPath(); q.arc(x,y-h-2,3.4,0,TAU); q.fill(); poly(q,[[x,y-h+4],[x+20,y-h+8],[x+14,y-h+14],[x+20,y-h+20],[x+4,y-h+22],[x,y-h+20]]); q.fillStyle=col; q.fill(); q.strokeStyle='rgba(14,28,42,.7)'; q.lineWidth=1; q.stroke(); hatchIn(q,x+1,y-h+5,18,16,4,'rgba(14,28,42,.3)'); };
    banner(104,424,54,'#3b6ea3'); banner(286,336,44,'#a9413a'); banner(206,552,50,'#3b6ea3');
    const cairn=(x,y)=>{ [11,8.4,6].forEach((w,i)=>{ q.fillStyle=i%2?'#5b6f82':'#73889a'; q.beginPath(); q.ellipse(x,y-i*7,w,w*0.5,0,0,TAU); q.fill(); q.strokeStyle='#12222f'; q.lineWidth=1.2; q.stroke(); }); q.fillStyle='rgba(238,249,255,.85)'; q.beginPath(); q.ellipse(x-2,y-22,5,2.4,-0.2,0,TAU); q.fill(); };
    cairn(150,342); cairn(46,544); cairn(356,564);
    q.strokeStyle='rgba(14,28,42,.35)'; q.lineWidth=1.2; [[20,440,70,410,110,440,150,420],[230,610,280,580,330,600],[120,690,180,670,210,700,250,684]].forEach(a=>{ q.beginPath(); q.moveTo(a[0],a[1]); for(let i=2;i<a.length;i+=2) q.lineTo(a[i],a[i+1]); q.stroke(); });
    let vg=q.createLinearGradient(0,0,W,0); vg.addColorStop(0,'rgba(8,18,32,.5)'); vg.addColorStop(0.14,'rgba(8,18,32,0)'); vg.addColorStop(0.86,'rgba(8,18,32,0)'); vg.addColorStop(1,'rgba(8,18,32,.5)');
    q.fillStyle=vg; q.fillRect(0,0,W,H);
    return {back:back.cn, ground:gd.cn};
  },
  buildZ1(){
    const R=srnd(7719), back=layerC(), c=back.c;
    let gr=c.createLinearGradient(0,0,0,360); gr.addColorStop(0,'#02121d'); gr.addColorStop(0.45,'#082c3c'); gr.addColorStop(0.8,'#0f5b55'); gr.addColorStop(1,'#1a7a68');
    c.fillStyle=gr; c.fillRect(0,0,W,360);
    for(let i=0;i<70;i++){ const x=R()*W,y=R()*200,r=0.5+R()*1.1; c.globalAlpha=0.25+R()*0.6; c.fillStyle='#e8fff8'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); } c.globalAlpha=1;
    poly(c,[[-10,350],[40,250],[72,286],[120,214],[160,272],[210,232],[256,280],[306,222],[344,270],[400,340]]); c.fillStyle='#0d3b4c'; c.fill();
    poly(c,[[-10,350],[30,296],[84,320],[150,284],[220,314],[300,290],[360,318],[400,340]]); c.fillStyle='#0a2c3b'; c.fill();

    const gd=layerC(), q=gd.c;
    let rg=q.createLinearGradient(0,322,0,H); rg.addColorStop(0,'#16506a'); rg.addColorStop(0.3,'#123f56'); rg.addColorStop(0.7,'#0d2c3f'); rg.addColorStop(1,'#081c2c');
    q.fillStyle=rg; q.fillRect(0,322,W,H-322);
    for(let i=0;i<44;i++){ const y=340+R()*300, x=30+R()*300, w=20+R()*70; q.fillStyle='rgba(90,240,200,'+(0.05+R()*0.12)+')'; q.fillRect(x,y,w,2); }
    for(let i=0;i<12;i++){ const x=30+R()*330, y=360+R()*360, w=16+R()*34, h=6+R()*10; q.beginPath(); q.ellipse(x,y,w,h,R()*0.5-0.25,0,TAU); q.fillStyle='rgba(190,238,246,'+(0.12+R()*0.15)+')'; q.fill(); q.strokeStyle='rgba(220,250,255,.3)'; q.lineWidth=1; q.stroke(); }
    q.strokeStyle='rgba(160,235,240,.10)'; q.lineWidth=1; for(let y=340;y<H;y+=10){ q.beginPath(); q.moveTo(0,y); q.lineTo(W,y); q.stroke(); }
    q.strokeStyle='rgba(190,245,255,.4)'; q.lineWidth=1.2; [[60,520,120,480,170,510,240,470],[220,640,270,600,320,630,360,600],[40,700,90,676,140,710]].forEach(a=>{ q.beginPath(); q.moveTo(a[0],a[1]); for(let i=2;i<a.length;i+=2) q.lineTo(a[i],a[i+1]); q.stroke(); });
    const wall=(pts,facets)=>{ poly(q,pts); q.fillStyle='#0b2a3a'; q.fill(); q.strokeStyle='#04161f'; q.lineWidth=2; q.stroke();
      facets.forEach((f)=>{ poly(q,f[0]); q.fillStyle=f[1]; q.fill(); q.strokeStyle='rgba(160,240,240,.35)'; q.lineWidth=1; q.stroke(); });
      q.save(); poly(q,pts); q.clip(); q.strokeStyle='rgba(130,225,225,.12)'; q.lineWidth=1; for(let i=-200;i<W;i+=9){ q.beginPath(); q.moveTo(i,H); q.lineTo(i+260,0); q.stroke(); } q.restore(); };
    wall([[0,70],[54,104],[84,200],[56,300],[96,400],[50,520],[92,650],[44,800],[-10,800]],
      [[[[0,70],[54,104],[30,130],[0,120]],'#12455c'],[[[84,200],[56,300],[40,270],[56,190]],'#1a607a'],[[[96,400],[50,520],[36,470],[70,400]],'#144e66'],[[[92,650],[44,800],[20,700],[60,640]],'#1a5a74']]);
    wall([[390,40],[334,88],[306,190],[340,296],[292,410],[348,530],[300,660],[342,800],[400,800]],
      [[[[390,40],[334,88],[356,116],[390,100]],'#14506a'],[[[306,190],[340,296],[358,262],[336,180]],'#1d6c84'],[[[292,410],[348,530],[360,484],[320,400]],'#155670'],[[[300,660],[342,800],[368,706],[326,640]],'#1b607c']]);
    q.strokeStyle='#0d3546'; q.lineWidth=22; q.beginPath(); q.moveTo(56,106); q.quadraticCurveTo(195,10,334,88); q.stroke();
    q.strokeStyle='rgba(140,235,235,.45)'; q.lineWidth=2; q.beginPath(); q.moveTo(58,96); q.quadraticCurveTo(195,0,332,78); q.stroke();
    q.strokeStyle='rgba(4,22,31,.8)'; q.lineWidth=2; q.beginPath(); q.moveTo(56,118); q.quadraticCurveTo(195,22,334,100); q.stroke();
    const pillar=(x,y,h,w)=>{ poly(q,[[x-w/2,y],[x-w*0.2,y-h],[x,y-h-10],[x+w*0.25,y-h],[x+w/2,y]]); q.fillStyle='#1f6478'; q.fill(); q.strokeStyle='#061c26'; q.lineWidth=1.5; q.stroke(); poly(q,[[x-w*0.2,y-h],[x,y-h-10],[x-w*0.05,y-6],[x-w*0.28,y-6]]); q.fillStyle='rgba(190,245,245,.45)'; q.fill(); };
    pillar(118,420,78,26); pillar(268,352,60,20); pillar(214,520,92,30); pillar(64,560,70,24); pillar(330,600,84,26);
    const shard=(x,y,s,col)=>{ poly(q,[[x-s*0.4,y],[x,y-s*1.8],[x+s*0.4,y]]); q.fillStyle=col; q.fill(); q.strokeStyle='rgba(6,24,34,.8)'; q.lineWidth=1.2; q.stroke(); poly(q,[[x,y-s*1.8],[x-s*0.1,y-s*0.5],[x-s*0.4,y]]); q.fillStyle='rgba(220,255,255,.35)'; q.fill(); };
    shard(24,600,12,'#2aa7a0'); shard(36,610,8,'#3fd6c4'); shard(366,470,11,'#2aa7a0'); shard(378,484,7,'#59e5d6'); shard(96,330,7,'#2aa7a0');
    let vg=q.createLinearGradient(0,0,W,0); vg.addColorStop(0,'rgba(2,10,18,.55)'); vg.addColorStop(0.16,'rgba(2,10,18,0)'); vg.addColorStop(0.84,'rgba(2,10,18,0)'); vg.addColorStop(1,'rgba(2,10,18,.55)');
    q.fillStyle=vg; q.fillRect(0,0,W,H);
    return {back:back.cn, ground:gd.cn};
  },
  buildZ2(){
    const R=srnd(5521), back=layerC(), c=back.c;
    let gr=c.createLinearGradient(0,0,0,420); gr.addColorStop(0,'#03061a'); gr.addColorStop(0.5,'#0a1434'); gr.addColorStop(1,'#142e5c');
    c.fillStyle=gr; c.fillRect(0,0,W,420);
    [[60,360,210,40,'#123163'],[120,360,250,34,'#173a72'],[300,360,230,44,'#123163'],[350,370,260,30,'#173a72'],[195,360,270,28,'#1b4380']].forEach(([x,b,t,w,col])=>{ poly(c,[[x-w/2,b],[x-w*0.15,t+w*0.4],[x,t],[x+w*0.2,t+w*0.5],[x+w/2,b]]); c.fillStyle=col; c.fill(); });
    const bx=195,by=300;
    let fg=c.createRadialGradient(bx,by-30,4,bx,by-30,96); fg.addColorStop(0,'rgba(255,180,90,.75)'); fg.addColorStop(0.3,'rgba(255,140,60,.35)'); fg.addColorStop(1,'rgba(255,120,40,0)');
    c.fillStyle=fg; c.beginPath(); c.arc(bx,by-30,96,0,TAU); c.fill();
    c.fillStyle='#0c1730'; c.beginPath(); c.moveTo(bx-62,by); c.lineTo(bx+62,by); c.lineTo(bx+44,by+30); c.lineTo(bx-44,by+30); c.closePath(); c.fill();
    c.fillStyle='#101f3f'; c.fillRect(bx-14,by+30,28,60); c.beginPath(); c.ellipse(bx,by+92,36,10,0,0,TAU); c.fill();
    c.strokeStyle='rgba(255,170,90,.5)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(bx-62,by); c.lineTo(bx+62,by); c.stroke();
    c.fillStyle='rgba(255,170,80,.7)'; c.beginPath(); c.ellipse(bx,by-8,12,16,0,0,TAU); c.fill();
    c.fillStyle='rgba(255,235,170,.75)'; c.beginPath(); c.ellipse(bx,by-4,6,10,0,0,TAU); c.fill();
    for(let i=0;i<16;i++){ const x=20+R()*350, h=20+R()*46, y=364+R()*12, w=8+R()*14; poly(c,[[x-w/2,y],[x,y-h],[x+w/2,y]]); c.fillStyle=i%2?'#1d4488':'#2558a8'; c.globalAlpha=0.6; c.fill(); c.globalAlpha=1; }

    const gd=layerC(), q=gd.c;
    let fl=q.createLinearGradient(0,330,0,H); fl.addColorStop(0,'#173263'); fl.addColorStop(0.4,'#122650'); fl.addColorStop(0.8,'#0b1a3a'); fl.addColorStop(1,'#07122a');
    q.fillStyle=fl; q.fillRect(0,330,W,H-330);
    for(let i=0;i<10;i++){ const y=350+i*44+R()*14; q.strokeStyle='rgba(110,220,255,'+(0.06+R()*0.07)+')'; q.lineWidth=1.4; q.beginPath(); q.moveTo(-10,y); q.bezierCurveTo(100,y-14,260,y+12,W+10,y-6); q.stroke(); }
    q.lineCap='round';
    [[20,470,90,430,150,462,210,420,280,452],[200,600,250,560,310,590,370,552],[60,700,120,672,180,706,240,676]].forEach(a=>{ q.strokeStyle='rgba(110,225,255,.55)'; q.lineWidth=2; q.beginPath(); q.moveTo(a[0],a[1]); for(let i=2;i<a.length;i+=2) q.lineTo(a[i],a[i+1]); q.stroke(); q.strokeStyle='rgba(210,248,255,.5)'; q.lineWidth=0.8; q.beginPath(); q.moveTo(a[0],a[1]); for(let i=2;i<a.length;i+=2) q.lineTo(a[i],a[i+1]); q.stroke(); });
    q.strokeStyle='rgba(150,220,255,.07)'; q.lineWidth=1; for(let y=336;y<H;y+=9){ q.beginPath(); q.moveTo(0,y); q.lineTo(W,y); q.stroke(); }
    const crystal=(x,y,h,w,c1,c2,c3)=>{ poly(q,[[x-w*0.5,y],[x-w*0.22,y-h*0.72],[x-w*0.1,y-h],[x+w*0.12,y-h*0.94],[x+w*0.34,y-h*0.62],[x+w*0.5,y]]); q.fillStyle=c1; q.fill(); q.strokeStyle='#05122c'; q.lineWidth=1.6; q.stroke();
      poly(q,[[x-w*0.1,y-h],[x-w*0.02,y-h*0.4],[x-w*0.5,y]]); q.fillStyle=c2; q.fill();
      poly(q,[[x+w*0.12,y-h*0.94],[x+w*0.34,y-h*0.62],[x+w*0.5,y],[x+w*0.06,y-h*0.45]]); q.fillStyle=c3; q.fill();
      q.strokeStyle='rgba(220,250,255,.55)'; q.lineWidth=1; q.beginPath(); q.moveTo(x-w*0.1,y-h); q.lineTo(x+w*0.06,y-h*0.45); q.lineTo(x+w*0.12,y-h*0.94); q.stroke();
      hatchIn(q,x-w*0.5,y-h,w,h,5,'rgba(5,18,44,.35)'); };
    crystal(56,540,150,54,'#2f66b0','#63d8f2','#3f7fd8');
    crystal(30,620,110,40,'#5a48b8','#a98cff','#6f7ff0');
    crystal(338,560,160,58,'#2f66b0','#63d8f2','#3f7fd8');
    crystal(366,660,104,38,'#5a48b8','#a98cff','#6f7ff0');
    crystal(110,350,70,26,'#2a5fa6','#7fe6ff','#3f7fd8');
    crystal(286,344,60,22,'#2a5fa6','#7fe6ff','#3f7fd8');
    const stalag=(pts,col)=>{ poly(q,pts); q.fillStyle=col; q.fill(); q.strokeStyle='#04102a'; q.lineWidth=1.5; q.stroke(); };
    stalag([[0,800],[0,640],[22,700],[36,800]],'#16284f'); stalag([[390,800],[390,620],[362,690],[348,800]],'#16284f');
    const stal=(pts)=>{ poly(q,pts); q.fillStyle='#0c1a3a'; q.fill(); q.strokeStyle='rgba(90,170,255,.25)'; q.lineWidth=1; q.stroke(); };
    stal([[14,0],[46,0],[30,104]]); stal([[70,0],[92,0],[82,72]]); stal([[286,0],[326,0],[306,128]]); stal([[340,0],[372,0],[356,90]]); stal([[150,0],[172,0],[161,54]]);
    let vg=q.createLinearGradient(0,0,W,0); vg.addColorStop(0,'rgba(2,5,16,.6)'); vg.addColorStop(0.15,'rgba(2,5,16,0)'); vg.addColorStop(0.85,'rgba(2,5,16,0)'); vg.addColorStop(1,'rgba(2,5,16,.6)');
    q.fillStyle=vg; q.fillRect(0,0,W,H);
    return {back:back.cn, ground:gd.cn, glows:[[56,430,'cyan',105],[338,440,'cyan',115],[30,570,'violet',85],[366,610,'violet',85]]};
  },
  buildOutpost(){
    const R=srnd(6112), back=layerC(), c=back.c;
    let gr=c.createLinearGradient(0,0,0,H); gr.addColorStop(0,'#2a1d1a'); gr.addColorStop(0.5,'#3a2820'); gr.addColorStop(1,'#1c1310');
    c.fillStyle=gr; c.fillRect(0,0,W,H);
    for(let x=0;x<W;x+=34){ c.fillStyle=(x/34)%2?'rgba(20,12,8,.25)':'rgba(255,210,150,.05)'; c.fillRect(x,0,34,H); c.strokeStyle='rgba(12,8,6,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(x,0); c.lineTo(x,H); c.stroke(); }
    for(let i=0;i<90;i++){ const x=R()*W, y=R()*H; c.strokeStyle='rgba(12,8,6,.18)'; c.lineWidth=1; c.beginPath(); c.moveTo(x,y); c.lineTo(x+R()*40-20,y+R()*30); c.stroke(); }
    c.fillStyle='#0b1c34'; c.fillRect(34,110,120,150); c.strokeStyle='#1a100c'; c.lineWidth=8; c.strokeRect(34,110,120,150);
    let wg=c.createLinearGradient(0,110,0,260); wg.addColorStop(0,'#0e2146'); wg.addColorStop(1,'#3b6a92'); c.fillStyle=wg; c.fillRect(38,114,112,142);
    for(let i=0;i<44;i++){ c.fillStyle='rgba(235,248,255,'+(0.3+R()*0.5)+')'; c.beginPath(); c.arc(40+R()*108,116+R()*138,0.8+R()*1.6,0,TAU); c.fill(); }
    c.fillStyle='#1a100c'; c.fillRect(92,114,5,142); c.fillRect(38,182,112,5);
    c.fillStyle='#3a3a44'; c.beginPath(); c.moveTo(238,420); c.lineTo(238,300); c.quadraticCurveTo(300,240,362,300); c.lineTo(362,420); c.closePath(); c.fill(); c.strokeStyle='#14161c'; c.lineWidth=3; c.stroke();
    c.fillStyle='#0c0c12'; c.beginPath(); c.moveTo(262,420); c.lineTo(262,318); c.quadraticCurveTo(300,276,338,318); c.lineTo(338,420); c.closePath(); c.fill();
    hatchIn(c,238,290,124,130,8,'rgba(10,12,18,.35)');
    let fgl=c.createRadialGradient(300,390,8,300,390,240); fgl.addColorStop(0,'rgba(255,170,80,.6)'); fgl.addColorStop(0.35,'rgba(255,140,60,.24)'); fgl.addColorStop(1,'rgba(255,120,40,0)');
    c.fillStyle=fgl; c.fillRect(0,120,W,H-120);
    c.fillStyle='#ff9a3a'; c.beginPath(); c.moveTo(272,412); c.quadraticCurveTo(280,360,300,352); c.quadraticCurveTo(320,360,328,412); c.closePath(); c.fill();
    c.fillStyle='#ffd27a'; c.beginPath(); c.moveTo(286,412); c.quadraticCurveTo(292,380,300,372); c.quadraticCurveTo(310,382,314,412); c.closePath(); c.fill();
    c.fillStyle='#241812'; c.fillRect(0,600,W,H-600); for(let y=620;y<H;y+=50){ c.strokeStyle='rgba(10,6,4,.6)'; c.lineWidth=2; c.beginPath(); c.moveTo(0,y); c.lineTo(W,y); c.stroke(); }
    c.fillStyle='#9c3a2e'; poly(c,[[150,96],[196,96],[196,250],[173,228],[150,250]]); c.fill(); c.strokeStyle='#3a1410'; c.lineWidth=2; c.stroke();
    hatchIn(c,150,96,46,150,5,'rgba(40,12,10,.3)');
    c.fillStyle='#2c1c14'; c.fillRect(60,520,170,16); c.fillRect(70,536,12,84); c.fillRect(206,536,12,84);
    c.save(); c.translate(112,512); c.rotate(-0.06); c.fillStyle='#e8d8b4'; c.fillRect(0,0,46,34); c.strokeStyle='#5a3a22'; c.lineWidth=1.5; c.strokeRect(0,0,46,34); c.fillStyle='rgba(90,58,34,.5)'; c.fillRect(5,6,36,2); c.fillRect(5,12,36,2); c.fillRect(5,18,24,2); c.restore();
    let vg=c.createRadialGradient(195,420,120,195,420,520); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(4,4,8,.72)'); c.fillStyle=vg; c.fillRect(0,0,W,H);
    return {back:back.cn, ground:null};
  },
  buildAuroraSky(){
    const R=srnd(2244), back=layerC(), c=back.c;
    let gr=c.createLinearGradient(0,0,0,470); gr.addColorStop(0,'#030a20'); gr.addColorStop(0.42,'#0a244c'); gr.addColorStop(0.76,'#14506b'); gr.addColorStop(0.94,'#c97a44'); gr.addColorStop(1,'#f2b46a');
    c.fillStyle=gr; c.fillRect(0,0,W,470);
    for(let i=0;i<80;i++){ const x=R()*W,y=R()*300,r=0.5+R()*1.1; c.globalAlpha=0.25+R()*0.6; c.fillStyle='#eaf6ff'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); } c.globalAlpha=1;
    poly(c,[[-10,470],[30,400],[70,430],[120,368],[170,420],[230,380],[286,424],[340,372],[400,440]]); c.fillStyle='#122a48'; c.fill();
    poly(c,[[-10,470],[50,436],[130,452],[210,428],[300,448],[400,444]]); c.fillStyle='#0d2038'; c.fill();
    // 지평선 여명 빛살
    let dg=c.createRadialGradient(195,452,4,195,452,190); dg.addColorStop(0,'rgba(255,214,150,.75)'); dg.addColorStop(0.35,'rgba(255,170,90,.30)'); dg.addColorStop(1,'rgba(255,150,70,0)');
    c.fillStyle=dg; c.fillRect(0,300,W,170);
    const gd=layerC(), q=gd.c;
    let gg=q.createLinearGradient(0,436,0,H); gg.addColorStop(0,'#f0c084'); gg.addColorStop(0.10,'#c9bfae'); gg.addColorStop(0.32,'#8ea9bd'); gg.addColorStop(0.68,'#5f7f98'); gg.addColorStop(1,'#3d5b74');
    q.fillStyle=gg; q.fillRect(0,436,W,H-436);
    // 눈더미 능선
    for(let i=0;i<6;i++){ const y=468+i*56+R()*10; q.beginPath(); q.moveTo(-10,y); q.bezierCurveTo(100,y-18-R()*10,260,y+14+R()*8,W+10,y-8); q.lineTo(W+10,y+26); q.bezierCurveTo(240,y+40,90,y+14,-10,y+26); q.closePath(); q.fillStyle='rgba(52,84,110,.32)'; q.fill();
      q.strokeStyle='rgba(255,232,196,.6)'; q.lineWidth=1.6; q.beginPath(); q.moveTo(-10,y); q.bezierCurveTo(100,y-18-R()*8,260,y+14+R()*8,W+10,y-8); q.stroke(); }
    // 작은 초소 실루엣 + 등불
    q.fillStyle='#152a40'; q.fillRect(52,398,60,34); poly(q,[[46,398],[82,374],[118,398]]); q.fill(); q.fillRect(96,384,8,18);
    [[62,412],[76,412],[90,412],[104,412]].forEach(([x,y])=>{ q.fillStyle='#ffd27a'; q.fillRect(x-2,y-2,4,5); });
    // 삐죽한 전나무 실루엣
    const pine=(x,y,h)=>{ for(let k=0;k<3;k++){ const top=y-h*(0.45+0.22*k), half=h*(0.16+0.07*k); poly(q,[[x-half,top+h*0.3],[x,top-h*0.14],[x+half,top+h*0.3]]); q.fillStyle='#15293c'; q.fill(); } };
    [[28,520,64],[362,540,70],[70,640,80],[330,660,86],[18,470,44],[374,464,48]].forEach(a=>pine(a[0],a[1],a[2]));
    q.strokeStyle='rgba(20,36,54,.22)'; q.lineWidth=1; for(let y=452;y<H;y+=9){ q.beginPath(); q.moveTo(0,y); q.lineTo(W,y); q.stroke(); }
    let vg=q.createLinearGradient(0,0,W,0); vg.addColorStop(0,'rgba(8,16,30,.45)'); vg.addColorStop(0.16,'rgba(8,16,30,0)'); vg.addColorStop(0.84,'rgba(8,16,30,0)'); vg.addColorStop(1,'rgba(8,16,30,.45)');
    q.fillStyle=vg; q.fillRect(0,0,W,H);
    return {back:back.cn, ground:gd.cn, dawn:true};
  },
  /* ---------- 오로라 (동적) ---------- */
  drawAurora(c,t,strength,topY,spanH){
    if(strength<=0) return;
    topY=topY==null?18:topY; spanH=spanH||190;
    c.save(); c.globalCompositeOperation='lighter';
    for(let pass=0;pass<2;pass++){
      const wcol=pass?26:14, step=pass?20:14, am=pass?0.55:0.95;
      for(let i=0;i<4;i++){
        const tex=this.ribbons[i], base=topY+22+i*24, amp=16+i*7, wl=0.016+i*0.004, sp=0.35+i*0.11, ph=i*1.9;
        for(let x=-20;x<W+24;x+=step){
          const cy=base+Math.sin(x*wl+t*sp+ph)*amp+Math.sin(x*0.031-t*sp*0.7+i)*7;
          const h=spanH*(0.75+0.25*Math.sin(x*0.02+t*0.4+i*2));
          const a=am*strength*(0.20+0.13*Math.sin(x*0.027+t*0.6+i*1.3))*(0.65+0.35*Math.sin(t*0.3+i));
          if(a<=0.012) continue;
          c.globalAlpha=Math.min(1,a);
          c.drawImage(tex, x, cy-h*0.62, wcol, h);
        }
      }
    }
    c.restore();
  },
  /* ---------- 눈보라 3레이어 ---------- */
  drawSnow(c,t,intensity,front){
    const F=this.flakes; if(!F||!intensity) return;
    const layers=front?['near']:['far','mid'];
    c.save();
    for(const ln of layers){
      const arr=F[ln];
      for(const f of arr){
        const yy=((f.y+t*f.sp)%(H+50))-25;
        const xx=(((f.x+Math.sin(t*0.6+f.ph)*f.amp+t*11)%(W+50))+W+50)%(W+50)-25;
        c.globalAlpha=Math.min(1,f.a*intensity);
        c.fillStyle=ln==='near'?'#f4fbff':'#e4f3fb';
        if(ln==='near'&&intensity>0.4){ c.strokeStyle='rgba(240,250,255,'+(0.32*intensity)+')'; c.lineWidth=f.r*0.55; c.beginPath(); c.moveTo(xx,yy); c.lineTo(xx-1.4,yy-f.r*1.7); c.stroke(); }
        c.beginPath(); c.arc(xx,yy,f.r,0,TAU); c.fill();
      }
    }
    c.restore();
  },
  drawMotes(c,t,intensity){
    if(intensity<=0) return;
    c.save(); c.globalCompositeOperation='lighter';
    for(let i=0;i<26;i++){
      const ph=i*1.37, x=((i*61.7+Math.sin(t*0.3+ph)*30+t*8)%(W+20))-10, y=H-((t*(8+ (i%5)*4)+i*83)%(H+60));
      const a=intensity*(0.25+0.3*Math.sin(t*1.3+ph));
      if(a<=0) continue;
      c.globalAlpha=a; c.fillStyle=i%3===0?'#ffd27a':'#8fe6ff'; c.beginPath(); c.arc(x,y,1.1+(i%3)*0.5,0,TAU); c.fill();
    }
    c.restore();
  },
  /* ---------- 메인 배경 그리기 ---------- */
  draw(c,t,zone,opt){
    opt=opt||{};
    if(!this.flakes) this.init();
    const Z=this.get(zone), px=opt.px||0, py=opt.py||0;
    const key=String(zone);
    // 뒤 레이어
    c.drawImage(Z.back, -W*0.02+px*5, -H*0.01+py*3, W*1.04, H*1.02);
    if(key==='0'){ // 별 반짝 + 옅은 오로라
      this.drawAurora(c,t,0.22,10,150);
      c.save(); c.globalCompositeOperation='lighter';
      for(let i=0;i<12;i++){ const x=(i*97)%W, y=20+(i*53)%150, a=0.2+0.3*Math.sin(t*1.6+i*2.1); if(a>0){ c.globalAlpha=a; c.fillStyle='#eaf6ff'; c.beginPath(); c.arc(x,y,1.2,0,TAU); c.fill(); } }
      c.restore();
    } else if(key==='1'){
      this.drawAurora(c,t,0.95,8,190);
    } else if(key==='2'){
      // 크리스탈 맥동 + 먼 대화로 불빛
      drawGlow(c,GLOW.warm,195,270,80+6*Math.sin(t*2),0.35+0.1*Math.sin(t*3));
      if(Z.glows) for(const [gx,gy,col,r] of Z.glows){ drawGlow(c,GLOW[col],gx,gy,r+8*Math.sin(t*1.4+gx),0.30+0.13*Math.sin(t*1.8+gx*0.1)); }
    } else if(key==='outpost'){
      // 벽난로 불꽃 일렁임 + 불티
      c.save(); c.globalCompositeOperation='lighter';
      for(let i=0;i<3;i++){ const fl=10+4*Math.sin(t*11+i*2.1)+2*Math.sin(t*23+i), fx=300+Math.sin(t*7+i)*4-8+i*8; c.globalAlpha=0.65; c.fillStyle=i===0?'#ffb44a':'#ffe9a8'; c.beginPath(); c.ellipse(fx,394-fl*0.6,7-fl*0.25,fl,0,0,TAU); c.fill(); }
      c.restore();
      drawGlow(c,GLOW.warm,300,388,150+10*Math.sin(t*9),0.42+0.08*Math.sin(t*13));
    } else if(key==='aurora'){
      this.drawAurora(c,t,1.25,6,200);
      drawGlow(c,GLOW.warm,195,436,150,0.35);
    }
    // 앞 레이어(지면)
    if(Z.ground) c.drawImage(Z.ground, -W*0.02+px*12, -H*0.01+py*7, W*1.04, H*1.02);
    // 눈 / 얼음 가루
    if(opt.snow!=null && opt.snow>0){
      if(key==='2'){ this.drawMotes(c,t,opt.snow*1.1); this.drawSnow(c,t,opt.snow*0.4,false); }
      else this.drawSnow(c,t,opt.snow,false);
    }
    // 한지/목판 그레인
    if(this.grain){ c.save(); c.globalAlpha=0.6; c.drawImage(this.grain,0,0,W,H); c.restore(); }
  },
  frontFX(c,t,zone,opt){
    opt=opt||{}; const key=String(zone);
    if(opt.snow!=null && opt.snow>0){
      if(key==='2'){ this.drawSnow(c,t,opt.snow*0.5,true); this.drawMotes(c,t,opt.snow*0.8); }
      else this.drawSnow(c,t,opt.snow,true);
    }
  },
  frostOverlay(c,heat){
    const cold=clamp((55-heat)/55,0,1);
    if(cold>0.01 && this.frost){ c.save(); c.globalAlpha=cold*0.92; c.drawImage(this.frost,0,0,W,H); c.restore(); }
    return cold;
  },
  vignette(c,alpha){ if(this.vig){ c.save(); c.globalAlpha=alpha==null?1:alpha; c.drawImage(this.vig,0,0,W,H); c.restore(); } },
};
/* ---------- GameSprites + 초상화 6인 ---------- */
/* ============================================================
   GameSprites : 아르민·하얀 송곳니·적·보스·화로·투사체 — Canvas 2D 절차 드로잉
   ============================================================ */
const GameSprites={
  palette:Object.assign({},PAL_DEFAULT),
  bg(c,t,zone,opt){ BG.draw(c,t,zone,opt); },
  shadow(c,x,y,r){ c.fillStyle='rgba(6,14,24,.38)'; c.beginPath(); c.ellipse(x,y,r,r*0.36,0,0,TAU); c.fill(); },

  hunter(c,x,y,t,st){
    st=st||{}; const P=this.palette; const face=st.facing||1; const moving=!!st.moving;
    const ph=t*(moving?11:2.4);
    const bob=moving?Math.abs(Math.sin(ph))*1.5:Math.sin(ph)*0.45;
    this.shadow(c,x,y+1,12);
    c.save(); c.translate(x,y-bob);
    // 다리
    const la=Math.sin(ph)*(moving?4.4:0), lb=-la;
    c.lineCap='round'; c.strokeStyle=P.ink; c.lineWidth=5.4;
    c.beginPath(); c.moveTo(-3.5,-13); c.lineTo(-4+la,-2.4); c.stroke();
    c.beginPath(); c.moveTo(3.5,-13); c.lineTo(4+lb,-2.4); c.stroke();
    c.strokeStyle='#2c3d50'; c.lineWidth=3.2;
    c.beginPath(); c.moveTo(-3.5,-13); c.lineTo(-4+la,-2.4); c.stroke();
    c.beginPath(); c.moveTo(3.5,-13); c.lineTo(4+lb,-2.4); c.stroke();
    c.fillStyle='#3a2a20'; c.beginPath(); c.ellipse(-4+la,-0.8,4.6,2.5,0,0,TAU); c.fill();
    c.beginPath(); c.ellipse(4+lb,-0.8,4.6,2.5,0,0,TAU); c.fill();
    // 망토(관절형 물리: 뒤로 흐르는 3절 커브, 이동/대시 시 더 길게)
    const flow=moving?1:0.35, dashK=st.dash>0?1:0;
    const cl=13+flow*7+dashK*11;
    const w1=Math.sin(t*7)*3*flow, w2=Math.sin(t*6+1)*4*flow;
    c.beginPath(); c.moveTo(-face*4,-22);
    c.quadraticCurveTo(-face*(cl*0.55), -20+w1, -face*(cl*0.95), -13+w2);
    c.quadraticCurveTo(-face*(cl+4), -5+w2*0.6, -face*(cl+1), -2+w2*0.4);
    c.quadraticCurveTo(-face*(cl*0.4), -3, -face*1,-7);
    c.closePath(); c.fillStyle='#7c3329'; c.fill(); c.strokeStyle=P.ink; c.lineWidth=1.6; c.lineJoin='round'; c.stroke();
    hatchIn(c,-face*(cl+2)*0.5, -22, face*(cl+2), 20, 4, 'rgba(20,10,8,.35)');
    // 몸통
    fillRR(c,-7.5,-24,15,14,4,'#4c3c2e'); strokeRR(c,-7.5,-24,15,14,4,P.ink,1.6);
    // 단추/가죽끈
    c.strokeStyle='#c9a878'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-face*1,-23); c.lineTo(face*2,-12); c.stroke();
    // 숄(주황)
    fillRR(c,-7.5,-27,15,6.4,3,'#e0713a'); strokeRR(c,-7.5,-27,15,6.4,3,P.ink,1.4);
    // 두건 + 얼굴
    c.fillStyle=P.hood; c.beginPath(); c.arc(face*1.2,-31.5,9.4,Math.PI*0.92,Math.PI*2.08); c.lineTo(face*1.2+8.4,-23.5); c.lineTo(face*1.2-8.4,-23.5); c.closePath(); c.fill(); c.strokeStyle=P.ink; c.lineWidth=1.6; c.stroke();
    hatchIn(c,-9,-40,20,17,4,'rgba(20,10,8,.28)');
    c.fillStyle='#f0cfa8'; c.beginPath(); c.arc(face*1.8,-29.2,5.6,0,TAU); c.fill(); c.strokeStyle=P.ink; c.lineWidth=1.3; c.stroke();
    // 눈
    c.fillStyle=P.ink; c.fillRect(face*1.8+face*0.3-0.9,-30.4,1.9,2.1); c.fillRect(face*1.8+face*2.9-0.9,-30.4,1.9,2.1);
    // 입김
    if(moving && Math.floor(t*2)%3===0){ c.fillStyle='rgba(230,246,255,.35)'; c.beginPath(); c.arc(face*8,-27,2.6+Math.sin(t*8),0,TAU); c.fill(); }
    // 도끼(스윙 궤적)
    const swingMax=0.2, swing=st.swing||0;
    let ang=-0.85;
    if(swing>0){ const k=1-clamp(swing/swingMax,0,1); ang=lerp(-1.65,1.25,easeOut(k)); }
    c.save(); c.translate(face*6.5,-21); c.scale(face,1); c.rotate(ang);
    c.strokeStyle='#6b4a30'; c.lineWidth=2.8; c.lineCap='round'; c.beginPath(); c.moveTo(-2,0); c.lineTo(18,0); c.stroke();
    c.strokeStyle=P.ink; c.lineWidth=1.1; c.beginPath(); c.moveTo(-2,0); c.lineTo(18,0); c.stroke();
    // 도끼날(수염형 축두 — 외날 넓은 도끼)
    c.fillStyle='#dbeaf3'; c.beginPath(); c.moveTo(12,-2.6); c.lineTo(19,-9.5); c.lineTo(26,-8.5); c.lineTo(24.4,-1.2); c.lineTo(27.5,1.4); c.lineTo(24,7.6); c.lineTo(17,8); c.lineTo(12,3); c.closePath(); c.fill(); c.strokeStyle=P.ink; c.lineWidth=1.4; c.lineJoin='round'; c.stroke();
    c.strokeStyle='rgba(255,255,255,.9)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(25.2,-7.6); c.quadraticCurveTo(23.6,-1.2,26.6,1.4); c.quadraticCurveTo(23.4,7,18,7.6); c.stroke();
    c.strokeStyle='rgba(90,120,145,.55)'; c.lineWidth=0.9; c.beginPath(); c.moveTo(14,-1); c.lineTo(22,-3); c.moveTo(14,1.6); c.lineTo(22,4.4); c.stroke();
    if(swing>0){ const k=clamp(swing/swingMax,0,1); c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=k*0.75; c.strokeStyle='#cfeaff'; c.lineWidth=7*k+1; c.beginPath(); c.arc(0,0,23,-1.5,ang); c.stroke(); c.restore(); }
    c.restore();
    // 패리 링
    if(st.parry>0){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.75; c.strokeStyle='#9fe2ff'; c.lineWidth=2.4; c.beginPath(); c.arc(0,-14,19+Math.sin(t*22)*1.6,0,TAU); c.stroke(); c.restore(); }
    c.restore();
    // 대시 잔상 스트릭
    if(dashK>0){ c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.5; c.strokeStyle='#bfe9ff'; c.lineWidth=3; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(x-face*(14+i*7),y-16+i*6); c.lineTo(x-face*(30+i*10),y-16+i*6); c.stroke(); } c.restore(); }
  },

  fangs(c,x,y,t,facing,moving){
    this.shadow(c,x,y+1,11);
    c.save(); c.translate(x,y); c.scale(facing||1,1);
    const ph=t*(moving?10:2.6), bob=moving?Math.abs(Math.sin(ph))*1.4:Math.sin(ph)*0.4;
    // 꼬리
    c.strokeStyle='#0e1c2a'; c.lineWidth=5; c.lineCap='round'; c.beginPath(); c.moveTo(-13,-10-bob); c.quadraticCurveTo(-20,-16-bob+Math.sin(t*8)*3,-22,-9-bob); c.stroke();
    c.strokeStyle='#d3e3ee'; c.lineWidth=3; c.beginPath(); c.moveTo(-13,-10-bob); c.quadraticCurveTo(-20,-16-bob+Math.sin(t*8)*3,-22,-9-bob); c.stroke();
    // 몸통
    c.fillStyle='#e7f0f5'; c.beginPath(); c.ellipse(-2,-11-bob,13,6.5,0,0,TAU); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.6; c.stroke();
    hatchIn(c,-13,-16-bob,24,11,3.5,'rgba(130,165,190,.4)');
    // 다리
    const la=Math.sin(ph)*3;
    c.strokeStyle='#b8cfdd'; c.lineWidth=3.2; c.beginPath(); c.moveTo(-8,-7-bob); c.lineTo(-9+la,-1); c.stroke(); c.beginPath(); c.moveTo(6,-7-bob); c.lineTo(7-la,-1); c.stroke();
    // 머리
    c.fillStyle='#eef5f8'; c.beginPath(); c.arc(11,-17-bob,6.4,0,TAU); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.5; c.stroke();
    c.beginPath(); c.moveTo(15,-19-bob); c.lineTo(22,-15-bob); c.lineTo(15,-12-bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#1a2430'; c.beginPath(); c.arc(22,-15-bob,1.5,0,TAU); c.fill();
    c.fillStyle='#eef5f8'; c.beginPath(); c.moveTo(7,-22-bob); c.lineTo(8.4,-28.5-bob); c.lineTo(12,-23-bob); c.closePath(); c.fill(); c.stroke();
    c.fillStyle='#ffb84d'; c.beginPath(); c.arc(13,-18-bob,1.5,0,TAU); c.fill();
    c.strokeStyle='#c98b8b'; c.lineWidth=1; c.beginPath(); c.moveTo(10,-21-bob); c.lineTo(13,-15-bob); c.stroke();
    c.restore();
  },

  enemy(c,e,t){ if(!e||e.dead) return;
    if(e.type==='wolf') this.wolf(c,e,t,1,'#d5e7f2','#8fb2c9','#ff5a4a');
    else if(e.type==='svyr') this.wolf(c,e,t,2.7,'#eef6fa','#9fc4dc',e.phase===2?'#ff7a4a':'#7fe3ff',true);
    else if(e.type==='golem') this.golem(c,e,t,1,false);
    else if(e.type==='krimso') this.golem(c,e,t,2.2,true);
    else if(e.type==='jotun') this.jotun(c,e,t);
    else if(e.type==='arnol') this.arnol(c,e,t);
  },

  wolf(c,e,t,s,col,shade,eyeCol,boss){
    const f=e.face||1, st=e.state;
    c.save(); c.translate(e.x,e.y); c.scale(f*s,s);
    if(st==='stun') c.rotate(0.1);
    this.shadow(c,0,1,12);
    const wind=st==='windup', lunge=st==='lunge', howl=st==='howl';
    const ph=t*9+(e.id||0)*3;
    // 꼬리
    c.strokeStyle='#0e1c2a'; c.lineWidth=5.2; c.lineCap='round'; c.beginPath(); c.moveTo(-12,-11); c.quadraticCurveTo(-19,-17+Math.sin(t*7)*3,-23,-10); c.stroke();
    c.strokeStyle=col; c.lineWidth=3.2; c.beginPath(); c.moveTo(-12,-11); c.quadraticCurveTo(-19,-17+Math.sin(t*7)*3,-23,-10); c.stroke();
    // 몸통
    const br=wind?5:6.5, bw=lunge?15:13;
    c.fillStyle=col; c.beginPath(); c.ellipse(-2,-11,bw,br,0,0,TAU); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.6; c.stroke();
    hatchIn(c,-14,-17,26,12,3.5,hexA(shade,0.55));
    // 등 가시 갈기(보스) — 불규칙한 서리 털 뭉치
    if(boss){ const mk=[[-15,-16,-0.5,9],[-10,-17,-0.35,13],[-5,-18,-0.2,10],[0,-18,-0.08,14],[5,-18,0.1,11],[10,-17,0.22,13],[14,-16,0.4,8]];
      for(let i=0;i<mk.length;i++){ const [gx,gy,rot,gh]=mk[i]; c.save(); c.translate(gx,gy); c.rotate(rot+Math.sin(t*3+i)*0.06); poly(c,[[-3.2,2],[-1.2,-gh],[1.6,-gh*0.72],[3.4,2]]); c.fillStyle=i%2?'#c9ecfb':'#e6f7ff'; c.fill(); c.strokeStyle='rgba(40,110,150,.85)'; c.lineWidth=1.1; c.stroke(); c.restore(); }
      // 꼬리 끝 서리 숱
      c.strokeStyle='rgba(210,240,255,.85)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-23,-10); c.lineTo(-27,-14); c.moveTo(-22,-11); c.lineTo(-26,-8); c.stroke();
    }
    // 다리
    const la=lunge?4:(wind?-2:Math.sin(ph)*3.2);
    c.strokeStyle='#0e1c2a'; c.lineWidth=4.4; c.beginPath(); c.moveTo(-8,-7); c.lineTo(-10+la,-1); c.stroke(); c.beginPath(); c.moveTo(6,-7); c.lineTo(8-la,-1); c.stroke();
    c.strokeStyle=shade; c.lineWidth=2.4; c.beginPath(); c.moveTo(-8,-7); c.lineTo(-10+la,-1); c.stroke(); c.beginPath(); c.moveTo(6,-7); c.lineTo(8-la,-1); c.stroke();
    // 머리
    const hy=howl?-21:(wind?-13:-17);
    c.fillStyle=col; c.beginPath(); c.arc(11,hy,6.4,0,TAU); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.6; c.stroke();
    if(howl){ c.beginPath(); c.moveTo(14,hy-3); c.lineTo(22,hy-8); c.lineTo(17,hy+3); c.closePath(); c.fill(); c.stroke(); }
    else { c.beginPath(); c.moveTo(15,hy-2); c.lineTo(23,hy+2); c.lineTo(15,hy+5); c.closePath(); c.fill(); c.stroke();
      c.fillStyle='#ffffff'; c.beginPath(); c.moveTo(18,hy+2.4); c.lineTo(20.4,hy+5.4); c.lineTo(16,hy+3.8); c.closePath(); c.fill(); }
    c.fillStyle=col; c.beginPath(); c.moveTo(6,hy-5); c.lineTo(7,hy-12); c.lineTo(12,hy-6); c.closePath(); c.fill(); c.stroke();
    c.fillStyle=eyeCol; c.beginPath(); c.arc(13,hy-1,1.7,0,TAU); c.fill();
    // 보스 왕관 얼음
    if(boss){ [[6,-27,7],[10,-29,9],[15,-27,6]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-2.4,cy+(howl?-6:0)],[cx,cy-ch+(howl?-6:0)],[cx+2.4,cy+(howl?-6:0)]]); c.fillStyle='#c9f2ff'; c.fill(); c.strokeStyle='#2a6a8a'; c.lineWidth=1; c.stroke(); }); }
    // 예고 냉기
    if(wind){ c.strokeStyle='rgba(220,245,255,.7)'; c.lineWidth=1.2; for(let i=0;i<3;i++){ c.beginPath(); c.arc(22,hy+3,4+i*3+((t*22)%6),-0.6,0.6); c.stroke(); } }
    c.restore();
    if(boss){ if(e.phase===2) drawGlow(c,e.state==='lunge'?GLOW.warm:GLOW.cyan,e.x,e.y-26,66,0.26+0.1*Math.sin(t*6)); else drawGlow(c,GLOW.cyan,e.x,e.y-22,52,0.18+0.05*Math.sin(t*3)); }
  },

  golem(c,e,t,s,boss){
    const f=e.face||1, st=e.state;
    c.save(); c.translate(e.x,e.y); c.scale(f*s,s);
    this.shadow(c,0,2,14);
    const wind=st==='windup', stun=st==='stun', cast=st==='castwind'||st==='cast';
    const bob=Math.sin(t*3+(e.id||0))*0.8;
    const up=(wind||cast);
    // 팔
    c.fillStyle='#7fb2cf'; c.strokeStyle='#0e1c2a'; c.lineWidth=1.6;
    fillRR(c,-18,up?-34:-17,8,15,2,'#7fb2cf'); strokeRR(c,-18,up?-34:-17,8,15,2,'#0e1c2a',1.5);
    fillRR(c,10,up?-34:-17,8,15,2,'#7fb2cf'); strokeRR(c,10,up?-34:-17,8,15,2,'#0e1c2a',1.5);
    // 몸통
    fillRR(c,-11,-26+bob,22,20,4,'#8fc2dc'); strokeRR(c,-11,-26+bob,22,20,4,'#0e1c2a',1.8);
    hatchIn(c,-11,-26+bob,22,20,4,'rgba(40,90,120,.35)');
    // 어깨 가시
    poly(c,[[-12,-24+bob],[-17,-33+bob],[-8,-26+bob]]); c.fillStyle='#d9f0fb'; c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.2; c.stroke();
    poly(c,[[12,-24+bob],[17,-33+bob],[8,-26+bob]]); c.fill(); c.stroke();
    // 머리
    fillRR(c,-7,-36+bob,14,11,3,'#a7d6ea'); strokeRR(c,-7,-36+bob,14,11,3,'#0e1c2a',1.6);
    c.fillStyle=stun?'#5b7a8c':'#ffd24a'; c.fillRect(-4,-32+bob,3,2.4); c.fillRect(1,-32+bob,3,2.4);
    c.strokeStyle=stun?'rgba(120,150,170,.6)':'rgba(255,255,255,.8)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-3,-20+bob); c.lineTo(1,-16+bob); c.lineTo(-2,-12+bob); c.lineTo(3,-10+bob); c.stroke();
    c.restore();
    if(boss){
      drawGlow(c,e.phase===2?GLOW.cyan:e.phase===2?GLOW.cyan:GLOW.blue,e.x,e.y-26,58,0.25+(e.phase===2?0.12:0)+0.05*Math.sin(t*4));
      // 왕관 결정
      c.save(); c.translate(e.x,e.y); c.scale(f,1);
      [[-12,-58,14],[-5,-62,20],[3,-63,24],[11,-61,18],[17,-57,12]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-3.6,cy],[cx,cy-ch],[cx+3.6,cy]]); c.fillStyle=e.phase===2?'#bff2ff':'#7fd0f0'; c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.4; c.stroke(); });
      c.restore();
    }
  },

  jotun(c,e,t){
    const f=e.face||1; c.save(); c.translate(e.x,e.y); c.scale(f,1);
    this.shadow(c,0,2,30);
    const st=e.state, wind=(st==='windup'||st==='castwind'), stun=st==='stun', bob=Math.sin(t*2.2)*1.2;
    // 다리
    fillRR(c,-24,-18,18,20,5,'#1d4a6e'); strokeRR(c,-24,-18,18,20,5,'#05121f',2);
    fillRR(c,6,-18,18,20,5,'#1d4a6e'); strokeRR(c,6,-18,18,20,5,'#05121f',2);
    // 몸통
    fillRR(c,-28,-64+bob,56,50,12,'#2a6a8e'); strokeRR(c,-28,-64+bob,56,50,12,'#05121f',2.2);
    hatchIn(c,-28,-64+bob,56,50,6,'rgba(8,26,44,.4)');
    poly(c,[[-20,-58+bob],[0,-48+bob],[20,-58+bob],[16,-40+bob],[0,-32+bob],[-16,-40+bob]]); c.fillStyle='rgba(170,230,250,.5)'; c.fill(); c.strokeStyle='rgba(220,250,255,.7)'; c.lineWidth=1.2; c.stroke();
    // 팔
    const ay=wind?-78:-56;
    fillRR(c,-42,ay,14,34,5,'#23607f'); strokeRR(c,-42,ay,14,34,5,'#05121f',2);
    fillRR(c,28,ay,14,34,5,'#23607f'); strokeRR(c,28,ay,14,34,5,'#05121f',2);
    // 머리
    fillRR(c,-15,-86+bob,30,26,8,'#3a86a8'); strokeRR(c,-15,-86+bob,30,26,8,'#05121f',2.2);
    // 고드름 왕관
    [[-14,-84,10],[-6,-86,14],[2,-87,17],[10,-86,13],[16,-84,9]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-3.4,cy+bob],[cx,cy-ch+bob],[cx+3.4,cy+bob]]); c.fillStyle='#d9f2ff'; c.fill(); c.strokeStyle='#05121f'; c.lineWidth=1.2; c.stroke(); });
    // 눈
    c.fillStyle=stun?'#5c8898':(e.phase===2?'#ffb44a':'#bff4ff'); c.fillRect(-9,-76+bob,5,3.4); c.fillRect(4,-76+bob,5,3.4);
    // 서리 수염
    c.fillStyle='#cfe9f5'; c.beginPath(); c.moveTo(-10,-68+bob); c.quadraticCurveTo(0,-44+bob,10,-68+bob); c.quadraticCurveTo(4,-64+bob,0,-62+bob); c.quadraticCurveTo(-4,-64+bob,-10,-68+bob); c.fill(); c.strokeStyle='#05121f'; c.lineWidth=1.2; c.stroke();
    c.restore();
    drawGlow(c,e.phase===2?GLOW.warm:GLOW.cyan,e.x,e.y-62,60,0.22+0.06*Math.sin(t*3));
  },

  arnol(c,e,t){
    const f=e.face||1; c.save(); c.translate(e.x,e.y); c.scale(f,1);
    this.shadow(c,0,2,18);
    const fl=Math.sin(t*7)*2, p2=e.phase===2, stun=e.state==='stun';
    drawGlow(c,GLOW.warm,0,-30,p2?76:62,0.34+0.1*Math.sin(t*9));
    // 로브
    c.beginPath(); c.moveTo(-15,0); c.quadraticCurveTo(-17,-34,-9,-46+fl*0.3); c.lineTo(9,-46+fl*0.3); c.quadraticCurveTo(17,-34,15,0); c.closePath();
    c.fillStyle=stun?'#6a5040':(p2?'#d96a35':'#8a4a2c'); c.fill(); c.strokeStyle='#2a1208'; c.lineWidth=1.8; c.stroke();
    // 불티 균열
    c.strokeStyle=stun?'#8a9aa8':'#ffd27a'; c.lineWidth=1.5; c.beginPath(); c.moveTo(-4,-12); c.lineTo(2,-20); c.lineTo(-3,-28); c.lineTo(4,-36); c.stroke();
    // 두건
    c.beginPath(); c.moveTo(-10,-44+fl*0.3); c.quadraticCurveTo(0,-69+fl*0.3,10,-44+fl*0.3); c.quadraticCurveTo(6,-40+fl*0.3,0,-38+fl*0.3); c.quadraticCurveTo(-6,-40+fl*0.3,-10,-44+fl*0.3); c.fillStyle='#6e3a22'; c.fill(); c.strokeStyle='#2a1208'; c.lineWidth=1.8; c.stroke();
    // 얼굴 그림자 + 눈
    c.fillStyle='#1a0c06'; c.beginPath(); c.ellipse(0,-45+fl*0.3,5.6,5,0,0,TAU); c.fill();
    c.fillStyle=stun?'#8a7a60':'#ffe9a8'; c.fillRect(-3.4,-46.4+fl*0.3,2.4,2.6); c.fillRect(1.2,-46.4+fl*0.3,2.4,2.6);
    // 등불 팔
    c.strokeStyle='#6e3a22'; c.lineWidth=3; c.beginPath(); c.moveTo(10,-34); c.lineTo(20,-30+Math.sin(t*4)*2); c.stroke();
    c.fillStyle='#ffb44a'; c.beginPath(); c.arc(22,-27+Math.sin(t*4)*2,4.4,0,TAU); c.fill();
    c.restore();
    drawGlow(c,GLOW.warm,e.x+f*22,e.y-27,26,0.6);
  },

  /* 화로 : 가산 광륜 + 녹는 눈물결 */
  brazierGlow(c,b,t){
    const life=clamp(b.t/b.max,0,1), flick=0.86+0.14*Math.sin(t*9+b.x*0.3);
    drawGlow(c,GLOW.warm,b.x,b.y-8,128*flick,0.55*Math.min(1,life*4+0.3));
    c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.09+0.04*Math.sin(t*3+b.x); c.strokeStyle='#ffb44a'; c.lineWidth=2; c.beginPath(); c.ellipse(b.x,b.y+6,90,30,0,0,TAU); c.stroke(); c.restore();
    c.save(); c.strokeStyle='rgba(255,230,180,.55)'; c.lineWidth=1.4;
    for(let i=0;i<3;i++){ const k=((t*0.5+i*0.33+b.x*0.01)%1); c.globalAlpha=(1-k)*0.5; c.beginPath(); c.ellipse(b.x,b.y+7,10+k*26,4+k*9,0,0,TAU); c.stroke(); }
    c.restore();
  },
  brazier(c,b,t){
    const x=b.x,y=b.y, life=clamp(b.t/b.max,0,1);
    this.shadow(c,x,y+9,11);
    c.strokeStyle='#0e1c2a'; c.lineWidth=2.4; c.lineCap='round';
    c.beginPath(); c.moveTo(x-6,y+8); c.lineTo(x-3,y+1); c.stroke(); c.beginPath(); c.moveTo(x+6,y+8); c.lineTo(x+3,y+1); c.stroke();
    c.fillStyle='#5a4030'; c.beginPath(); c.moveTo(x-10,y+2); c.lineTo(x+10,y+2); c.lineTo(x+7,y-4); c.lineTo(x-7,y-4); c.closePath(); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.6; c.stroke();
    c.fillStyle='#7a5236'; c.fillRect(x-6,y-5,12,3.2);
    const f1=9+Math.sin(t*13+x)*2+Math.sin(t*29)*1.2;
    c.fillStyle='#ff8a3a'; c.beginPath(); c.moveTo(x-7,y-5); c.quadraticCurveTo(x-5,y-5-f1,x-2+Math.sin(t*17)*1.5,y-7-f1*1.4); c.quadraticCurveTo(x+1,y-6-f1*0.8,x+2+Math.sin(t*15+1)*1.5,y-8-f1*1.5); c.quadraticCurveTo(x+6,y-6-f1*0.7,x+7,y-5); c.closePath(); c.fill();
    c.fillStyle='#ffb44a'; c.beginPath(); c.moveTo(x-4.6,y-5); c.quadraticCurveTo(x-2,y-7-f1*0.9,x,y-8-f1*1.1+Math.sin(t*21)*1.2); c.quadraticCurveTo(x+2.5,y-6-f1*0.6,x+4.6,y-5); c.closePath(); c.fill();
    c.fillStyle='#fff2c0'; c.beginPath(); c.ellipse(x,y-7-f1*0.35,2.4,3.4+Math.sin(t*25),0,0,TAU); c.fill();
    // 남은 지속시간 링
    c.save(); c.strokeStyle=life<0.25?'#ff8a6a':'rgba(255,228,170,.9)'; c.lineWidth=2; c.beginPath(); c.arc(x,y+13,9,-Math.PI/2,-Math.PI/2+TAU*life); c.stroke(); c.restore();
  },

  shot(c,s,t){
    if(s.kind==='ember'){ drawGlow(c,GLOW.warm,s.x,s.y,20,0.85); c.fillStyle='#ffe9a8'; c.beginPath(); c.arc(s.x,s.y,4.4,0,TAU); c.fill(); c.strokeStyle='#ff8a3a'; c.lineWidth=1.6; c.stroke(); }
    else if(s.kind==='shard'){ drawGlow(c,GLOW.cyan,s.x,s.y,16,0.5);
      c.save(); c.translate(s.x,s.y); c.rotate(s.rot||t*5);
      poly(c,[[0,-8],[4.6,0],[0,8],[-4.6,0]]); c.fillStyle='#bff0ff'; c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.4; c.stroke();
      poly(c,[[0,-8],[1.4,0],[0,8],[-1.4,0]]); c.fillStyle='rgba(255,255,255,.7)'; c.fill();
      c.restore(); }
    else if(s.kind==='snowball'){ c.fillStyle='#e9f6ff'; c.beginPath(); c.arc(s.x,s.y,5,0,TAU); c.fill(); c.strokeStyle='#0e1c2a'; c.lineWidth=1.4; c.stroke(); }
  },
  aoe(c,a,t){
    const k=1-clamp(a.t/a.max,0,1);
    c.save();
    c.globalAlpha=0.14+0.10*Math.sin(t*10)+k*0.22; c.fillStyle=a.col||'#ff6a4a'; c.beginPath(); c.arc(a.x,a.y,a.r,0,TAU); c.fill();
    c.globalAlpha=0.85; c.strokeStyle='#ffb07a'; c.lineWidth=2; c.setLineDash([7,5]); c.beginPath(); c.arc(a.x,a.y,a.r,0,TAU); c.stroke(); c.setLineDash([]);
    c.globalAlpha=0.6; c.strokeStyle='#ffe9c0'; c.lineWidth=1.6; c.beginPath(); c.arc(a.x,a.y,a.r*k,0,TAU); c.stroke();
    c.restore();
  },
  tele(c,x,y,r,k,t){
    c.save();
    c.globalAlpha=0.12+0.10*Math.sin(t*12)+k*0.26; c.fillStyle='#ff6a4a'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill();
    c.globalAlpha=0.8; c.strokeStyle='#ffc07a'; c.lineWidth=2; c.setLineDash([6,5]); c.beginPath(); c.arc(x,y,r,0,TAU); c.stroke(); c.setLineDash([]);
    c.globalAlpha=0.65; c.strokeStyle='#fff1d0'; c.lineWidth=2; c.beginPath(); c.arc(x,y,r*k,0,TAU); c.stroke();
    c.restore();
  },
};

/* ============================================================
   초상화 6인 × 감정 7종 — 아르민 · 하얀 송곳니 · 스비르 · 크림소 · 요툰 · 아르놀
   ============================================================ */
function drawHumanFace(c,emo,eyeY,o){
  const ink='#0e1c2a', ex=o.ex||10, ew=o.ew||7, eh=o.eh||5, my=o.mouthY==null?eyeY+20:o.mouthY;
  const eye=(cx,type)=>{ c.save(); c.translate(cx,eyeY);
    if(type==='shut'){ c.strokeStyle=ink; c.lineWidth=2.2; c.lineCap='round'; c.beginPath(); c.moveTo(-4,0); c.lineTo(4,0); c.stroke(); }
    else if(type==='happy'){ c.strokeStyle=ink; c.lineWidth=2.6; c.lineCap='round'; c.beginPath(); c.arc(0,2,5.4,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
    else if(type==='wide'){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,0,5.4,6.2,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.9; c.stroke(); c.fillStyle=ink; c.beginPath(); c.arc(0,0.5,2.4,0,TAU); c.fill(); }
    else if(type==='sharp'){ c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,0,4.8,2.9,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.7; c.stroke(); c.fillStyle='#ffb44a'; c.beginPath(); c.arc(0.6,0,2.2,0,TAU); c.fill(); c.fillStyle=ink; c.beginPath(); c.arc(0.6,0,1,0,TAU); c.fill(); }
    else if(type==='pain'){ c.strokeStyle=ink; c.lineWidth=2.3; c.lineCap='round'; c.beginPath(); c.moveTo(-4,-2.2); c.lineTo(2.4,0); c.lineTo(-4,2.2); c.stroke(); }
    else { c.fillStyle='#fff'; c.beginPath(); c.ellipse(0,0,4.6,eh*0.52,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.7; c.stroke(); c.fillStyle=ink; c.beginPath(); c.arc(0,0.3,2.2,0,TAU); c.fill(); }
    c.restore(); };
  let type='normal', browOuter=0, browInner=0;
  switch(emo){
    case 'smile': type='happy'; browOuter=-2; break;
    case 'angry': type='sharp'; browOuter=5; browInner=6; break;
    case 'shock': type='wide'; browOuter=-4; break;
    case 'sad': type='normal'; browOuter=-2; browInner=-5; break;
    case 'resolve': type='sharp'; browOuter=3; browInner=2; break;
    case 'pain': type='pain'; browOuter=5; browInner=6; break;
  }
  eye(-ex,type); eye(ex,type);
  c.strokeStyle=o.browCol||ink; c.lineWidth=3; c.lineCap='round';
  c.beginPath(); c.moveTo(-ex-6,eyeY-10-browOuter); c.lineTo(-ex+5,eyeY-10+browInner); c.stroke();
  c.beginPath(); c.moveTo(ex+6,eyeY-10-browOuter); c.lineTo(ex-5,eyeY-10+browInner); c.stroke();
  switch(emo){
    case 'smile': c.fillStyle='#7a2e26'; c.beginPath(); c.moveTo(-8,my); c.quadraticCurveTo(0,my+8,8,my); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=1.9; c.stroke(); c.fillStyle='#fff'; c.fillRect(-5,my+0.4,10,1.8); break;
    case 'angry': c.fillStyle='#7a2e26'; c.beginPath(); c.ellipse(0,my+1.4,7,4.6,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.9; c.stroke(); c.fillStyle='#fff'; c.fillRect(-4,my-2.2,8,1.9); break;
    case 'shock': c.fillStyle='#7a2e26'; c.beginPath(); c.ellipse(0,my+1.4,3.6,4.8,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.9; c.stroke(); break;
    case 'sad': c.strokeStyle=ink; c.lineWidth=2.3; c.lineCap='round'; c.beginPath(); c.moveTo(-6,my+2.4); c.quadraticCurveTo(0,my-2,6,my+2.4); c.stroke(); break;
    case 'pain': c.strokeStyle=ink; c.lineWidth=2.3; c.lineCap='round'; c.beginPath(); c.moveTo(-7,my); c.lineTo(-3,my+2.6); c.lineTo(1,my); c.lineTo(5,my+2.6); c.stroke(); break;
    case 'resolve': c.strokeStyle=ink; c.lineWidth=2.5; c.lineCap='round'; c.beginPath(); c.moveTo(-6,my+0.6); c.lineTo(6,my-0.8); c.stroke(); break;
    default: c.strokeStyle=ink; c.lineWidth=2.3; c.lineCap='round'; c.beginPath(); c.moveTo(-5,my); c.lineTo(5,my); c.stroke();
  }
}

function drawArmin(c,emo,t){
  const ink='#0e1c2a';
  c.fillStyle='#8f3129'; c.beginPath(); c.ellipse(0,-44,42,44,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke();
  hatchIn(c,-42,-88,84,88,7,'rgba(20,8,8,.25)');
  c.beginPath(); c.moveTo(-66,82); c.quadraticCurveTo(-58,40,-34,24); c.lineTo(34,24); c.quadraticCurveTo(58,40,66,82); c.closePath();
  c.fillStyle='#3c4f63'; c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke();
  hatchIn(c,-66,24,132,60,8,'rgba(10,20,30,.25)');
  c.fillStyle='#7b90a3'; c.strokeStyle=ink; c.lineWidth=2;
  for(let i=0;i<7;i++){ const fx=-58+i*19, fy=30+Math.abs(i-3)*2.2; c.beginPath(); c.arc(fx,fy,12,Math.PI*0.05,Math.PI*0.95); c.fill(); c.stroke(); }
  fillRR(c,-10,4,20,26,6,'#d7b088'); strokeRR(c,-10,4,20,26,6,ink,2);
  c.fillStyle='#f0cfa8'; c.beginPath(); c.ellipse(0,-40,24,28,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.save(); c.beginPath(); c.ellipse(0,-40,24,28,0,0,TAU); c.clip(); c.fillStyle='rgba(190,140,95,.35)'; c.beginPath(); c.ellipse(16,-34,12,30,0,0,TAU); c.fill(); c.restore();
  c.fillStyle='#3a2a22'; c.beginPath(); c.moveTo(-22,-58); c.quadraticCurveTo(-12,-72,2,-70); c.quadraticCurveTo(16,-72,22,-56); c.quadraticCurveTo(12,-62,4,-55); c.quadraticCurveTo(-4,-64,-12,-54); c.quadraticCurveTo(-16,-60,-22,-58); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
  c.strokeStyle=ink; c.lineWidth=2; c.fillStyle='#c4473a';
  c.beginPath(); c.moveTo(-36,-20); c.quadraticCurveTo(-40,-74,-4,-84); c.quadraticCurveTo(34,-86,40,-34); c.quadraticCurveTo(40,-14,32,-8); c.quadraticCurveTo(36,-46,10,-64); c.quadraticCurveTo(-14,-74,-30,-46); c.quadraticCurveTo(-30,-30,-36,-20); c.closePath(); c.fill(); c.stroke();
  drawHumanFace(c,emo,-40,{ex:10,mouthY:-21});
  c.fillStyle='rgba(90,70,55,.55)'; c.beginPath(); c.ellipse(-15,-33,6,3,0.4,0,TAU); c.fill(); c.beginPath(); c.ellipse(11,-27,4,2.4,-0.2,0,TAU); c.fill();
  c.fillStyle='#e0713a'; c.beginPath(); c.moveTo(-28,10); c.quadraticCurveTo(0,26,28,8); c.quadraticCurveTo(24,26,6,30); c.quadraticCurveTo(-10,34,-28,10); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.2; c.stroke();
  c.beginPath(); c.moveTo(18,24); c.quadraticCurveTo(34,40,30,64); c.lineTo(18,60); c.quadraticCurveTo(22,40,12,28); c.closePath(); c.fill(); c.stroke();
  hatchIn(c,-26,12,52,18,4,'rgba(90,30,10,.3)');
}

function drawFangs(c,emo,t){
  const ink='#0e1c2a';
  c.fillStyle='#e9f1f6'; c.beginPath(); c.moveTo(-42,84); c.quadraticCurveTo(-46,26,-18,10); c.lineTo(26,14); c.quadraticCurveTo(50,40,44,84); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke();
  c.strokeStyle='rgba(120,150,175,.6)'; c.lineWidth=1.6; for(let i=0;i<5;i++){ c.beginPath(); c.moveTo(-30+i*14,80); c.quadraticCurveTo(-26+i*14,52,-14+i*12,30); c.stroke(); }
  c.strokeStyle=ink; c.lineWidth=6; c.beginPath(); c.moveTo(-30,22); c.quadraticCurveTo(0,44,34,18); c.stroke();
  c.strokeStyle='#5a3a22'; c.lineWidth=3.4; c.beginPath(); c.moveTo(-30,22); c.quadraticCurveTo(0,44,34,18); c.stroke();
  c.fillStyle='#c9973f'; c.beginPath(); c.arc(2,40,8,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
  const droop=(emo==='sad'||emo==='pain')?1:0;
  c.fillStyle='#dfeaf1'; c.strokeStyle=ink; c.lineWidth=2.4;
  c.beginPath(); c.moveTo(-30,-58+droop*4); c.lineTo(-24,-96+droop*14); c.lineTo(-4,-64); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(4,-64); c.lineTo(16,-102+droop*12); c.lineTo(30,-56+droop*4); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#c98b8b'; c.beginPath(); c.moveTo(-25,-64+droop*4); c.lineTo(-22,-86+droop*12); c.lineTo(-10,-66); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(10,-66); c.lineTo(16,-92+droop*10); c.lineTo(25,-62+droop*4); c.closePath(); c.fill();
  c.fillStyle='#eef5f8'; c.beginPath(); c.ellipse(-4,-30,38,34,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke();
  hatchIn(c,-42,-64,76,52,7,'rgba(120,150,175,.4)');
  c.fillStyle='#f4f9fb'; c.beginPath(); c.moveTo(14,-34); c.quadraticCurveTo(46,-30,52,-10); c.quadraticCurveTo(54,4,40,10); c.quadraticCurveTo(22,14,6,4); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.fillStyle='#16222e'; c.beginPath(); c.ellipse(50,-16,6.6,5.2,0.3,0,TAU); c.fill();
  const open=(emo==='angry'||emo==='shock'||emo==='pain');
  if(open){ c.fillStyle='#6e2a26'; c.beginPath(); c.moveTo(46,-4); c.quadraticCurveTo(34,18,14,10); c.quadraticCurveTo(28,2,46,-4); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
    c.fillStyle='#fff'; for(let i=0;i<3;i++){ poly(c,[[20+i*10,6+(i===1?1:0)],[24+i*10,16],[27+i*10,6]]); c.fill(); } }
  else if(emo==='smile'){ c.fillStyle='#6e2a26'; c.beginPath(); c.moveTo(48,-4); c.quadraticCurveTo(38,14,18,8); c.quadraticCurveTo(30,2,48,-4); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke(); c.fillStyle='#e98a8a'; c.beginPath(); c.ellipse(34,9,7,4.4,0.5,0,TAU); c.fill(); }
  else { c.strokeStyle=ink; c.lineWidth=2.2; c.beginPath(); c.moveTo(48,-4); c.quadraticCurveTo(34,8,12,4); c.stroke(); }
  const ey=-46, exx=14;
  if(emo==='smile'){ c.strokeStyle=ink; c.lineWidth=2.6; c.lineCap='round'; c.beginPath(); c.arc(exx,ey,7,Math.PI*1.08,Math.PI*1.92); c.stroke(); }
  else if(emo==='pain'){ c.strokeStyle=ink; c.lineWidth=2.6; c.lineCap='round'; c.beginPath(); c.moveTo(exx-6,ey-2); c.lineTo(exx+5,ey+1); c.stroke(); }
  else { const w=emo==='shock'?8:6.2, h=emo==='shock'?8:(emo==='angry'||emo==='resolve'?4:5.4);
    c.fillStyle='#fff'; c.beginPath(); c.ellipse(exx,ey,w,h,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
    c.fillStyle='#ffb84d'; c.beginPath(); c.arc(exx+1,ey+0.4,Math.min(w,h)*0.72,0,TAU); c.fill(); c.fillStyle=ink; c.beginPath(); c.arc(exx+1.6,ey+0.4,Math.min(w,h)*0.36,0,TAU); c.fill();
    if(emo==='angry'){ c.fillStyle='#e0713a'; c.beginPath(); c.arc(exx+1,ey,Math.min(w,h)*0.58,0,TAU); c.fill(); } }
  c.strokeStyle=ink; c.lineWidth=2.4; c.lineCap='round'; c.beginPath(); c.moveTo(exx-8,ey-10-(emo==='shock'?5:0)+(emo==='angry'?3:0)); c.lineTo(exx+7,ey-11-(emo==='sad'?3:0)); c.stroke();
  c.strokeStyle='#c98b8b'; c.lineWidth=2.4; c.beginPath(); c.moveTo(8,-62); c.lineTo(23,-40); c.stroke();
  c.strokeStyle='rgba(120,150,175,.7)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(40,6); c.lineTo(36,18); c.stroke(); c.beginPath(); c.moveTo(30,8); c.lineTo(26,19); c.stroke();
}

function drawSvyr(c,emo,t){
  const ink='#0e1c2a';
  for(let i=0;i<11;i++){ const a=Math.PI*(0.04+0.092*i), bx=Math.cos(a)*62, by=-6+Math.sin(a)*42; c.save(); c.translate(bx,by); c.rotate(a-Math.PI/2); const len=26+Math.sin(i*1.7+t*2)*5; poly(c,[[-10,6],[0,len],[10,6]]); c.fillStyle=i%2?'#bfe6f7':'#e8f7ff'; c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.lineJoin='round'; c.stroke(); c.restore(); }
  c.fillStyle='#eaf6fc'; c.beginPath(); c.moveTo(-64,86); c.quadraticCurveTo(-58,30,-30,16); c.lineTo(30,16); c.quadraticCurveTo(58,30,64,86); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.6; c.stroke();
  hatchIn(c,-64,16,128,70,8,'rgba(120,170,200,.45)');
  c.fillStyle='#e6f4fb'; c.strokeStyle=ink; c.lineWidth=2.6;
  c.beginPath(); c.moveTo(-44,-56); c.lineTo(-40,-104); c.lineTo(-12,-68); c.closePath(); c.fill(); c.stroke();
  c.beginPath(); c.moveTo(44,-56); c.lineTo(40,-104); c.lineTo(12,-68); c.closePath(); c.fill(); c.stroke();
  c.fillStyle='#8fc2dc'; c.beginPath(); c.moveTo(-38,-64); c.lineTo(-37,-92); c.lineTo(-20,-70); c.closePath(); c.fill(); c.beginPath(); c.moveTo(38,-64); c.lineTo(37,-92); c.lineTo(20,-70); c.closePath(); c.fill();
  c.fillStyle='#f1f9fd'; c.beginPath(); c.ellipse(0,-34,46,42,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  hatchIn(c,-46,-76,92,60,8,'rgba(120,170,200,.4)');
  [[-26,-72,20],[-12,-78,30],[2,-80,36],[16,-78,28],[28,-72,18]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-6,cy],[cx,cy-ch],[cx+6,cy]]); c.fillStyle='#c9f2ff'; c.fill(); c.strokeStyle='#2a6a8a'; c.lineWidth=2; c.stroke(); poly(c,[[cx-1,cy],[cx,cy-ch],[cx+1,cy]]); c.fillStyle='rgba(255,255,255,.6)'; c.fill(); });
  c.fillStyle='#f6fbfd'; c.beginPath(); c.ellipse(0,-8,22,20,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.fillStyle='#16222e'; c.beginPath(); c.ellipse(0,-18,9,6.6,0,0,TAU); c.fill();
  const open=(emo==='angry'||emo==='shock'||emo==='pain');
  if(open){ c.fillStyle='#5a1f22'; c.beginPath(); c.moveTo(-18,0); c.quadraticCurveTo(0,26,18,0); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke();
    c.fillStyle='#fff'; for(let i=0;i<4;i++){ poly(c,[[-14+i*9,2],[-10+i*9,12],[-6+i*9,2]]); c.fill(); } poly(c,[[-6,14],[-3,22],[0,14]]); c.fill(); poly(c,[[0,14],[3,22],[6,14]]); c.fill(); }
  else { c.strokeStyle=ink; c.lineWidth=2.4; c.beginPath(); c.moveTo(-16,-2); c.quadraticCurveTo(0,8,16,-2); c.stroke(); }
  const ex=22, ey=-38;
  drawGlow(c,GLOW.cyan,-ex,ey,22,0.5); drawGlow(c,GLOW.cyan,ex,ey,22,0.5);
  for(const s of [-1,1]){ c.save(); c.translate(s*ex,ey);
    if(emo==='smile'){ c.strokeStyle='#7fe3ff'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.arc(0,2,8,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
    else if(emo==='pain'){ c.strokeStyle='#7fe3ff'; c.lineWidth=3; c.lineCap='round'; c.beginPath(); c.moveTo(-8,-2); c.lineTo(6,1); c.stroke(); }
    else { const h=emo==='shock'?10:(emo==='angry'||emo==='resolve'?5:7); c.fillStyle=emo==='angry'?'#ff8a5a':'#7fe3ff'; c.beginPath(); c.ellipse(0,0,9,h,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); c.fillStyle='#0e1c2a'; c.beginPath(); c.ellipse(0,0,3,h*0.5,0,0,TAU); c.fill(); }
    c.restore();
    const bo=(emo==='angry'||emo==='pain')?6:(emo==='shock'?-4:(emo==='sad'?-2:0));
    const bi=(emo==='angry'||emo==='pain')?8:(emo==='sad'?-6:(emo==='shock'?-4:0));
    c.strokeStyle=ink; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(s*(ex+12),ey-13-bo); c.lineTo(s*(ex-7),ey-13+bi); c.stroke();
  }
  c.strokeStyle='rgba(190,240,255,.6)'; c.lineWidth=2; for(let i=0;i<3;i++){ c.beginPath(); c.arc(0,10,20+i*10+((t*18)%8),0.4,1.2); c.stroke(); }
}

function drawKrimso(c,emo,t){
  const ink='#0e1c2a';
  c.fillStyle='#3f6fa8'; c.beginPath(); c.moveTo(-70,88); c.lineTo(-64,36); c.lineTo(-30,20); c.lineTo(30,20); c.lineTo(64,36); c.lineTo(70,88); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  hatchIn(c,-70,20,140,68,8,'rgba(10,30,70,.4)');
  [[-54,38,-20],[-42,30,-12],[42,30,12],[54,38,20]].forEach(([cx,cy,dx])=>{ poly(c,[[cx-10,cy+14],[cx+dx,cy-26],[cx+10,cy+14]]); c.fillStyle='#7fd0f0'; c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); });
  drawGlow(c,GLOW.cyan,0,44,44,0.7+0.15*Math.sin(t*4));
  poly(c,[[0,26],[16,44],[0,66],[-16,44]]); c.fillStyle='#bff4ff'; c.fill(); c.strokeStyle=ink; c.lineWidth=2.2; c.stroke();
  poly(c,[[0,32],[9,44],[0,58],[-9,44]]); c.fillStyle='#5fe0ff'; c.fill();
  for(let i=0;i<7;i++){ const bx=-24+i*8, bl=18+((i*7)%3)*8; poly(c,[[bx-4,-2],[bx+Math.sin(i)*2,bl+10],[bx+4,-2]]); c.fillStyle=i%2?'#c9f2ff':'#9fd8f0'; c.fill(); c.strokeStyle=ink; c.lineWidth=1.6; c.stroke(); }
  poly(c,[[-34,-30],[-22,-70],[22,-70],[34,-30],[20,4],[-20,4]]); c.fillStyle='#8fc2dc'; c.fill(); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  poly(c,[[-22,-70],[-8,-36],[-34,-30]]); c.fillStyle='rgba(220,245,255,.5)'; c.fill();
  poly(c,[[22,-70],[8,-36],[34,-30]]); c.fillStyle='rgba(40,90,140,.35)'; c.fill();
  c.strokeStyle='rgba(10,30,60,.6)'; c.lineWidth=1.8; c.beginPath(); c.moveTo(-26,-52); c.lineTo(-12,-44); c.lineTo(-16,-30); c.lineTo(-4,-22); c.stroke();
  [[-20,-68,16],[-8,-72,26],[4,-74,32],[16,-72,24],[26,-68,14]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-5,cy],[cx,cy-ch],[cx+5,cy]]); c.fillStyle='#aee8ff'; c.fill(); c.strokeStyle=ink; c.lineWidth=2; c.stroke(); });
  const eyeCol=emo==='angry'?'#ffb44a':(emo==='sad'||emo==='pain'?'#7fa6bd':'#ffd24a');
  drawGlow(c,GLOW.gold,-13,-40,20,emo==='sad'?0.2:0.55); drawGlow(c,GLOW.gold,13,-40,20,emo==='sad'?0.2:0.55);
  const eh=(emo==='shock')?10:(emo==='angry'||emo==='resolve')?4:6;
  c.fillStyle=eyeCol; c.fillRect(-22,-40-eh/2,16,eh); c.fillRect(6,-40-eh/2,16,eh);
  if(emo==='smile'){ c.fillStyle='#8fc2dc'; c.fillRect(-22,-40-eh/2,16,eh*0.6); c.fillRect(6,-40-eh/2,16,eh*0.6); }
  c.fillStyle='#6fa6c6'; c.strokeStyle=ink; c.lineWidth=2;
  c.save(); c.translate(-13,-52); c.rotate((emo==='angry'||emo==='pain')?0.35:(emo==='sad'?-0.25:0)); c.fillRect(-12,-4,24,7); c.strokeRect(-12,-4,24,7); c.restore();
  c.save(); c.translate(13,-52); c.rotate((emo==='angry'||emo==='pain')?-0.35:(emo==='sad'?0.25:0)); c.fillRect(-12,-4,24,7); c.strokeRect(-12,-4,24,7); c.restore();
  c.strokeStyle=ink; c.lineWidth=2.6;
  if(emo==='angry'||emo==='shock'){ c.fillStyle='#12263a'; c.beginPath(); c.ellipse(0,-14,12,emo==='shock'?9:7,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='smile'){ c.beginPath(); c.moveTo(-12,-18); c.quadraticCurveTo(0,-8,12,-18); c.stroke(); }
  else if(emo==='sad'||emo==='pain'){ c.beginPath(); c.moveTo(-10,-12); c.quadraticCurveTo(0,-18,10,-12); c.stroke(); }
  else { c.beginPath(); c.moveTo(-10,-16); c.lineTo(10,-16); c.stroke(); }
}

function drawJotun(c,emo,t){
  const ink='#05121f';
  c.fillStyle='#1f5676'; c.beginPath(); c.moveTo(-76,90); c.lineTo(-68,38); c.lineTo(-36,20); c.lineTo(36,20); c.lineTo(68,38); c.lineTo(76,90); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=3; c.stroke();
  hatchIn(c,-76,20,152,70,9,'rgba(4,18,34,.4)');
  c.fillStyle='rgba(220,244,255,.75)'; c.beginPath(); c.ellipse(-48,30,24,9,-0.2,0,TAU); c.fill(); c.beginPath(); c.ellipse(48,30,24,9,0.2,0,TAU); c.fill();
  fillRR(c,-36,-74,72,66,18,'#3a86a8'); strokeRR(c,-36,-74,72,66,18,ink,3);
  hatchIn(c,-36,-74,72,66,8,'rgba(8,30,54,.32)');
  [[-32,-72,22],[-18,-76,34],[-2,-78,42],[14,-76,32],[30,-72,20]].forEach(([cx,cy,ch])=>{ poly(c,[[cx-7,cy],[cx,cy-ch],[cx+7,cy]]); c.fillStyle='#d9f2ff'; c.fill(); c.strokeStyle=ink; c.lineWidth=2.2; c.stroke(); poly(c,[[cx-2,cy],[cx,cy-ch],[cx+2,cy]]); c.fillStyle='rgba(110,180,210,.5)'; c.fill(); });
  c.fillStyle='#cfe9f5'; c.beginPath(); c.moveTo(-28,-26); c.quadraticCurveTo(-24,14,0,34); c.quadraticCurveTo(24,14,28,-26); c.quadraticCurveTo(14,-14,0,-12); c.quadraticCurveTo(-14,-14,-28,-26); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.strokeStyle='rgba(90,140,170,.6)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-10,-8); c.lineTo(-6,20); c.stroke(); c.beginPath(); c.moveTo(10,-8); c.lineTo(6,20); c.stroke(); c.beginPath(); c.moveTo(0,-10); c.lineTo(0,30); c.stroke();
  c.fillStyle='#e3f2fa'; c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(-20,-16,-30,-22); c.quadraticCurveTo(-14,-8,0,-16); c.quadraticCurveTo(14,-8,30,-22); c.quadraticCurveTo(20,-16,0,-22); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
  const ey=-46, ex=17, eh=emo==='shock'?8:(emo==='angry'||emo==='resolve'?4:5.4);
  const ec=emo==='angry'?'#ffb44a':(emo==='sad'||emo==='pain'?'#8fb6c8':'#bff4ff');
  drawGlow(c,emo==='angry'?GLOW.warm:GLOW.cyan,-ex,ey,24,emo==='sad'?0.25:0.5); drawGlow(c,emo==='angry'?GLOW.warm:GLOW.cyan,ex,ey,24,emo==='sad'?0.25:0.5);
  for(const s of [-1,1]){
    if(emo==='pain'||emo==='smile'||emo==='sad'){ c.strokeStyle=ink; c.lineWidth=2.6; c.lineCap='round'; c.beginPath(); c.moveTo(s*ex-9,ey); c.lineTo(s*ex+9,ey+(emo==='sad'?s*0:0)); c.stroke(); }
    else { c.fillStyle=ec; c.beginPath(); c.ellipse(s*ex,ey,10,eh,emo==='angry'?s*0.25:0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.2; c.stroke(); }
    const bo=(emo==='angry'||emo==='pain')?5:(emo==='shock'?-4:0), bi=(emo==='angry'||emo==='pain')?7:(emo==='sad'?-5:(emo==='shock'?-4:0));
    c.strokeStyle=ink; c.lineWidth=4; c.lineCap='round'; c.beginPath(); c.moveTo(s*(ex+13),ey-14-bo); c.lineTo(s*(ex-9),ey-14+bi); c.stroke();
  }
  c.strokeStyle='rgba(200,240,255,.55)'; c.lineWidth=2; poly(c,[[0,-68],[-6,-60],[0,-52],[6,-60]],true); c.stroke();
}

function drawArnol(c,emo,t){
  const ink='#1a0c06';
  drawGlow(c,GLOW.warm,0,-34,96,0.55+0.08*Math.sin(t*3));
  c.fillStyle='#5a3624'; c.beginPath(); c.moveTo(-62,88); c.lineTo(-56,36); c.lineTo(-26,20); c.lineTo(26,20); c.lineTo(56,36); c.lineTo(62,88); c.closePath(); c.fill(); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  c.strokeStyle='#ffb44a'; c.lineWidth=2; [[-36,52],[-18,66],[22,58],[40,44],[-40,74]].forEach(([x,y])=>{ poly(c,[[x,y-7],[x+5,y],[x,y+7],[x-5,y]],true); c.stroke(); });
  c.fillStyle='#3a2218'; c.beginPath(); c.ellipse(0,-44,44,46,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.8; c.stroke();
  hatchIn(c,-44,-90,88,92,8,'rgba(10,4,2,.35)');
  c.fillStyle='#d9a878'; c.beginPath(); c.ellipse(0,-38,22,25,0,0,TAU); c.fill(); c.strokeStyle=ink; c.lineWidth=2.4; c.stroke();
  c.fillStyle='#d7dde2'; c.beginPath(); c.moveTo(-18,-20); c.quadraticCurveTo(-14,22,0,38); c.quadraticCurveTo(14,22,18,-20); c.quadraticCurveTo(10,-26,0,-24); c.quadraticCurveTo(-10,-26,-18,-20); c.fill(); c.strokeStyle=ink; c.lineWidth=2.2; c.stroke();
  c.strokeStyle='rgba(110,125,140,.6)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-6,-18); c.lineTo(-4,24); c.stroke(); c.beginPath(); c.moveTo(6,-18); c.lineTo(4,24); c.stroke();
  c.fillStyle='#e6ebef'; c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(-14,-16,-22,-22); c.quadraticCurveTo(-10,-8,0,-15); c.quadraticCurveTo(10,-8,22,-22); c.quadraticCurveTo(14,-16,0,-22); c.fill(); c.strokeStyle=ink; c.lineWidth=1.8; c.stroke();
  c.fillStyle='#6e3a22'; c.strokeStyle=ink; c.lineWidth=2.4;
  c.beginPath(); c.moveTo(-36,-16); c.quadraticCurveTo(-42,-78,-2,-88); c.quadraticCurveTo(38,-84,40,-30); c.quadraticCurveTo(38,-10,30,-4); c.quadraticCurveTo(34,-46,8,-66); c.quadraticCurveTo(-14,-74,-30,-44); c.quadraticCurveTo(-30,-28,-36,-16); c.closePath(); c.fill(); c.stroke();
  c.strokeStyle='#ffb44a'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-32,-58); c.quadraticCurveTo(-14,-82,6,-82); c.stroke();
  drawHumanFace(c,emo,-42,{ex:9,mouthY:-25,browCol:'#d7dde2'});
  drawGlow(c,GLOW.warm,-9,-42,14,0.5); drawGlow(c,GLOW.warm,9,-42,14,0.5);
  c.strokeStyle='#6e3a22'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(34,30); c.lineTo(52,18); c.stroke();
  c.strokeStyle='#3a2218'; c.lineWidth=2; c.beginPath(); c.moveTo(52,18); c.lineTo(52,30); c.stroke();
  drawGlow(c,GLOW.warm,52,44,46,0.85+0.1*Math.sin(t*7));
  fillRR(c,42,30,20,26,6,'#3a2218'); strokeRR(c,42,30,20,26,6,'#1a0c06',2.4);
  c.fillStyle='#ffd27a'; c.beginPath(); c.ellipse(52,44,6,8+Math.sin(t*9),0,0,TAU); c.fill();
  c.fillStyle='#fff2c0'; c.beginPath(); c.ellipse(52,45,2.6,4,0,0,TAU); c.fill();
}

GameSprites.portrait=function(c,id,emo,cx,cy,s,t){
  c.save(); c.translate(cx,cy); c.scale(s||1,s||1);
  if(id==='armin') drawArmin(c,emo||'normal',t);
  else if(id==='fangs') drawFangs(c,emo||'normal',t);
  else if(id==='svyr') drawSvyr(c,emo||'normal',t);
  else if(id==='krimso') drawKrimso(c,emo||'normal',t);
  else if(id==='jotun') drawJotun(c,emo||'normal',t);
  else if(id==='arnol') drawArnol(c,emo||'normal',t);
  c.restore();
};


/* ============================================================================
 * 모듈 API
 * ========================================================================== */
function rebuildGlow() {
  GLOW = {
    warm: makeGlow(255, 176, 80, 128), white: makeGlow(235, 248, 255, 96), cyan: makeGlow(120, 225, 255, 96), red: makeGlow(230, 80, 64, 96),
    gold: makeGlow(255, 214, 110, 96), green: makeGlow(90, 240, 190, 128), violet: makeGlow(165, 120, 255, 96), blue: makeGlow(90, 140, 255, 96)
  };
}
function _resetCaches() {
  rebuildGlow();
  BG.cache = {}; BG.dirty = true; BG.grain = null; BG.vig = null; BG.frost = null; BG.ribbons = []; BG.flakes = null;
}
rebuildGlow();
PaletteFX.onChange(_resetCaches);

function _wrapCtxMethod(src, k) {
  const v = src[k];
  if (typeof v !== 'function') return v;
  return function (ctx) { if (ctx && ctx.canvas) PaletteFX.attach(ctx); return v.apply(src, arguments); };
}
const GSApi = {};
for (const k of Object.keys(GameSprites)) GSApi[k] = _wrapCtxMethod(GameSprites, k);
const BGApi = {
  draw(c, t, zone, opt) { PaletteFX.attach(c); return BG.draw(c, t, zone, opt || {}); },
  frontFX(c, t, zone, opt) { PaletteFX.attach(c); return BG.frontFX(c, t, zone, opt || {}); },
  frostOverlay(c, heat) { PaletteFX.attach(c); return BG.frostOverlay(c, heat); },
  vignette(c, a) { PaletteFX.attach(c); return BG.vignette(c, a); }
};

const PORTRAIT_LIST = ['armin', 'fangs', 'svyr', 'krimso', 'jotun', 'arnol'];
const EMOS = ['normal', 'smile', 'angry', 'shock', 'sad', 'resolve', 'pain'];
const BACKGROUNDS = [
  { id: 0, name: '1장 · 설원 입구', short: '설원 입구' },
  { id: 1, name: '2장 · 얼음 협곡', short: '얼음 협곡' },
  { id: 2, name: '3장 · 빙하 심장', short: '빙하 심장' },
  { id: 'outpost', name: '초소 · 꺼져 가는 화로', short: '초소' },
  { id: 'aurora', name: '오로라 하늘', short: '오로라' }
];
const ENEMY_META = [
  { type: 'wolf', name: '서리 늑대', boss: false },
  { type: 'golem', name: '얼음 골렘', boss: false },
  { type: 'svyr', name: '스비르 · 백설 늑대 우두머리', boss: true },
  { type: 'krimso', name: '크림소 · 얼음 골렘 장로', boss: true },
  { type: 'jotun', name: '요툰 · 빙하 거인', boss: true },
  { type: 'arnol', name: '아르놀 · 첫 번째 불씨', boss: true }
];

const api = {
  VERSION: 'v2.0', NUM: '032', SLUG: 'frost-outpost', TITLE: '프로스트 아웃포스트 ULTRA v2.0',
  FILTERS: FILTER_ORDER, FILTER_META: FILTER_META, PaletteFX: PaletteFX,
  setFilter(name) { return PaletteFX.set(name); },
  getFilter() { return PaletteFX.get(); },
  setSize(w, h, dpr) { W = w | 0 || 390; H = h | 0 || 800; DPR = dpr || 1; _resetCaches(); return api; },
  CHARS: CHARS, EMO_NAME: EMO_NAME, EMOS: EMOS, PORTRAIT_LIST: PORTRAIT_LIST, BACKGROUNDS: BACKGROUNDS, ENEMY_META: ENEMY_META,
  PAL: PAL_DEFAULT,
  Portraits: {
    draw(c, id, emo, cx, cy, s, t) { PaletteFX.attach(c); return GameSprites.portrait(c, id, emo || 'normal', cx, cy, s == null ? 1 : s, t || 0); },
    list: PORTRAIT_LIST.slice(), EMOS: EMOS.slice(), LABELS: EMO_NAME, CHARS: CHARS
  },
  GameSprites: GSApi,
  BG: BGApi,
  _internal: { BG, GameSprites, drawGlow, GLOW }
};

return api;
});
