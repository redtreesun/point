/* ============================================================================
 * 031-tower-tag-sprites.v2.js — [031] 타워 태그 ULTRA v2.0 코드 아트 모듈
 * 「쌍둥이 방패의 탑 — 마지막 계단」 (v1.0 assets/code/031-tower-tag-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 원본: games/031-tower-tag-v2.html (단독 HTML · 외부 요청 0) 의 인라인 코드 아트를 그대로 추출
 * 포함: 초상화 5인(루나·카이·모르·니벨·카르곤) × 감정 7종(normal·smile·angry·shock·sad·deter·smug)
 *       주인공 루나·카이 스프라이트 · 적 3종(imp·wolf·armor, 3챕터 색 변형) · 보스 3인
 *       별빛 화살탑 · 등대 탑문 · 투사체 · 카드 아이콘 6종 · 협동 필살 컷인
 *       배경 5종(0 숲의 입구 · 1 얼어붙은 호수 · 2 용의 성 계단 · 'night' · 'dawn') 다층 패럴라랙스 + 라이브 효과
 *       GameFX (파티클·링·빔·태그 섬광·십자 참격·집중선·플래시)
 *       PaletteFX 팔레트/필터 스위처 — filter: 'none' | 'neon' | 'sepia' | 'mono' | 'ink' | 'sunset'
 * 사용: <script src="../code/031-tower-tag-sprites.v2.js"></script>
 *       → window.TowerTagArtV2
 *       예) api.setSize(390, 800, dpr); api.setFilter('neon');
 *           api.GameSprites.bg(ctx, t, 0, {ground:true}); api.GameSprites.towerGate(ctx, t, 1, 0, 0);
 *           api.Portraits.draw(ctx, 'luna', 'smile', 195, 420, 1.1, t);
 *           api.GameSprites.enemy(ctx, 'imp', 195, 560, t, 0, false); api.GameSprites.boss(ctx, {chIdx:0,x:195,y:520,hp:180,max:220,enraged:false,hit:0}, t);
 *           api.setFilter('sepia'); // 즉시 다른 팔레트로 재채색
 * 데모: assets/demos/031-tower-tag-v2-demo.html
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.TowerTagArtV2 = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';
let W = 390, H = 800, SS = 1;
const TAU = Math.PI * 2;
const HUD_H = 66, PANEL_Y = 636;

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
const rnd=(a,b)=>a+Math.random()*(b-a);
const rint=(a,b)=>Math.floor(rnd(a,b+1));
const lerp=(a,b,t)=>a+(b-a)*t;
const pick=a=>a[Math.floor(Math.random()*a.length)];
function hexA(hex,a){ let h=String(hex).replace('#',''); if(h.length===3) h=h.split('').map(x=>x+x).join(''); const n=parseInt(h,16); return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')'; }
function rr(c,x,y,w,h,r){ r=Math.min(r,w/2,h/2); c.beginPath(); c.moveTo(x+r,y); c.lineTo(x+w-r,y); c.quadraticCurveTo(x+w,y,x+w,y+r); c.lineTo(x+w,y+h-r); c.quadraticCurveTo(x+w,y+h,x+w-r,y+h); c.lineTo(x+r,y+h); c.quadraticCurveTo(x,y+h,x,y+h-r); c.lineTo(x,y+r); c.quadraticCurveTo(x,y,x+r,y); c.closePath(); }
function ol(c,lw){ c.strokeStyle='#2a2038'; c.lineWidth=lw||3; c.lineJoin='round'; c.lineCap='round'; }
function fillOl(c,fill,lw){ c.fillStyle=fill; c.fill(); ol(c,lw||3); c.stroke(); }
function lgrad(c,x0,y0,x1,y1,stops){ const gr=c.createLinearGradient(x0,y0,x1,y1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function rgrad(c,x,y,r0,r1,stops){ const gr=c.createRadialGradient(x,y,r0,x,y,r1); for(const s of stops) gr.addColorStop(s[0],s[1]); return gr; }
function seeded(seed){ let a=(seed>>>0)||1; return function(){ a|=0; a=(a+0x6D2B79F5)|0; let t=Math.imul(a^(a>>>15),1|a); t=(t+Math.imul(t^(t>>>7),61|t))^t; return ((t^(t>>>14))>>>0)/4294967296; }; }

/* ---------- 길 · 탑 · 챕터 · 캐릭터 상수 ---------- */
const PATH=[[-12,112],[326,112],[326,198],[64,198],[64,286],[326,286],[326,372],[64,372],[64,458],[326,458],[195,546]];
const TOWER={x:195,y:574};
const CHAPS=[
 {name:'1장 · 숲의 입구',short:'햇살 숲의 입구',sub:'햇살 속 숲의 입구',bossKey:'mor',bossName:'숲의 수호수 · 모르',bossShort:'모르',relic:'이끼 깃든 잎사귀 등불',
  relicDesc:'모르가 천 년 만에 다시 받은 햇살을 담은 잎사귀 등불. 어둠이 한쪽만 기억하려 할 때 길을 밝힌다.',
  tint:'#ffd98a',accent:'#f6c15a',ink:'#3d3144',top:'#fff3d8',bot:'#a9d7b0'},
 {name:'2장 · 얼어붙은 호수',short:'오로라 얼어붙은 호수',sub:'오로라 얼어붙은 호수',bossKey:'nibel',bossName:'얼음 호수의 여왕 · 니벨',bossShort:'니벨',relic:'녹지 않는 얼음꽃',
  relicDesc:'백 번의 겨울을 견딘 얼음꽃. 추위의 끝을 만난 자에게만 봄의 향기를 내어 준다.',
  tint:'#8fdcff',accent:'#7fe8d0',ink:'#17264a',top:'#0d1b3c',bot:'#bfe8ff'},
 {name:'3장 · 용의 성 계단',short:'붉은 달 용의 성 계단',sub:'붉은 달 용의 성 계단',bossKey:'kargon',bossName:'용의 성 문지기 · 카르곤',bossShort:'카르곤',relic:'붉은 달의 인장',
  relicDesc:'맹세의 문지기 카르곤의 이마에 박혀 있던 인장. 맹세를 나눠 가진 자의 손에서 온기가 돈다.',
  tint:'#ff6a6a',accent:'#ffb35c',ink:'#2a0f1e',top:'#1a0a1e',bot:'#7a2430'}
];
const PAL_NIGHT={top:'#101538',mid:'#1d2a5e',bot:'#3a3a7a',accent:'#ffe9a0',tint:'#8f9cff',ink:'#0c1028'};
const PAL_DAWN={top:'#3a2a5e',mid:'#ff9a6a',bot:'#ffe7a8',accent:'#ffe9a0',tint:'#ffd76a',ink:'#3a2030'};
const ENEMY={
 imp:{hp:8,spd:42,dmg:1,gold:3,r:9,n:['가시 도깨비','서리 도깨비','불티 도깨비'],d:'탑의 안개에 이끌린 작은 장난꾼. 챕터마다 모습이 바뀐다.'},
 wolf:{hp:14,spd:70,dmg:1,gold:4,r:11,n:['이끼 늑대','눈보라 늑대','그림자 늑대'],d:'무리 지어 달려드는 사나운 짐승. 빠르지만 약하다.'},
 armor:{hp:30,spd:30,dmg:2,gold:7,r:12,n:['껍질 기사','얼음갑옷 기사','용비늘 기사'],d:'무거운 갑옷으로 계단을 막아서는 파수꾼. 느리지만 단단하다.'},
 mor:{hp:220,spd:24,dmg:3,gold:60,r:22,boss:1,n:['숲의 수호수 · 모르'],d:'등대지기의 정원지기였던 거대 곰. 첫 계단을 지킨다. 잎사귀와 이끼, 햇살의 눈.'},
 nibel:{hp:340,spd:26,dmg:3,gold:80,r:22,boss:1,n:['얼음 호수의 여왕 · 니벨'],d:'쌍둥이를 계단 위로 보낸 여왕. 얼음 왕좌에 앉아 백 번의 겨울을 보냈다.'},
 kargon:{hp:480,spd:28,dmg:4,gold:100,r:24,boss:1,n:['용의 성 문지기 · 카르곤'],d:'맹세 그 자체로 빚어진 용. 붉은 달 아래 마지막 계단의 문을 지킨다.'}
};
const CHPOOL=[['imp','imp','wolf'],['imp','wolf','armor'],['wolf','armor','armor']];
const CHBOSS=['mor','nibel','kargon'];
const CARD={
 shield:{n:'빛의 방패',cost:0,cd:9,d:'2.4초 무적 — 루나의 빛돌 방패',c:'#ffd76a'},
 tower:{n:'별빛 화살탑',cost:25,cd:2,d:'지금 자리에 별빛 등불 탑 (최대 8)',c:'#9fd8ff'},
 bomb:{n:'화염 폭탄',cost:0,cd:12,d:'큰 피해 — 카이의 폭염',c:'#ff7a4a'},
 mend:{n:'등대 수리',cost:15,cd:6,d:'등대 탑 체력 +2',c:'#7ecf8a'},
 freeze:{n:'서리 숨결',cost:20,cd:10,d:'주변 적 감속 4초',c:'#8fdcff'},
 rally:{n:'전쟁 나팔',cost:0,cd:14,d:'공격력 1.5배 6초',c:'#ffb35c'}
};
const UNLOCK_AT={freeze:2,rally:3};
const UPGRADES=[
 {k:'atk',name:'빛의 창날',max:5,cost:40,eff:l=>'공격력 +1  (현재 +'+l+')',lore:'빛과 불꽃에 벼려진 창날 — 루나의 창과 카이의 도끼, 그리고 폭탄이 강해진다.'},
 {k:'range',name:'별빛 등불',max:4,cost:40,eff:l=>'사거리 +1  (현재 Lv.'+l+')',lore:'탑 계단에 걸린 별빛 등불 — 카이의 도끼와 화살탑이 더 멀리 닿는다.'},
 {k:'wall',name:'탑의 수호벽',max:5,cost:40,eff:l=>'등대 최대 체력 +2  (현재 '+(10+l*2)+')',lore:'등대 탑의 돌벽을 다시 쌓는다. 탑이 버텨야 왕국의 밤이 밝아진다.'}
];
const CODEX_E=['imp','wolf','armor','mor','nibel','kargon'];
const CODEX_C=['shield','tower','bomb','mend','freeze','rally'];
const CHARS={
 luna:{name:'루나',color:'#ffd76a'},
 kai:{name:'카이',color:'#ff7a4a'},
 mor:{name:'숲의 수호수 · 모르',color:'#7ecf8a'},
 nibel:{name:'호수의 여왕 · 니벨',color:'#8fdcff'},
 kargon:{name:'문지기 · 카르곤',color:'#ff5a6a'}
};
const EMO_NAME={normal:'보통',smile:'미소',angry:'격노',shock:'경악',sad:'슬픔',deter:'결의',smug:'여유'};
/* ---------- GameFX : 오프스크린 글로우 스프라이트 + 가산 합성 파티클 · 링 · 빔 · 잔상 ---------- */
const GLOW={};
function glow(col){ if(GLOW[col]) return GLOW[col]; const c2=newCanvasEl(); c2.width=c2.height=64; const x=c2.getContext('2d'); const gr=x.createRadialGradient(32,32,0,32,32,32); gr.addColorStop(0,'rgba(255,255,255,.97)'); gr.addColorStop(0.22,hexA(col,0.88)); gr.addColorStop(0.56,hexA(col,0.28)); gr.addColorStop(1,hexA(col,0)); x.fillStyle=gr; x.fillRect(0,0,64,64); GLOW[col]=c2; return c2; }
function drawGlow(c,x,y,r,col,a){ const gco=c.globalCompositeOperation, ga=c.globalAlpha; c.globalCompositeOperation='lighter'; c.globalAlpha=a==null?1:a; c.drawImage(glow(col),x-r,y-r,r*2,r*2); c.globalCompositeOperation=gco; c.globalAlpha=ga; }

const FX={
  parts:[], rings:[], texts:[], slashes:[], streaks:[], beams:[], shakes:0, shk:0, hitStop:0, flash:0, flashCol:'#ffffff', focusN:0, focusLife:0, focusCol:'#ffffff', spins:[],
  reset(){ this.parts.length=0; this.rings.length=0; this.texts.length=0; this.slashes.length=0; this.streaks.length=0; this.beams.length=0; this.spins.length=0; this.shk=0; this.hitStop=0; this.flash=0; this.focusN=0; this.focusLife=0; },
  burst(x,y,col,n,spd,shape){ n=n==null?10:n; spd=spd||240; shape=shape||'dot'; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(0.25,1)*spd; this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:rnd(.24,.56),max:.56,col:col||'#ffd76a',g:shape==='ember'?-90:560,r:rnd(1.6,3.4),shape,rot:rnd(0,TAU),vr:rnd(-6,6)}); } },
  embers(x,y,col,n){ n=n||14; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(30,150); this.parts.push({x:x+rnd(-8,8),y:y+rnd(-8,8),vx:Math.cos(a)*s,vy:-rnd(30,140),life:rnd(.5,1.1),max:1.1,col:col||'#ff9a4a',g:-120,r:rnd(1.4,3),shape:'ember',rot:0,vr:0}); } },
  petals(x,y,col,n){ n=n||8; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(20,110); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rnd(.7,1.3),max:1.3,col:col||'#9fd58a',g:60,r:rnd(2.2,4.2),shape:'leaf',rot:rnd(0,TAU),vr:rnd(-5,5)}); } },
  snow(x,y,col,n){ n=n||10; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(20,90); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-20,life:rnd(.6,1.2),max:1.2,col:col||'#dff4ff',g:30,r:rnd(1.4,2.8),shape:'snow',rot:rnd(0,TAU),vr:rnd(-2,2)}); } },
  spark(x,y,dx,dy,col,n){ n=n||6; for(let i=0;i<n;i++){ const a=Math.atan2(dy,dx)+rnd(-0.8,0.8), s=rnd(140,420); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:rnd(.14,.32),max:.32,col:col||'#ffe08a',g:500,r:rnd(1.2,2.6),shape:'dot',rot:0,vr:0}); } },
  confetti(x,y,n){ n=n||18; const cs=['#ffd76a','#ff7a4a','#8fdcff','#9fe0a0','#ff9ad6','#fff3c8']; for(let i=0;i<n;i++){ const a=rnd(0,TAU), s=rnd(60,260); this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-120,life:rnd(.6,1.1),max:1.1,col:pick(cs),g:300,r:rnd(2.2,4),shape:'conf',rot:rnd(0,TAU),vr:rnd(-9,9)}); } },
  ring(x,y,r0,r1,col,life,lw){ this.rings.push({x,y,r0,r1,col:col||'#ffffff',life:life||.38,max:life||.38,lw:lw||4}); },
  text(x,y,str,col,size,life,vy){ this.texts.push({x,y,str,col:col||'#ffffff',size:size||15,life:life||.8,max:life||.8,vy:vy==null?-46:vy}); },
  slashArc(x,y,dir,col,life,r){ this.slashes.push({x,y,dir:dir||1,col:col||'#ffe6b0',life:life||.22,max:life||.22,r:r||52}); },
  streak(x,y,dx,dy,col,life,w,len){ this.streaks.push({x,y,dx,dy,col:col||'#ffe6b0',life:life||.26,max:life||.26,w:w||5,len:len||46}); },
  beam(x1,y1,x2,y2,col,life,w){ this.beams.push({x1,y1,x2,y2,col:col||'#fff3c8',life:life||.32,max:life||.32,w:w||8}); },
  focus(n,col){ this.focusN=n; this.focusLife=0.42; this.focusCol=col||'#ffffff'; },
  shake(a){ this.shk=Math.max(this.shk,a); },
  hit(t){ this.hitStop=Math.max(this.hitStop,t); },
  flashS(a,col){ this.flash=Math.max(this.flash,a); this.flashCol=col||'#ffffff'; },
  /* 태그 섬광 : 두 기사 사이를 가로지르는 빛줄기 + 십자 섬광 + 잔상 슬래시 */
  tagFlash(x1,y1,x2,y2,c1,c2){
    const mx=(x1+x2)/2,my=(y1+y2)/2, dx=x2-x1, dy=y2-y1, L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L;
    this.beam(x1-ux*36,y1-uy*36,x2+ux*36,y2+uy*36,c1,0.42,17); this.beam(x1-ux*22,y1-uy*22,x2+ux*22,y2+uy*22,c2,0.38,8);
    this.beam(mx-96,my-62,mx+96,my+62,'#ffffff',0.34,7); this.beam(mx-96,my+62,mx+96,my-62,c2,0.36,6);
    this.ring(x1,y1,8,58,c1,0.4,5); this.ring(x2,y2,8,58,c2,0.4,5); this.ring(mx,my,6,104,'#fff3c8',0.44,4);
    this.slashArc(x1,y1,1,c1,0.26,46); this.slashArc(x2,y2,-1,c2,0.26,46);
    for(let i=0;i<10;i++){ const a=rnd(0,TAU); this.parts.push({x:mx,y:my,vx:Math.cos(a)*rnd(80,300),vy:Math.sin(a)*rnd(80,300),life:rnd(.22,.46),max:.46,col:i%2?c1:c2,g:120,r:rnd(1.6,3),shape:'star',rot:a,vr:rnd(-4,4)}); }
    this.flashS(0.34,'#fff3d6');
  },
  /* 협동 필살 십자 참격 */
  crossSlash(cx,cy,col,life){ this.beams.push({x1:cx-260,y1:cy-170,x2:cx+260,y2:cy+170,col:col||'#fff6d8',life:life||.6,max:life||.6,w:22,big:1}); this.beams.push({x1:cx+260,y1:cy-170,x2:cx-260,y2:cy+170,col:col||'#fff6d8',life:life||.6,max:life||.6,w:16,big:1}); this.ring(cx,cy,20,300,col||'#ffe9a0',0.6,10); this.ring(cx,cy,10,220,'#ffffff',0.45,5); this.flashS(0.55,'#fff6dc'); this.focus(22,col||'#ffe9a0'); this.shake(14); },
  update(dt){
    for(let i=this.parts.length-1;i>=0;i--){ const p=this.parts[i]; p.life-=dt; p.vy+=p.g*dt; p.x+=p.vx*dt; p.y+=p.vy*dt; p.rot+=p.vr*dt; if(p.shape==='leaf') p.vx+=Math.sin(p.life*9)*30*dt; if(p.life<=0) this.parts.splice(i,1); }
    for(let i=this.rings.length-1;i>=0;i--){ const r=this.rings[i]; r.life-=dt; if(r.life<=0) this.rings.splice(i,1); }
    for(let i=this.texts.length-1;i>=0;i--){ const t=this.texts[i]; t.life-=dt; t.y+=t.vy*dt; if(t.life<=0) this.texts.splice(i,1); }
    for(let i=this.slashes.length-1;i>=0;i--){ const s=this.slashes[i]; s.life-=dt; if(s.life<=0) this.slashes.splice(i,1); }
    for(let i=this.streaks.length-1;i>=0;i--){ const s=this.streaks[i]; s.life-=dt; if(s.life<=0) this.streaks.splice(i,1); }
    for(let i=this.beams.length-1;i>=0;i--){ const b=this.beams[i]; b.life-=dt; if(b.life<=0) this.beams.splice(i,1); }
    this.shk=Math.max(0,this.shk-dt*36); this.hitStop=Math.max(0,this.hitStop-dt); this.flash=Math.max(0,this.flash-dt*2.6);
    if(this.focusLife>0) this.focusLife-=dt;
  },
  draw(c){
    // 빛줄기 빔 (가산)
    for(const b of this.beams){ const k=b.life/b.max; const bw=Math.max(1,b.w*(b.big?(1.6-k*0.6):(0.55+k*0.85)));
      // 파스텔 배경에서도 또렷하도록 어두운 테두리 → 가산 광선 → 흰 심
      c.save(); c.lineCap='round'; c.globalAlpha=k*0.32; c.strokeStyle='#2a1a40'; c.lineWidth=bw*1.7;
      c.beginPath(); c.moveTo(b.x1,b.y1); c.lineTo(b.x2,b.y2); c.stroke(); c.restore();
      c.save(); c.globalCompositeOperation='lighter'; c.lineCap='round';
      c.globalAlpha=k*0.95; c.strokeStyle=b.col; c.lineWidth=bw;
      c.beginPath(); c.moveTo(b.x1,b.y1); c.lineTo(b.x2,b.y2); c.stroke();
      c.globalAlpha=k*0.85; c.strokeStyle='#ffffff'; c.lineWidth=Math.max(1,bw*0.34*(0.5+k)); c.stroke(); c.restore(); }
    // 잔상 슬래시 스트리크
    for(const s of this.streaks){ const k=s.life/s.max; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=k*0.9; c.lineCap='round';
      const nx=-s.dy, ny=s.dx, L=Math.hypot(nx,ny)||1, ox=nx/L*s.len*0.5*(1-k*0.4), oy=ny/L*s.len*0.5*(1-k*0.4);
      c.strokeStyle=s.col; c.lineWidth=Math.max(1,s.w*k+1); c.beginPath(); c.moveTo(s.x-ox,s.y-oy); c.lineTo(s.x+ox,s.y+oy); c.stroke();
      c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=Math.max(1,s.w*k*0.36); c.stroke(); c.restore(); }
    // 베기 아크
    for(const s of this.slashes){ const k=1-s.life/s.max; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=Math.sin(Math.min(1,k*1.3)*Math.PI)*0.95;
      const a0=-1.2+k*0.75, a1=0.95+k*0.3;
      c.strokeStyle=s.col; c.lineCap='round'; c.lineWidth=Math.max(1,11*(1-k));
      c.beginPath(); c.ellipse(s.x,s.y,s.r,s.r*0.84,0,s.dir>0?a0:a1,s.dir>0?a1:a0); c.stroke();
      c.strokeStyle='rgba(255,255,255,.92)'; c.lineWidth=Math.max(1,4*(1-k));
      c.beginPath(); c.ellipse(s.x,s.y,s.r-5,s.r*0.84-5,0,s.dir>0?a0+0.15:a1-0.15,s.dir>0?a1-0.1:a0+0.1); c.stroke(); c.restore(); }
    // 충격파 링
    for(const r of this.rings){ const k=1-r.life/r.max, rad=lerp(r.r0,r.r1,1-Math.pow(1-k,2.2)); c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=(1-k)*0.95;
      c.strokeStyle=r.col; c.lineWidth=Math.max(1,r.lw*(1-k*0.55)); c.beginPath(); c.arc(r.x,r.y,rad,0,TAU); c.stroke();
      c.globalAlpha=(1-k)*0.4; c.lineWidth=Math.max(1,r.lw*2.2*(1-k)); c.stroke(); c.restore(); }
    // 파티클
    for(const p of this.parts){ const k=p.life/p.max;
      if(p.shape==='conf'||p.shape==='leaf'){ c.save(); c.globalAlpha=Math.min(1,k*1.8); c.fillStyle=p.col; c.translate(p.x,p.y); c.rotate(p.rot);
        if(p.shape==='leaf'){ c.beginPath(); c.moveTo(-p.r,0); c.quadraticCurveTo(0,-p.r*0.9,p.r,0); c.quadraticCurveTo(0,p.r*0.9,-p.r,0); c.fill(); } else c.fillRect(-p.r,-p.r*0.6,p.r*2,p.r*1.2); c.restore(); }
      else if(p.shape==='snow'){ drawGlow(c,p.x,p.y,p.r*2.6,p.col,k*0.5); c.save(); c.globalAlpha=Math.min(1,k*1.6); c.fillStyle='#ffffff'; c.beginPath(); c.arc(p.x,p.y,p.r*0.8*k+0.4,0,TAU); c.fill(); c.restore(); }
      else if(p.shape==='star'){ drawGlow(c,p.x,p.y,p.r*3.4,p.col,k*0.8); c.save(); c.globalAlpha=Math.min(1,k*1.8); c.translate(p.x,p.y); c.rotate(p.rot); c.fillStyle=p.col; c.beginPath(); for(let j=0;j<4;j++){ const a=j/4*TAU; c.lineTo(Math.cos(a)*p.r*2.1,Math.sin(a)*p.r*2.1); c.lineTo(Math.cos(a+TAU/8)*p.r*0.7,Math.sin(a+TAU/8)*p.r*0.7); } c.closePath(); c.fill(); c.restore(); }
      else { drawGlow(c,p.x,p.y,p.r*3.2,p.col,k*0.75); c.save(); c.globalAlpha=Math.min(1,k*1.8); c.fillStyle=p.col; c.beginPath(); c.arc(p.x,p.y,p.r*0.9*k+0.4,0,TAU); c.fill(); c.restore(); } }
    // 집중선
    if(this.focusLife>0&&this.focusN>0){ const k=this.focusLife/0.42; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=k*0.5; c.fillStyle=this.focusCol;
      for(let i=0;i<this.focusN;i++){ const a=(i/this.focusN)*TAU+(1-k)*0.5, r0=280+rnd(-18,18), r1=150+rnd(-26,10), w=0.01+Math.random()*0.008;
        c.beginPath(); c.moveTo(W/2+Math.cos(a)*r0, 350+Math.sin(a)*r0*1.1); c.lineTo(W/2+Math.cos(a-w)*r1, 350+Math.sin(a-w)*r1*1.1); c.lineTo(W/2+Math.cos(a+w)*r1, 350+Math.sin(a+w)*r1*1.1); c.closePath(); c.fill(); }
      c.restore(); }
    // 텍스트
    for(const t of this.texts){ const k=t.life/t.max, pop=k>0.82?(1.25-(k-0.82)*1.4):1; c.save(); c.globalAlpha=Math.min(1,k*2.4); c.textAlign='center'; c.font='900 '+Math.round(t.size*pop)+'px system-ui,sans-serif';
      c.lineWidth=Math.max(3,t.size*0.28); c.strokeStyle='rgba(30,20,44,.9)'; c.lineJoin='round'; c.strokeText(t.str,t.x,t.y); c.fillStyle=t.col; c.fillText(t.str,t.x,t.y); c.restore(); }
    if(this.flash>0){ c.save(); c.globalAlpha=this.flash*0.62; c.fillStyle=this.flashCol; c.fillRect(0,0,W,H); c.restore(); }
  }
};
const GameFX={
  burst:(x,y,col,n,spd,shape)=>FX.burst(x,y,col,n,spd,shape), embers:(x,y,col,n)=>FX.embers(x,y,col,n), petals:(x,y,col,n)=>FX.petals(x,y,col,n), snow:(x,y,col,n)=>FX.snow(x,y,col,n),
  spark:(x,y,dx,dy,col,n)=>FX.spark(x,y,dx,dy,col,n), confetti:(x,y,n)=>FX.confetti(x,y,n),
  ring:(x,y,r0,r1,col,life,lw)=>FX.ring(x,y,r0,r1,col,life,lw), text:(x,y,s,col,size,life,vy)=>FX.text(x,y,s,col,size,life,vy),
  slash:(x,y,dir,col,life,r)=>FX.slashArc(x,y,dir,col,life,r), streak:(x,y,dx,dy,col,life,w,len)=>FX.streak(x,y,dx,dy,col,life,w,len),
  beam:(x1,y1,x2,y2,col,life,w)=>FX.beam(x1,y1,x2,y2,col,life,w), tagFlash:(a,b,c,d,e,f)=>FX.tagFlash(a,b,c,d,e,f), crossSlash:(x,y,c,l)=>FX.crossSlash(x,y,c,l),
  shake:a=>FX.shake(a), hit:t=>FX.hit(t), flash:(a,col)=>FX.flashS(a,col), focus:(n,col)=>FX.focus(n,col), reset:()=>FX.reset(), update:dt=>FX.update(dt), draw:c=>FX.draw(c)
};
/* ---------- 배경 : 동화 종이 텍스처 + 3챕터 다층 패럴랙스 + night / dawn ---------- */
function off(){ const c2=newCanvasEl(); c2.width=W*SS; c2.height=H*SS; const x=c2.getContext('2d'); x.scale(SS,SS); return {c:c2,x:x}; }
const BG={far:{},mid:{},ground:{},grain:null,vig:null,pat:null};
const PAR={x:0,y:0};
function makeGrain(){
  const o=off(), x=o.x, rng=seeded(4242);
  x.clearRect(0,0,W,H);
  for(let i=0;i<5200;i++){ const px=rng()*W, py=rng()*H, a=0.02+rng()*0.05; x.fillStyle=rng()<0.55?'rgba(90,70,60,'+a.toFixed(3)+')':'rgba(255,255,255,'+a.toFixed(3)+')'; x.fillRect(px,py,1+rng()*1.6,1+rng()*1.6); }
  // 종이 섬유
  for(let i=0;i<160;i++){ const px=rng()*W, py=rng()*H, L=6+rng()*22, a=rng()*0.07; x.strokeStyle='rgba(120,95,70,'+a.toFixed(3)+')'; x.lineWidth=0.6; x.beginPath(); x.moveTo(px,py); x.quadraticCurveTo(px+L*0.5,py+(rng()-0.5)*4,px+L,py+(rng()-0.5)*6); x.stroke(); }
  // 수채 번짐 얼룩
  for(let i=0;i<28;i++){ const px=rng()*W, py=rng()*H, r=30+rng()*70; const gr=x.createRadialGradient(px,py,0,px,py,r); gr.addColorStop(0,'rgba(140,110,80,'+(0.018+rng()*0.025).toFixed(3)+')'); gr.addColorStop(1,'rgba(140,110,80,0)'); x.fillStyle=gr; x.fillRect(px-r,py-r,r*2,r*2); }
  BG.grain=o.c;
}
function grain(){ if(!BG.grain) makeGrain(); return BG.grain; }
function vig(){ if(BG.vig) return BG.vig; const o=off(); const gr=o.x.createRadialGradient(W/2,H*0.46,H*0.28,W/2,H*0.5,H*0.84); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(0.62,'rgba(0,0,0,.10)'); gr.addColorStop(1,'rgba(10,6,24,.58)'); o.x.fillStyle=gr; o.x.fillRect(0,0,W,H); BG.vig=o.c; return BG.vig; }
function drawVignette(c,a){ c.save(); c.globalAlpha=a==null?1:a; c.drawImage(vig(),0,0,W,H); c.restore(); }
function wcBlob(c,x,y,rx,ry,col,a){
  c.save(); c.translate(x,y); c.scale(1,ry/rx);
  const gr=c.createRadialGradient(0,0,0,0,0,rx); gr.addColorStop(0,hexA(col,a)); gr.addColorStop(0.55,hexA(col,a*0.62)); gr.addColorStop(1,hexA(col,0));
  c.fillStyle=gr; c.beginPath(); c.arc(0,0,rx,0,TAU); c.fill(); c.restore();
}
function strokePath(c){ c.beginPath(); c.moveTo(PATH[0][0],PATH[0][1]); for(let i=1;i<PATH.length;i++) c.lineTo(PATH[i][0],PATH[i][1]); c.stroke(); }
const PPATH=(function(){ const pts=[]; let idx=0; for(let i=0;i<PATH.length-1;i++){ const ax=PATH[i][0],ay=PATH[i][1],bx=PATH[i+1][0],by=PATH[i+1][1], L=Math.hypot(bx-ax,by-ay), ux=(bx-ax)/L, uy=(by-ay)/L, a=Math.atan2(uy,ux); const n=Math.floor(L/24); for(let k=0;k<n;k++){ const d=k*24+(i===0?12:0); pts.push({x:ax+ux*d,y:ay+uy*d,a,i:idx++,nx:-uy,ny:ux}); } } return pts; })();

/* ----- 길 타일 (ground 레이어) ----- */
function drawPathGround(c,kind){
  const rng=seeded(31*100+kind);
  const cols=kind===0?{sh:'rgba(70,50,90,.26)',edge:'#a87a52',fill:'#f6e2b4',t1:'#fbeccc',t2:'#efd6a2',line:'#b98a5e',hi:'rgba(255,255,255,.5)'}
    :kind===1?{sh:'rgba(10,30,70,.4)',edge:'#5e86b8',fill:'#cfe8fb',t1:'#e8f5ff',t2:'#b9dcf4',line:'#7fa6cf',hi:'rgba(255,255,255,.8)'}
    :{sh:'rgba(10,4,16,.5)',edge:'#6b2a44',fill:'#4a1c34',t1:'#5e2644',t2:'#3d1630',line:'#c98a3a',hi:'rgba(255,200,120,.35)'};
  c.save(); c.lineJoin='round'; c.lineCap='round';
  c.save(); c.translate(0,4); c.strokeStyle=cols.sh; c.lineWidth=46; strokePath(c); c.restore();
  c.strokeStyle=cols.edge; c.lineWidth=42; strokePath(c);
  c.strokeStyle=cols.fill; c.lineWidth=34; strokePath(c);
  for(const p of PPATH){
    c.save(); c.translate(p.x,p.y); c.rotate(p.a);
    const h=16,w=27+((p.i%3)-1)*1.6;
    rr(c,-h/2,-w/2,h,w,5); c.fillStyle=(p.i%2?cols.t1:cols.t2); c.fill(); c.strokeStyle=cols.line; c.lineWidth=1.3; c.stroke();
    c.fillStyle=cols.hi; rr(c,-h/2+2,-w/2+2,3,w-4,1.5); c.fill();
    if(kind===2 && p.i%2===0){ c.strokeStyle='rgba(255,190,110,.75)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-3,-4); c.lineTo(3,0); c.lineTo(-3,4); c.stroke(); }
    c.restore();
    if(p.i%2===0){
      for(const s of [-1,1]){
        const ex=p.x+p.nx*s*25, ey=p.y+p.ny*s*25;
        if(kind===0){
          c.strokeStyle=rng()<0.5?'#6fae6c':'#8cc97c'; c.lineWidth=1.4; c.lineCap='round';
          for(let k=-1;k<=1;k++){ c.beginPath(); c.moveTo(ex+k*2,ey+2); c.quadraticCurveTo(ex+k*4,ey-4,ex+k*5+(rng()-0.5)*2,ey-8-rng()*3); c.stroke(); }
          if(rng()<0.28){ c.fillStyle=rng()<0.5?'#fff3b0':'#ffc6d6'; c.beginPath(); c.arc(ex,ey-5,2.1,0,TAU); c.fill(); c.strokeStyle='rgba(90,70,50,.45)'; c.lineWidth=0.8; c.stroke(); }
        } else if(kind===1){
          c.fillStyle='rgba(240,250,255,.88)'; c.beginPath(); c.ellipse(ex,ey+1,6+rng()*3,2.6,0,0,TAU); c.fill();
          if(rng()<0.3){ c.save(); c.translate(ex,ey-12); c.fillStyle='rgba(200,240,255,.85)'; c.beginPath(); c.moveTo(0,-7); c.lineTo(4,0); c.lineTo(0,7); c.lineTo(-4,0); c.closePath(); c.fill(); c.strokeStyle='rgba(80,130,180,.8)'; c.lineWidth=1; c.stroke(); c.restore(); }
        } else {
          if(rng()<0.55){ drawGlow(c,ex,ey,7,'#ff8a4a',0.5); c.fillStyle='#ffd08a'; c.beginPath(); c.arc(ex,ey,1.5,0,TAU); c.fill(); }
          if(rng()<0.25){ c.fillStyle='#240c1e'; c.beginPath(); c.moveTo(ex-4,ey+6); c.lineTo(ex,ey-8); c.lineTo(ex+4,ey+6); c.closePath(); c.fill(); c.strokeStyle='rgba(255,150,90,.4)'; c.lineWidth=1; c.stroke(); }
        }
      }
    }
  }
  // 등대 탑 받침 돌
  c.save();
  c.fillStyle='rgba(20,12,30,.32)'; c.beginPath(); c.ellipse(TOWER.x,TOWER.y+22,58,20,0,0,TAU); c.fill();
  c.beginPath(); c.ellipse(TOWER.x,TOWER.y+18,52,17,0,0,TAU); c.fillStyle=kind===0?'#e6d2a8':kind===1?'#c9e4f8':'#4a2038'; c.fill(); c.strokeStyle=cols.line; c.lineWidth=2; c.stroke();
  c.beginPath(); c.ellipse(TOWER.x,TOWER.y+16,42,12,0,0,TAU); c.strokeStyle=hexA(kind===2?'#ffb35c':'#ffffff',0.55); c.lineWidth=1.4; c.setLineDash([5,5]); c.stroke(); c.setLineDash([]);
  c.restore();
  c.restore();
}

/* ----- far / mid 정적 레이어 ----- */
function buildForestFar(){
  const o=off(), c=o.x;
  const sky=c.createLinearGradient(0,0,0,800); sky.addColorStop(0,'#fff7e2'); sky.addColorStop(0.35,'#e7f6d8'); sky.addColorStop(0.7,'#bfe7c4'); sky.addColorStop(1,'#9dd4ae'); c.fillStyle=sky; c.fillRect(0,0,W,H);
  // 해
  const sg=c.createRadialGradient(86,150,10,86,150,210); sg.addColorStop(0,'rgba(255,248,210,.98)'); sg.addColorStop(0.18,'rgba(255,235,160,.85)'); sg.addColorStop(0.5,'rgba(255,225,150,.28)'); sg.addColorStop(1,'rgba(255,225,150,0)'); c.fillStyle=sg; c.fillRect(0,0,W,H);
  c.fillStyle='rgba(255,250,225,.9)'; c.beginPath(); c.arc(86,150,34,0,TAU); c.fill();
  // 먼 산/숲 능선
  const layers=[['#d3efdc',330,70],['#bfe5c8',400,58],['#a8d8b6',470,48]];
  for(const [col,by,amp] of layers){ c.fillStyle=col; c.beginPath(); c.moveTo(-10,800); c.lineTo(-10,by); for(let x=0;x<=410;x+=40){ c.quadraticCurveTo(x+20,by-(Math.sin(x*0.03+by)*amp*0.6+amp*0.4),x+40,by-amp*(0.3+0.3*Math.sin(x*0.017))); } c.lineTo(W+10,800); c.closePath(); c.fill(); }
  // 먼 탑 실루엣 (중앙 위)
  c.save(); c.globalAlpha=0.85;
  const tx=250,ty=206;
  c.fillStyle='#cfd3ef'; c.beginPath(); c.moveTo(tx-16,ty+150); c.lineTo(tx-11,ty+34); c.lineTo(tx+11,ty+34); c.lineTo(tx+16,ty+150); c.closePath(); c.fill();
  c.fillStyle='#b9c0e4'; c.beginPath(); c.moveTo(tx-16,ty+38); c.lineTo(tx,ty-4); c.lineTo(tx+16,ty+38); c.closePath(); c.fill();
  c.fillStyle='#eef2ff'; c.beginPath(); c.roundRect(tx-7,ty-14,14,16,3); c.fill();
  c.fillStyle='#a9b2dc'; c.beginPath(); c.moveTo(tx-13,ty+70); c.lineTo(tx-7,ty+70); c.lineTo(tx,ty+82); c.lineTo(tx+7,ty+70); c.lineTo(tx+13,ty+70); c.lineTo(tx,ty+96); c.closePath(); c.fill();
  c.restore();
  // 먼 나무 줄
  const rng=seeded(101);
  for(let i=0;i<26;i++){ const x=rng()*390, y=430+rng()*140, r=14+rng()*16; c.fillStyle=hexA('#9ed2ae',0.72); c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.fillStyle='rgba(160,120,90,.5)'; c.fillRect(x-1.5,y+r*0.7,3,r*0.7); }
  // 햇살 물감 번짐
  wcBlob(c,86,150,240,210,'#fff0b0',0.35); wcBlob(c,340,520,180,150,'#c9f0d0',0.3); wcBlob(c,60,640,170,150,'#d8f6dc',0.3);
  return o.c;
}
function buildForestMid(){
  const o=off(), c=o.x;
  // 왼쪽 큰 나무
  c.fillStyle='#b98a63'; c.beginPath(); c.moveTo(-8,800); c.quadraticCurveTo(16,560,36,300); c.lineTo(64,300); c.quadraticCurveTo(60,560,88,800); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  c.strokeStyle='rgba(120,82,52,.55)'; c.lineWidth=2; for(let k=0;k<5;k++){ c.beginPath(); c.moveTo(22+k*9,760-k*30); c.quadraticCurveTo(34+k*6,600-k*40,44+k*3,360+k*20); c.stroke(); }
  const leaf1=['#7cc486','#63b277','#93d69a','#a9e0a4'];
  for(const [x,y,r,col] of [[52,236,62,leaf1[1]],[110,214,52,leaf1[0]],[8,190,56,leaf1[3]],[150,300,40,leaf1[2]],[66,150,54,leaf1[0]],[136,140,46,leaf1[3]],[18,320,44,leaf1[1]],[190,220,32,leaf1[2]],[196,170,26,leaf1[0]]]){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.strokeStyle='rgba(50,96,70,.5)'; c.lineWidth=2; c.stroke(); }
  // 잎 하이라이트
  const rng=seeded(207);
  for(let i=0;i<26;i++){ const x=10+rng()*210, y=110+rng()*180; wcBlob(c,x,y,10+rng()*10,8+rng()*6,'#f6ffd8',0.55); }
  // 오른쪽 나무
  c.fillStyle='#b98a63'; c.beginPath(); c.moveTo(300,800); c.quadraticCurveTo(322,600,332,330); c.lineTo(362,330); c.quadraticCurveTo(376,620,398,800); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  for(const [x,y,r,col] of [[360,270,56,leaf1[1]],[312,240,44,leaf1[0]],[388,210,50,leaf1[3]],[268,300,30,leaf1[2]],[346,170,46,leaf1[0]],[292,180,34,leaf1[3]],[380,120,40,leaf1[2]],[246,220,22,leaf1[0]]]){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); c.strokeStyle='rgba(50,96,70,.5)'; c.lineWidth=2; c.stroke(); }
  for(let i=0;i<16;i++){ const x=250+rng()*140, y=130+rng()*150; wcBlob(c,x,y,9+rng()*9,7+rng()*5,'#f6ffd8',0.5); }
  // 넝쿨
  c.strokeStyle='#5da46e'; c.lineWidth=2.4; c.lineCap='round';
  for(const [x0,y0,x1,len] of [[70,320,86,120],[330,340,340,96],[250,150,236,70],[110,240,118,90]]){ c.beginPath(); c.moveTo(x0,y0); c.quadraticCurveTo(x0+14,y0+len*0.5,x1,y0+len); c.stroke(); for(let k=1;k<=3;k++){ const yy=y0+len*k/4; c.fillStyle='#7fcf88'; c.beginPath(); c.ellipse(x1+(k%2?6:-6),yy,7,3.4,k%2?0.5:-0.5,0,TAU); c.fill(); c.strokeStyle='rgba(50,96,70,.5)'; c.lineWidth=1.2; c.stroke(); c.strokeStyle='#5da46e'; c.lineWidth=2.4; } }
  // 위쪽 잎 그늘 프레임
  c.fillStyle='rgba(84,160,110,.38)'; for(const [x,y,r] of [[-6,44,34],[40,34,26],[96,30,22],[292,30,22],[350,36,28],[396,48,34]]){ c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
  return o.c;
}
function buildLakeFar(){
  const o=off(), c=o.x, rng=seeded(202);
  const sky=c.createLinearGradient(0,0,0,800); sky.addColorStop(0,'#070f28'); sky.addColorStop(0.3,'#122a55'); sky.addColorStop(0.52,'#2f5f93'); sky.addColorStop(0.66,'#9fd4ef'); sky.addColorStop(1,'#d6f1ff'); c.fillStyle=sky; c.fillRect(0,0,W,H);
  for(let i=0;i<90;i++){ const x=rng()*W, y=rng()*380, r=0.6+rng()*1.5; c.fillStyle='rgba(230,246,255,'+(0.3+rng()*0.6).toFixed(2)+')'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
  // 설산
  for(const [pts,col,snow] of [[[[-10,430],[60,300],[130,360],[210,250],[300,350],[370,290],[400,420]],'#2a466e','#dff4ff'],[[[-10,470],[80,390],[170,440],[260,380],[350,430],[400,400],[400,470]],'#1f3558','#c6e6fa']]){
    c.fillStyle=col; c.beginPath(); c.moveTo(-10,520); for(const p of pts) c.lineTo(p[0],p[1]); c.lineTo(W+10,520); c.closePath(); c.fill();
    c.fillStyle=snow; for(let i=1;i<pts.length-1;i+=2){ const [x,y]=pts[i]; c.beginPath(); c.moveTo(x-16,y+18); c.lineTo(x,y); c.lineTo(x+14,y+16); c.lineTo(x+4,y+12); c.lineTo(x-4,y+16); c.closePath(); c.fill(); }
  }
  // 호수 수평선
  const lk=c.createLinearGradient(0,470,0,800); lk.addColorStop(0,'#a8dcf4'); lk.addColorStop(0.4,'#6db2dd'); lk.addColorStop(1,'#bfe8ff'); c.fillStyle=lk; c.fillRect(0,470,W,340);
  for(let i=0;i<40;i++){ const y=480+rng()*300, x=rng()*380, w=20+rng()*90; c.fillStyle='rgba(255,255,255,'+(0.12+rng()*0.24).toFixed(2)+')'; c.beginPath(); c.ellipse(x,y,w*0.5,1.4+rng()*1.2,0,0,TAU); c.fill(); }
  // 호수에 비친 탑
  c.save(); c.globalAlpha=0.32; c.translate(250,470); c.scale(1,-0.8);
  c.fillStyle='#3a5a8a'; c.beginPath(); c.moveTo(-14,0); c.lineTo(-9,-112); c.lineTo(9,-112); c.lineTo(14,0); c.closePath(); c.fill();
  c.beginPath(); c.moveTo(-14,-108); c.lineTo(0,-146); c.lineTo(14,-108); c.closePath(); c.fill(); c.restore();
  // 먼 소나무 줄
  for(let i=0;i<18;i++){ const x=rng()*390, y=452+rng()*20, h=22+rng()*26; c.fillStyle='rgba(18,42,70,.85)'; c.beginPath(); c.moveTo(x,y-h); c.lineTo(x+h*0.32,y); c.lineTo(x-h*0.32,y); c.closePath(); c.fill(); }
  wcBlob(c,90,470,220,80,'#c8f4ff',0.4); wcBlob(c,300,540,180,70,'#9fe0ff',0.35);
  return o.c;
}
function buildLakeMid(){
  const o=off(), c=o.x;
  // 좌우 얼음 절벽
  const ice=(side)=>{ c.save(); if(side){ c.translate(W,0); c.scale(-1,1); }
    c.fillStyle=lgrad(c,0,300,90,560,[[0,'rgba(180,226,250,.92)'],[1,'rgba(110,170,215,.78)']]);
    c.beginPath(); c.moveTo(-4,330); c.lineTo(34,300); c.lineTo(64,360); c.lineTo(52,470); c.lineTo(86,540); c.lineTo(60,640); c.lineTo(-4,660); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
    c.strokeStyle='rgba(255,255,255,.75)'; c.lineWidth=2; c.beginPath(); c.moveTo(34,300); c.lineTo(28,390); c.lineTo(52,470); c.moveTo(10,420); c.lineTo(40,500); c.stroke();
    c.restore(); };
  ice(0); ice(1);
  // 고드름
  for(const [x,y,h] of [[70,330,34],[84,352,24],[316,332,36],[300,356,22]]){ c.fillStyle='rgba(214,244,255,.9)'; c.beginPath(); c.moveTo(x-5,y); c.lineTo(x,y+h); c.lineTo(x+5,y); c.closePath(); c.fill(); c.strokeStyle='rgba(110,170,210,.8)'; c.lineWidth=1.2; c.stroke(); }
  // 눈 덮인 소나무
  const pine=(x,y,s)=>{ c.fillStyle='#16304f'; c.beginPath(); c.roundRect(x-3*s,y-6*s,6*s,22*s,2); c.fill();
    for(let k=0;k<3;k++){ const w=(26-k*6)*s, yy=y-k*20*s; c.fillStyle=k%2?'#1d3d63':'#244a75'; c.beginPath(); c.moveTo(x,yy-36*s); c.lineTo(x+w,yy); c.lineTo(x-w,yy); c.closePath(); c.fill(); ol(c,1.8); c.stroke();
      c.fillStyle='rgba(235,248,255,.9)'; c.beginPath(); c.moveTo(x,yy-36*s); c.lineTo(x+w*0.55,yy-18*s); c.quadraticCurveTo(x,yy-12*s,x-w*0.55,yy-18*s); c.closePath(); c.fill(); } };
  pine(46,470,1.15); pine(340,486,1.0); pine(26,560,0.8); pine(366,570,0.86); pine(120,440,0.55); pine(290,446,0.6);
  // 얼음 수정
  const crystal=(x,y,s)=>{ c.save(); c.translate(x,y); c.fillStyle='rgba(190,236,255,.9)'; c.beginPath(); c.moveTo(0,-16*s); c.lineTo(7*s,0); c.lineTo(0,10*s); c.lineTo(-7*s,0); c.closePath(); c.fill(); ol(c,1.8); c.stroke(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-2*s,-8*s); c.lineTo(-2*s,2*s); c.stroke(); c.restore(); };
  crystal(70,600,1.0); crystal(86,610,0.7); crystal(320,596,1.1); crystal(302,608,0.7);
  return o.c;
}
function buildCastleFar(){
  const o=off(), c=o.x, rng=seeded(303);
  const sky=c.createLinearGradient(0,0,0,800); sky.addColorStop(0,'#120616'); sky.addColorStop(0.35,'#3a0f24'); sky.addColorStop(0.62,'#7c2432'); sky.addColorStop(1,'#3a1226'); c.fillStyle=sky; c.fillRect(0,0,W,H);
  for(let i=0;i<70;i++){ const x=rng()*W,y=rng()*360,r=0.6+rng()*1.4; c.fillStyle='rgba(255,190,160,'+(0.25+rng()*0.5).toFixed(2)+')'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
  // 붉은 달
  const mx=272,my=158;
  wcBlob(c,mx,my,170,170,'#ff6a5a',0.45); wcBlob(c,mx,my,110,110,'#ff9a7a',0.55);
  c.fillStyle=lgrad(c,mx-70,my-70,mx+70,my+70,[[0,'#ffd0b0'],[0.45,'#ff7a5e'],[1,'#c22a3a']]); c.beginPath(); c.arc(mx,my,70,0,TAU); c.fill();
  c.fillStyle='rgba(150,30,50,.32)'; for(const [dx,dy,r] of [[-24,-14,14],[16,10,20],[-6,34,9],[34,-28,10],[-38,22,8]]){ c.beginPath(); c.arc(mx+dx,my+dy,r,0,TAU); c.fill(); }
  c.strokeStyle='rgba(255,200,150,.35)'; c.lineWidth=2; c.beginPath(); c.arc(mx,my,86,0,TAU); c.stroke();
  // 원경 성채 실루엣 + 첨탑
  const sils=[[20,470,26,150],[64,480,20,110],[112,470,34,190],[170,486,24,120],[232,478,28,150],[300,470,32,180],[352,486,26,128]];
  for(const [x,by,w,h] of sils){ c.fillStyle='#1c0a20'; c.beginPath(); c.moveTo(x-w/2,by); c.lineTo(x-w/2,by-h); c.lineTo(x,by-h-w*0.9); c.lineTo(x+w/2,by-h); c.lineTo(x+w/2,by); c.closePath(); c.fill();
    c.fillStyle='rgba(255,190,100,.85)'; for(let k=0;k<3;k++){ if(rng()<0.6) c.fillRect(x-2,by-h+16+k*26,4,8); } }
  c.fillStyle='#1c0a20'; c.fillRect(0,470,W,26);
  // 지면
  c.fillStyle=lgrad(c,0,496,0,800,[[0,'#2a1024'],[1,'#150818']]); c.fillRect(0,496,W,304);
  for(let i=0;i<14;i++){ const x=rng()*390, y=520+rng()*250, w=20+rng()*60; c.strokeStyle='rgba(255,120,70,'+(0.12+rng()*0.22).toFixed(2)+')'; c.lineWidth=1.4; c.beginPath(); c.moveTo(x,y); c.lineTo(x+w,y+(rng()-0.5)*16); c.stroke(); }
  wcBlob(c,272,158,240,220,'#ff5a4a',0.3); wcBlob(c,80,560,200,120,'#ff8a4a',0.18);
  return o.c;
}
function buildCastleMid(){
  const o=off(), c=o.x;
  const pillar=(side)=>{ c.save(); if(side){ c.translate(W,0); c.scale(-1,1); }
    c.fillStyle=lgrad(c,0,0,64,0,[[0,'#2a1026'],[1,'#180a18']]); c.fillRect(0,90,44,560); ol(c,2.6); c.strokeRect(0,90,44,560);
    c.fillStyle='#3a1a34'; c.fillRect(0,84,58,22); ol(c,2.4); c.strokeRect(0,84,58,22); c.fillRect(0,630,58,20); ol(c,2.4); c.strokeRect(0,630,58,20);
    c.fillStyle='rgba(255,190,110,.5)'; for(let k=0;k<5;k++) c.fillRect(8,130+k*96,28,3);
    // 아치
    c.strokeStyle='#2a1026'; c.lineWidth=16; c.beginPath(); c.moveTo(44,120); c.quadraticCurveTo(150,40,240,58); c.stroke();
    c.strokeStyle='rgba(201,138,58,.55)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(44,110); c.quadraticCurveTo(150,32,240,50); c.stroke();
    // 배너
    c.fillStyle='#7a1c2c'; c.beginPath(); c.moveTo(56,120); c.lineTo(118,120); c.lineTo(118,206); c.lineTo(87,188); c.lineTo(56,206); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
    c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(87,134); c.lineTo(99,152); c.lineTo(87,170); c.lineTo(75,152); c.closePath(); c.fill(); ol(c,1.6); c.stroke();
    c.restore(); };
  pillar(0); pillar(1);
  return o.c;
}
function buildNightBg(){
  const o=off(), c=o.x, rng=seeded(404);
  const sky=c.createLinearGradient(0,0,0,800); sky.addColorStop(0,'#080c26'); sky.addColorStop(0.45,'#1a2450'); sky.addColorStop(0.8,'#343a72'); sky.addColorStop(1,'#232650'); c.fillStyle=sky; c.fillRect(0,0,W,H);
  for(let i=0;i<120;i++){ const x=rng()*W,y=rng()*440,r=0.5+rng()*1.6; c.fillStyle='rgba(230,236,255,'+(0.25+rng()*0.7).toFixed(2)+')'; c.beginPath(); c.arc(x,y,r,0,TAU); c.fill(); }
  // 달
  wcBlob(c,304,112,120,120,'#cfe0ff',0.35); c.fillStyle='#f2f0e0'; c.beginPath(); c.arc(304,112,36,0,TAU); c.fill(); c.fillStyle='rgba(180,190,215,.5)'; c.beginPath(); c.arc(294,104,8,0,TAU); c.arc(314,120,5,0,TAU); c.fill();
  // 별이 꺼지는 구름띠
  for(const [x,y,rx,ry] of [[80,200,120,22],[300,260,150,26],[170,330,180,30],[60,420,130,24]]) wcBlob(c,x,y,rx,ry,'#5a6ab0',0.28);
  // 언덕 · 마을 지붕
  c.fillStyle='#151a3a'; c.beginPath(); c.moveTo(0,800); c.lineTo(0,560); c.quadraticCurveTo(100,500,210,560); c.quadraticCurveTo(310,600,390,540); c.lineTo(390,800); c.closePath(); c.fill();
  // 마을 집들
  for(let i=0;i<9;i++){ const x=10+i*44+(rng()*10-5), y=560+rng()*16, w=26+rng()*12, h=22+rng()*14; c.fillStyle='#1d2248'; c.fillRect(x,y-h,w,h); c.beginPath(); c.moveTo(x-4,y-h); c.lineTo(x+w/2,y-h-16); c.lineTo(x+w+4,y-h); c.closePath(); c.fill();
    if(i%2===0){ c.fillStyle='rgba(255,214,120,.85)'; c.fillRect(x+w*0.4,y-h*0.7,4,5); } }
  // 빛 꺼진 탑 (거대한 등대)
  const tx=222;
  c.fillStyle='#1a2046'; c.beginPath(); c.moveTo(tx-34,600); c.lineTo(tx-22,250); c.lineTo(tx+22,250); c.lineTo(tx+34,600); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#242b58'; c.beginPath(); c.moveTo(tx-30,296); c.lineTo(tx+30,296); c.lineTo(tx+34,330); c.lineTo(tx-34,330); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.fillStyle='#2a3164'; c.beginPath(); c.roundRect(tx-24,212,48,44,6); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#131833'; for(const dx of [-14,0,14]) c.fillRect(tx+dx-2,220,4,32);
  c.fillStyle='#3a4278'; c.beginPath(); c.moveTo(tx-28,214); c.lineTo(tx,178); c.lineTo(tx+28,214); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  // 꺼진 등불 (회색)
  c.fillStyle='rgba(120,130,170,.7)'; c.beginPath(); c.arc(tx,232,9,0,TAU); c.fill();
  // 계단이 탑을 감고 있음
  c.strokeStyle='rgba(90,104,170,.65)'; c.lineWidth=3; for(let k=0;k<16;k++){ const yy=560-k*20, xx=tx-28+((k%2)?0:44); c.beginPath(); c.moveTo(tx-30+(k%2?0:52),yy); c.lineTo(tx+30,yy-6); c.stroke(); }
  // 안개
  for(const [x,y,rx,ry] of [[60,650,170,40],[320,690,160,36],[190,740,220,40]]) wcBlob(c,x,y,rx,ry,'#8a94d0',0.25);
  return o.c;
}
function buildDawnBg(){
  const o=off(), c=o.x, rng=seeded(505);
  const sky=c.createLinearGradient(0,0,0,800); sky.addColorStop(0,'#2c2360'); sky.addColorStop(0.32,'#a04a7a'); sky.addColorStop(0.58,'#ff9a6a'); sky.addColorStop(0.8,'#ffe0a0'); sky.addColorStop(1,'#fff2cc'); c.fillStyle=sky; c.fillRect(0,0,W,H);
  // 해
  const sx=110,sy=470;
  wcBlob(c,sx,sy,250,220,'#fff0b0',0.6); wcBlob(c,sx,sy,130,120,'#fffbe0',0.9); c.fillStyle='#fffbe8'; c.beginPath(); c.arc(sx,sy,44,0,TAU); c.fill();
  // 구름
  for(const [x,y,rx,ry,col,a] of [[80,300,120,20,'#ffe0c0',0.5],[300,350,140,18,'#ffd0a8',0.45],[190,250,110,16,'#e0b0c8',0.4],[330,470,120,16,'#fff0c0',0.5]]) wcBlob(c,x,y,rx,ry,col,a);
  // 새
  c.strokeStyle='rgba(60,30,50,.65)'; c.lineWidth=1.6; for(const [x,y] of [[60,200],[90,180],[128,210],[300,240],[330,220],[250,190]]){ c.beginPath(); c.moveTo(x-6,y); c.quadraticCurveTo(x-2,y-5,x,y); c.quadraticCurveTo(x+2,y-5,x+6,y); c.stroke(); }
  // 언덕
  c.fillStyle='#3a2a5a'; c.beginPath(); c.moveTo(0,800); c.lineTo(0,600); c.quadraticCurveTo(120,540,230,590); c.quadraticCurveTo(320,620,390,560); c.lineTo(390,800); c.closePath(); c.fill();
  c.fillStyle='#2c2048'; for(let i=0;i<8;i++){ const x=12+i*48+(rng()*8-4), y=600+rng()*14, w=24+rng()*10, h=20+rng()*12; c.fillRect(x,y-h,w,h); c.beginPath(); c.moveTo(x-3,y-h); c.lineTo(x+w/2,y-h-14); c.lineTo(x+w+3,y-h); c.closePath(); c.fill(); c.fillStyle='rgba(255,220,130,.9)'; c.fillRect(x+w*0.42,y-h*0.7,4,4.6); c.fillStyle='#2c2048'; }
  // 빛나는 탑
  const tx=222;
  wcBlob(c,tx,210,150,130,'#fff3b0',0.75);
  // 등대 빛줄기 (부채꼴)
  c.save(); c.globalCompositeOperation='lighter';
  for(const ang of [-2.6,-2.2,-1.9,-1.1,-0.8,-0.4]){ c.fillStyle='rgba(255,236,170,.16)'; c.beginPath(); c.moveTo(tx,212); c.lineTo(tx+Math.cos(ang)*520,tx*0+212+Math.sin(ang)*520-150); c.lineTo(tx+Math.cos(ang+0.07)*520,212+Math.sin(ang+0.07)*520-150); c.closePath(); c.fill(); }
  c.restore();
  c.fillStyle='#f4e6cf'; c.beginPath(); c.moveTo(tx-34,600); c.lineTo(tx-22,252); c.lineTo(tx+22,252); c.lineTo(tx+34,600); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#e2cfb2'; c.beginPath(); c.moveTo(tx-31,296); c.lineTo(tx+31,296); c.lineTo(tx+35,332); c.lineTo(tx-35,332); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.fillStyle='#c9b08c'; c.beginPath(); c.roundRect(tx-26,210,52,46,7); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#fff3b0'; c.beginPath(); c.arc(tx,232,15,0,TAU); c.fill(); c.fillStyle='#ffffff'; c.beginPath(); c.arc(tx,232,8,0,TAU); c.fill();
  c.fillStyle='#8a6a9a'; c.beginPath(); c.moveTo(tx-30,212); c.lineTo(tx,172); c.lineTo(tx+30,212); c.closePath(); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(tx,170,5,0,TAU); c.fill();
  // 창문 불빛
  c.fillStyle='rgba(255,220,130,.9)'; for(const [wy,wh] of [[350,14],[420,12],[490,12]]){ c.beginPath(); c.roundRect(tx-5,wy,10,wh,4); c.fill(); }
  // 계단
  c.strokeStyle='rgba(120,90,110,.6)'; c.lineWidth=3; for(let k=0;k<15;k++){ const yy=566-k*20; c.beginPath(); c.moveTo(tx-30+(k%2?0:52),yy); c.lineTo(tx+30,yy-6); c.stroke(); }
  // 꽃밭
  for(let i=0;i<26;i++){ const x=rng()*390, y=640+rng()*130; c.fillStyle=pick(['#ffd76a','#ff9ad6','#fff3c8','#9fe0a0']); c.beginPath(); c.arc(x,y,2+rng()*1.5,0,TAU); c.fill(); }
  return o.c;
}
function withGrain(cv){
  const o=off(); o.x.drawImage(cv,0,0,W,H);
  o.x.save(); o.x.globalCompositeOperation='overlay'; o.x.globalAlpha=0.9; if(!BG.patBaked) BG.patBaked=o.x.createPattern(grain(),'repeat'); o.x.fillStyle=BG.patBaked; o.x.fillRect(0,0,W,H); o.x.restore();
  o.x.save(); o.x.globalAlpha=0.3; o.x.drawImage(grain(),0,0,W,H); o.x.restore();
  return o.c;
}
function getFar(kind){ const k=String(kind); if(!BG.far[k]){ makeGrain(); BG.far[k]=withGrain(kind===0?buildForestFar():kind===1?buildLakeFar():kind===2?buildCastleFar():kind==='dawn'?buildDawnBg():buildNightBg()); } return BG.far[k]; }
function getMid(kind){ const k=String(kind); if(!BG.mid[k]){ BG.mid[k]=kind===0?buildForestMid():kind===1?buildLakeMid():kind===2?buildCastleMid():null; } return BG.mid[k]; }
function getGround(kind){ const k=String(kind); if(!BG.ground[k]){ if(kind===0||kind===1||kind===2){ const o=off(); drawPathGround(o.x,kind); BG.ground[k]=o.c; } else BG.ground[k]=null; } return BG.ground[k]; }

/* ----- 빛내림 스프라이트 (매 프레임 그라디언트 생성 대신 오프스크린 가산 빔) ----- */
const SHAFT={};
function shaftSprite(col){ if(SHAFT[col]) return SHAFT[col]; const cv2=newCanvasEl(); cv2.width=64; cv2.height=256; const x=cv2.getContext('2d');
  const gh=x.createLinearGradient(0,0,64,0); gh.addColorStop(0,hexA(col,0)); gh.addColorStop(0.5,hexA(col,0.95)); gh.addColorStop(1,hexA(col,0)); x.fillStyle=gh; x.fillRect(0,0,64,256);
  x.globalCompositeOperation='destination-in'; const gv=x.createLinearGradient(0,0,0,256); gv.addColorStop(0,'rgba(0,0,0,1)'); gv.addColorStop(0.5,'rgba(0,0,0,0.55)'); gv.addColorStop(1,'rgba(0,0,0,0)'); x.fillStyle=gv; x.fillRect(0,0,64,256);
  SHAFT[col]=cv2; return cv2; }
/* ----- 라이브 효과 : 빛내림 · 오로라 · 불티 · 별가루 ----- */
const AMB={pollen:[],snow:[],ember:[],petal:[],aurora:[],stars:[]};
(function initAmb(){ const r=seeded(88);
  for(let i=0;i<12;i++) AMB.pollen.push({x:r()*W,y:80+r()*520,ph:r()*TAU,sp:0.3+r()*0.5,r:2+r()*2.6});
  for(let i=0;i<34;i++) AMB.snow.push({x:r()*W,y:r()*H,ph:r()*TAU,sp:12+r()*24,r:1+r()*2.2,sw:6+r()*12});
  for(let i=0;i<26;i++) AMB.ember.push({x:r()*W,y:r()*H,ph:r()*TAU,sp:16+r()*34,r:0.9+r()*2.2,sw:4+r()*10});
  for(let i=0;i<14;i++) AMB.petal.push({x:r()*W,y:r()*H,ph:r()*TAU,sp:14+r()*22,r:2.2+r()*2.4,sw:8+r()*14,c:pick(['#ffd0e0','#fff0b8','#d8f4d0','#ffc0a0'])});
  for(let i=0;i<5;i++) AMB.aurora.push({x:60+i*66,ph:i*1.3,w:42+i*8,c:['#7df0c0','#8fc8ff','#b08cff','#ff9ad6','#8ff0d8'][i],sp:0.22+i*0.05});
  for(let i=0;i<40;i++) AMB.stars.push({x:r()*W,y:r()*400,ph:r()*TAU,r:0.8+r()*1.4});
})();
function liveForest(c,t,top){
  // 수채 빛내림 (대각선 가산 빔 스프라이트)
  c.save(); c.globalCompositeOperation='lighter';
  for(let i=0;i<5;i++){ const a=0.13+0.07*Math.sin(t*0.6+i*1.3); const x=10+i*74+Math.sin(t*0.3+i)*8;
    c.save(); c.globalAlpha=a; c.translate(x,66); c.rotate(0.3); c.drawImage(shaftSprite('#fff4c0'),-30,0,60,600); c.restore(); }
  c.restore();
  // 꽃가루
  for(const p of AMB.pollen){ const x=(p.x+Math.sin(t*p.sp+p.ph)*26+390)%390, y=top+((p.y-top*0.2-t*p.sp*9)%560+560)%560; drawGlow(c,x,y,p.r*2.6,'#fff3a8',0.55+0.25*Math.sin(t*2+p.ph)); c.fillStyle='rgba(255,252,220,.9)'; c.beginPath(); c.arc(x,y,p.r*0.6,0,TAU); c.fill(); }
  // 낙엽 (드물게 흘러내림)
  for(let i=0;i<5;i++){ const ph=t*0.35+i*2.1, x=((i*90+Math.sin(ph*1.3)*40+t*18)%420)-15, y=100+((t*34+i*130+Math.sin(ph)*20)%520); c.save(); c.translate(x,y); c.rotate(ph*2); c.fillStyle=i%2?'rgba(150,205,130,.85)':'rgba(240,200,110,.85)'; c.beginPath(); c.moveTo(-5,0); c.quadraticCurveTo(0,-4,5,0); c.quadraticCurveTo(0,4,-5,0); c.fill(); c.restore(); }
}
function liveLake(c,t,top){
  // 별 반짝임
  for(const s of AMB.stars){ const a=0.35+0.5*Math.max(0,Math.sin(t*1.6+s.ph)); c.fillStyle='rgba(225,244,255,'+a.toFixed(2)+')'; c.beginPath(); c.arc(s.x,s.y<top?s.y:200,s.r,0,TAU); c.fill(); }
  // 오로라 커튼
  c.save(); c.globalCompositeOperation='lighter';
  for(const a of AMB.aurora){
    if(!AMB.grad) AMB.grad={};
    let gr=AMB.grad[a.c]; if(!gr){ gr=c.createLinearGradient(0,40,0,460); gr.addColorStop(0,hexA(a.c,0)); gr.addColorStop(0.25,hexA(a.c,0.24)); gr.addColorStop(0.7,hexA(a.c,0.1)); gr.addColorStop(1,hexA(a.c,0)); AMB.grad[a.c]=gr; }
    c.fillStyle=gr; c.beginPath();
    const cx=a.x+Math.sin(t*a.sp+a.ph)*44, wv=26+a.w*0.3;
    c.moveTo(cx-wv,60); c.quadraticCurveTo(cx-14+Math.sin(t*0.7+a.ph)*18,250,cx-18,430); c.lineTo(cx+18,430); c.quadraticCurveTo(cx+14+Math.sin(t*0.7+a.ph)*18+6,250,cx+wv+8,60); c.closePath(); c.fill();
    // 커튼 세로 결
    for(let k=0;k<5;k++){ const xx=cx-wv+8+k*(wv*2/5)+Math.sin(t*0.8+k+a.ph)*8; c.strokeStyle=hexA(a.c,0.10+0.05*Math.sin(t*1.4+k)); c.lineWidth=2; c.beginPath(); c.moveTo(xx,90); c.quadraticCurveTo(xx+Math.sin(t+k)*10,250,xx-4,410); c.stroke(); }
  }
  c.restore();
  // 물빛 빛내림
  c.save(); c.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){ const a=0.12+0.06*Math.sin(t*0.5+i*1.7), x=70+i*110+Math.sin(t*0.25+i)*10;
    c.save(); c.globalAlpha=a; c.translate(x,60); c.rotate(0.1); c.drawImage(shaftSprite('#b4ebff'),-26,0,52,600); c.restore(); }
  c.restore();
  // 눈송이
  for(const p of AMB.snow){ const x=((p.x+Math.sin(t*0.6+p.ph)*p.sw+t*6)%420+420)%420-15, y=top+(((p.y-top*0.2)+t*p.sp)%600); drawGlow(c,x,y,p.r*2.4,'#cfeaff',0.4); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(x,y,p.r*0.7,0,TAU); c.fill(); }
  // 얼음 반짝임
  for(let i=0;i<7;i++){ const ph=t*1.1+i*1.7; const a=Math.max(0,Math.sin(ph)); if(a>0.05){ const x=30+((i*57)%330), y=500+((i*73)%90); drawGlow(c,x,y,10*a+2,'#ffffff',a*0.8); c.strokeStyle='rgba(255,255,255,'+(a*0.9).toFixed(2)+')'; c.lineWidth=1; c.beginPath(); c.moveTo(x-5*a,y); c.lineTo(x+5*a,y); c.moveTo(x,y-5*a); c.lineTo(x,y+5*a); c.stroke(); } }
}
function liveCastle(c,t,top){
  // 달 후광 맥동
  drawGlow(c,272,158,120+6*Math.sin(t*1.2),'#ff5a4a',0.35);
  // 용 그림자 실루엣이 달을 천천히 가로지름
  c.save(); if(t%26<13) c.globalAlpha=0.34; else c.globalAlpha=0; const dx=272+Math.sin(t*0.24)*86, dy=150+Math.cos(t*0.24)*14;
  c.fillStyle='#2a0a20'; c.beginPath(); c.moveTo(dx,dy); c.quadraticCurveTo(dx-24,dy-30,dx-52,dy-22+Math.sin(t*4)*8); c.quadraticCurveTo(dx-30,dy-12,dx-34,dy+6); c.quadraticCurveTo(dx-14,dy+8,dx,dy+12); c.quadraticCurveTo(dx+14,dy+8,dx+34,dy+6); c.quadraticCurveTo(dx+30,dy-12,dx+52,dy-22-Math.sin(t*4)*8); c.quadraticCurveTo(dx+24,dy-30,dx,dy); c.fill(); c.restore();
  // 붉은 빛내림
  c.save(); c.globalCompositeOperation='lighter';
  for(let i=0;i<4;i++){ const a=0.16+0.08*Math.sin(t*0.7+i*1.4), x=250+i*44+Math.sin(t*0.3+i)*8;
    c.save(); c.globalAlpha=a; c.translate(x,84); c.rotate(-0.16); c.drawImage(shaftSprite('#ff8a5a'),-28,0,56,580); c.restore(); }
  c.restore();
  // 횃불 (좌우 기둥)
  for(const [bx,by] of [[58,140],[332,140]]){ drawGlow(c,bx,by,34+Math.sin(t*12+bx)*5,'#ff8a4a',0.6); c.fillStyle='#ffd08a'; c.beginPath(); c.moveTo(bx,by+8); c.quadraticCurveTo(bx-8,by-4,bx+Math.sin(t*10)*2,by-18-Math.sin(t*14+bx)*4); c.quadraticCurveTo(bx+8,by-4,bx,by+8); c.fill(); }
  // 불티 상승
  for(const p of AMB.ember){ const x=((p.x+Math.sin(t*p.sp*0.2+p.ph)*p.sw)%420+420)%420-15, y=top+(((p.y-top*0.2)-t*p.sp)%620+620)%620; drawGlow(c,x,y,p.r*3.2,'#ff8a4a',0.55); c.fillStyle='rgba(255,214,150,.95)'; c.beginPath(); c.arc(x,y,p.r*0.65,0,TAU); c.fill(); }
  // 재
  for(let i=0;i<10;i++){ const x=((i*44+t*(8+i%3*4))%420)-15, y=90+((i*61+t*22)%500); c.fillStyle='rgba(60,40,60,.5)'; c.fillRect(x,y,2.4,2.4); }
}
function liveNight(c,t,top){
  for(const s of AMB.stars.slice(0,22)){ const a=0.25+0.5*Math.max(0,Math.sin(t*1.2+s.ph)); c.fillStyle='rgba(225,236,255,'+a.toFixed(2)+')'; c.beginPath(); c.arc(s.x,s.y*0.9,s.r*0.8,0,TAU); c.fill(); }
  // 별이 하나씩 떨어지는 유성
  for(let i=0;i<2;i++){ const ph=(t*0.22+i*0.5)%1; if(ph<0.35){ const k=ph/0.35, x=(60+i*180)+k*120, y=60+i*70+k*70; c.strokeStyle='rgba(255,240,200,'+((1-k)*0.8).toFixed(2)+')'; c.lineWidth=1.8; c.beginPath(); c.moveTo(x,y); c.lineTo(x-16,y-12); c.stroke(); } }
  // 안개
  for(let i=0;i<3;i++){ const x=((i*150+t*10)%480)-40; wcBlob(c,x,640+i*30,150,34,'#8a94d0',0.14+0.04*Math.sin(t+i)); }
}
function liveDawn(c,t,top){
  drawGlow(c,110,470,200,'#fff0b0',0.3+0.06*Math.sin(t*1.4));
  drawGlow(c,222,232,90+8*Math.sin(t*2.2),'#fff3b0',0.6);
  // 회전하는 등대 빛살
  c.save(); c.globalCompositeOperation='lighter'; c.translate(222,232);
  for(let i=0;i<3;i++){ const a=t*0.35+i*TAU/3; const gr=c.createLinearGradient(0,0,Math.cos(a)*520,Math.sin(a)*520); gr.addColorStop(0,'rgba(255,246,190,.34)'); gr.addColorStop(1,'rgba(255,246,190,0)'); c.fillStyle=gr; c.beginPath(); c.moveTo(0,0); c.lineTo(Math.cos(a-0.07)*560,Math.sin(a-0.07)*560); c.lineTo(Math.cos(a+0.07)*560,Math.sin(a+0.07)*560); c.closePath(); c.fill(); }
  c.restore();
  // 꽃잎
  for(const p of AMB.petal){ const x=((p.x+Math.sin(t*0.7+p.ph)*p.sw+t*14)%420+420)%420-15, y=top+(((p.y-top*0.1)+t*p.sp)%640); c.save(); c.translate(x,y); c.rotate(t*1.4+p.ph); c.fillStyle=p.c; c.globalAlpha=0.9; c.beginPath(); c.moveTo(-p.r,0); c.quadraticCurveTo(0,-p.r*0.9,p.r,0); c.quadraticCurveTo(0,p.r*0.9,-p.r,0); c.fill(); c.restore(); }
}

function drawBG(c,t,kind,opt){
  opt=opt||{};
  const k=String(kind), px=opt.par===false?0:PAR.x, py=opt.par===false?0:PAR.y;
  // far (원경 패럴랙스)
  c.save(); c.translate(W/2,H/2); c.scale(1.05,1.05); c.translate(-W/2-px*7,-H/2-py*5); c.drawImage(getFar(kind),0,0,W,H); c.restore();
  const top=HUD_H;
  if(kind===0) liveForest(c,t,top); else if(kind===1) liveLake(c,t,top); else if(kind===2) liveCastle(c,t,top); else if(k==='dawn') liveDawn(c,t,top); else liveNight(c,t,top);
  // mid (중경 패럴랙스)
  const mid=getMid(kind);
  if(mid){ c.save(); c.translate(W/2,H/2); c.scale(1.09,1.09); c.translate(-W/2-px*16,-H/2-py*10); c.drawImage(mid,0,0,W,H); c.restore(); }
  // ground (길 · 탑 받침) — 캐릭터와 정렬되도록 패럴랙스 없음
  if(opt.ground!==false){ const gr=getGround(kind); if(gr) c.drawImage(gr,0,0,W,H); }
  if(opt.vig!==false) drawVignette(c,opt.vigA==null?0.85:opt.vigA);
}
/* ----- 동화책 프레임 (스토리 화면 장식) ----- */
function storyFrame(c,accent){
  c.save();
  c.strokeStyle=hexA(accent,0.55); c.lineWidth=2;
  c.beginPath(); c.roundRect(8,8,W-16,H-16,16); c.stroke();
  c.strokeStyle=hexA(accent,0.25); c.lineWidth=1;
  c.beginPath(); c.roundRect(13,13,W-26,H-26,12); c.stroke();
  // 모서리 장식
  const corner=(x,y,sx,sy)=>{ c.save(); c.translate(x,y); c.scale(sx,sy); c.strokeStyle=hexA(accent,0.85); c.lineWidth=2.2; c.lineCap='round';
    c.beginPath(); c.moveTo(0,26); c.quadraticCurveTo(0,0,26,0); c.stroke();
    c.beginPath(); c.moveTo(7,20); c.quadraticCurveTo(8,8,20,7); c.stroke();
    c.fillStyle=accent; c.beginPath(); c.arc(17,17,2.6,0,TAU); c.fill(); c.restore(); };
  corner(14,14,1,1); corner(W-14,14,-1,1); corner(14,H-14,1,-1); corner(W-14,H-14,-1,-1);
  c.restore();
}

/* ---------- 스프라이트 : 루나 · 카이 · 적 3종 · 카드 탑 · 등대 탑문 · 투사체 · 필살 컷인 ---------- */
function shadow(c,x,y,rx,ry,a){ c.save(); c.fillStyle='rgba(26,18,44,'+(a==null?0.3:a)+')'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill(); c.restore(); }

function drawLuna(c,p,t){
  const x=p.x,y=p.y,bob=Math.sin(t*8)*1.5, stride=p.moving?Math.sin(t*12)*3:0;
  c.save(); c.translate(x,y); c.scale(1.08,1.08); if(p.hitFlash) c.globalAlpha=0.8;
  shadow(c,0,16,12,4.4,0.28);
  // 빛의 망토 (뒤)
  c.beginPath(); c.moveTo(-11,-4+bob); c.lineTo(11,-4+bob); c.lineTo(16+stride*0.4,15); c.quadraticCurveTo(0,19,-16+stride*0.4,15); c.closePath();
  fillOl(c,lgrad(c,0,-4,0,18,[[0,'#fff7e0'],[0.6,'#ffe6a8'],[1,'#e9b955']]),2.4);
  // 다리/부츠
  c.fillStyle='#6b5a8a'; rr(c,-7,10,5,7,2); c.fill(); ol(c,1.8); c.stroke(); rr(c,2,10,5,7,2); c.fill(); ol(c,1.8); c.stroke();
  // 몸통 갑옷 (백금 + 금)
  c.beginPath(); c.moveTo(-9,-4+bob); c.lineTo(9,-4+bob); c.lineTo(11,10+bob*0.4); c.lineTo(-11,10+bob*0.4); c.closePath();
  fillOl(c,lgrad(c,0,-4,0,10,[[0,'#fffaf0'],[1,'#e6d7f2']]),2.4);
  c.fillStyle='#f4c15a'; c.fillRect(-9,2+bob*0.5,18,3); ol(c,1.4); c.strokeRect(-9,2+bob*0.5,18,3);
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,5+bob*0.5,2.6,0,TAU); c.fill(); ol(c,1.2); c.stroke();
  // 어깨 견갑
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*10,-2+bob,4.6,3.4,s*0.35,0,TAU); fillOl(c,'#f4c15a',1.8); }
  // 머리
  c.beginPath(); c.arc(0,-13+bob,8.6,0,TAU); fillOl(c,'#fde3cc',2.4);
  // 머리카락 (은보라)
  c.fillStyle='#cfc8ee'; c.beginPath(); c.arc(0,-16+bob,9.4,Math.PI*0.98,Math.PI*2.02); c.quadraticCurveTo(10,-6+bob,6,-9+bob); c.quadraticCurveTo(4,-15+bob,0,-14+bob); c.quadraticCurveTo(-4,-15+bob,-6,-9+bob); c.quadraticCurveTo(-10,-6+bob,-9.4,-15+bob); c.closePath(); c.fill(); ol(c,2); c.stroke();
  // 양갈래 머리
  for(const s of [-1,1]){ c.fillStyle='#cfc8ee'; c.beginPath(); c.moveTo(s*8,-13+bob); c.quadraticCurveTo(s*16,-4+bob,s*12,7+bob); c.quadraticCurveTo(s*9,0+bob,s*6,-8+bob); c.closePath(); c.fill(); ol(c,1.8); c.stroke(); c.fillStyle='#f4c15a'; c.beginPath(); c.arc(s*10.5,-4+bob,1.8,0,TAU); c.fill(); }
  // 눈
  c.fillStyle='#2c2140'; c.beginPath(); c.arc(-3.2,-13+bob,1.3,0,TAU); c.arc(3.2,-13+bob,1.3,0,TAU); c.fill();
  // 금 머리띠 + 별
  c.strokeStyle='#f4c15a'; c.lineWidth=1.8; c.beginPath(); c.moveTo(-8,-17+bob); c.quadraticCurveTo(0,-15+bob,8,-17+bob); c.stroke();
  c.fillStyle='#fff3b0'; c.beginPath(); c.arc(0,-17+bob,1.7,0,TAU); c.fill();
  // 빛의 창 (오른손)
  c.save(); c.translate(10,-2+bob); c.rotate(-0.32+Math.sin(t*3)*0.05);
  c.strokeStyle='#b98a4a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(0,-16); c.lineTo(0,16); c.stroke();
  c.fillStyle='rgba(255,240,170,.95)'; c.beginPath(); c.moveTo(0,-27); c.lineTo(4,-14); c.lineTo(0,-10); c.lineTo(-4,-14); c.closePath(); c.fill(); ol(c,1.6); c.stroke();
  drawGlow(c,0,-22,13,'#ffe9a0',0.55); c.restore();
  // 빛의 방패 (왼손)
  c.save(); c.translate(-12,2+bob*0.6);
  c.beginPath(); c.moveTo(0,-9); c.lineTo(8,-5); c.lineTo(8,2); c.quadraticCurveTo(4,8,0,10); c.quadraticCurveTo(-4,8,-8,2); c.lineTo(-8,-5); c.closePath(); fillOl(c,lgrad(c,-8,-8,8,9,[[0,'#fffbe8'],[1,'#e9c060']]),2);
  c.fillStyle='#fff2b0'; c.beginPath(); c.arc(0,0,2.8,0,TAU); c.fill(); ol(c,1.2); c.stroke();
  drawGlow(c,0,0,14,'#ffe9a0',0.35);
  c.restore();
  // 피격 점멸
  if(p.inv>0 && Math.floor(t*18)%2===0){ c.globalAlpha=0.55; }
  c.restore();
}
function drawKai(c,p,t){
  const x=p.x,y=p.y,bob=Math.sin(t*8+1)*1.5, stride=p.moving?Math.sin(t*12+1)*3:0;
  c.save(); c.translate(x,y); c.scale(1.08,1.08);
  shadow(c,0,16,12,4.4,0.28);
  // 화염 결계 망토 (짙은 붉은색 + 화염 끝)
  c.beginPath(); c.moveTo(-11,-3+bob); c.lineTo(11,-3+bob); c.lineTo(18+stride*0.4,13); c.quadraticCurveTo(6,19,-2,15); c.quadraticCurveTo(-10,20,-17+stride*0.4,13); c.closePath();
  fillOl(c,lgrad(c,0,-4,0,18,[[0,'#ff8a4a'],[0.5,'#c8322a'],[1,'#7a1c22']]),2.4);
  c.fillStyle='rgba(255,200,120,.55)'; c.beginPath(); c.moveTo(-13,12); c.quadraticCurveTo(-8,4,-3,12); c.quadraticCurveTo(2,3,8,12); c.quadraticCurveTo(12,6,15,12); c.closePath(); c.fill();
  // 다리
  c.fillStyle='#3a2a3a'; rr(c,-7,10,5,7,2); c.fill(); ol(c,1.8); c.stroke(); rr(c,2,10,5,7,2); c.fill(); ol(c,1.8); c.stroke();
  // 몸통 (어두운 가죽 + 불씨 갑옷)
  c.beginPath(); c.moveTo(-9,-4+bob); c.lineTo(9,-4+bob); c.lineTo(11,10+bob*0.4); c.lineTo(-11,10+bob*0.4); c.closePath();
  fillOl(c,lgrad(c,0,-4,0,10,[[0,'#5a2a36'],[1,'#2e1a2a']]),2.4);
  c.fillStyle='#ff8a3a'; c.beginPath(); c.moveTo(0,0+bob*0.5); c.lineTo(4,4+bob*0.5); c.lineTo(0,8+bob*0.5); c.lineTo(-4,4+bob*0.5); c.closePath(); c.fill(); ol(c,1.2); c.stroke();
  // 어깨 (불꽃 숄)
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*10,-2+bob,4.8,3.6,s*0.35,0,TAU); fillOl(c,s<0?'#7a2a2a':'#a83a2a',1.8); drawGlow(c,s*10,-2+bob,7,'#ff9a4a',0.4); }
  // 머리
  c.beginPath(); c.arc(0,-13+bob,8.6,0,TAU); fillOl(c,'#fbd9b8',2.4);
  // 삐죽 머리카락 (진홍 → 주황 끝)
  c.fillStyle='#d8402e'; c.beginPath(); c.moveTo(-9,-12+bob); c.quadraticCurveTo(-10,-24+bob,-3,-22+bob); c.lineTo(-1,-28+bob); c.lineTo(2,-22+bob); c.lineTo(6,-27+bob); c.lineTo(6,-20+bob); c.quadraticCurveTo(10,-20+bob,9,-11+bob); c.quadraticCurveTo(5,-17+bob,0,-15+bob); c.quadraticCurveTo(-5,-17+bob,-9,-12+bob); c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.fillStyle='#ff9a4a'; c.beginPath(); c.moveTo(-1,-28+bob); c.lineTo(1,-22+bob); c.lineTo(-3,-23+bob); c.closePath(); c.fill(); c.beginPath(); c.moveTo(6,-27+bob); c.lineTo(5,-21+bob); c.lineTo(2,-23+bob); c.closePath(); c.fill();
  // 눈 (호박색)
  c.fillStyle='#3a1a1a'; c.beginPath(); c.arc(-3.2,-13+bob,1.3,0,TAU); c.arc(3.2,-13+bob,1.3,0,TAU); c.fill();
  c.fillStyle='#ffb04a'; c.beginPath(); c.arc(-3.2,-13+bob,0.6,0,TAU); c.arc(3.2,-13+bob,0.6,0,TAU); c.fill();
  // 머리띠 (결계의 붉은 띠)
  c.strokeStyle='#ffd76a'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-8.4,-17+bob); c.quadraticCurveTo(0,-15.4+bob,8.4,-17+bob); c.stroke();
  // 화염 도끼 (오른손)
  c.save(); c.translate(11,-2+bob); c.rotate(0.3+Math.sin(t*3+1)*0.06);
  c.strokeStyle='#8a5a3a'; c.lineWidth=2.4; c.beginPath(); c.moveTo(0,15); c.lineTo(0,-20); c.stroke();
  c.beginPath(); c.moveTo(0,-22); c.quadraticCurveTo(12,-22,13,-10); c.quadraticCurveTo(6,-12,0,-8); c.closePath(); fillOl(c,lgrad(c,0,-22,10,-8,[[0,'#ffe0a0'],[1,'#ff7a3a']]),2);
  drawGlow(c,7,-16,16+Math.sin(t*9)*3,'#ff8a3a',0.6);
  c.fillStyle='rgba(255,220,150,.9)'; c.beginPath(); c.moveTo(5,-24-Math.sin(t*10)*2); c.quadraticCurveTo(9,-16,5,-12); c.quadraticCurveTo(2,-18,5,-24); c.fill();
  c.restore();
  // 결계 부적 (왼손)
  c.save(); c.translate(-12,2+bob*0.6); c.fillStyle='#ffbe5a'; c.beginPath(); c.moveTo(0,-8); c.lineTo(6,0); c.lineTo(0,9); c.lineTo(-6,0); c.closePath(); fillOl(c,'#ffd76a',1.8); c.fillStyle='#c8322a'; c.beginPath(); c.arc(0,0,1.8,0,TAU); c.fill(); drawGlow(c,0,0,11,'#ff9a4a',0.3); c.restore();
  if(p.inv>0 && Math.floor(t*18)%2===0){ c.globalAlpha=0.55; }
  c.restore();
}

/* ----- 적 미니언 3종 (챕터별 색 변형) ----- */
const ENEMY_PAL=[
 {imp:{body:'#9bd77a',dark:'#5e9a4e',cap:'#e06a52',eye:'#2c2030'},wolf:{body:'#b9c0c9',dark:'#7f8a98',eye:'#ffd76a'},armor:{body:'#c9c3b8',dark:'#8a7f78',trim:'#e6c060',eye:'#3a2a20'}},
 {imp:{body:'#a8dcf5',dark:'#5e9cc8',cap:'#e8f6ff',eye:'#1c2c50'},wolf:{body:'#dfeefa',dark:'#8fb4d8',eye:'#3e8fff'},armor:{body:'#bbdcf0',dark:'#6f9cc4',trim:'#dff4ff',eye:'#1c3050'}},
 {imp:{body:'#e88a6a',dark:'#a84a4a',cap:'#ffd76a',eye:'#2a1020'},wolf:{body:'#6a5a78',dark:'#3a2a48',eye:'#ff6a5a'},armor:{body:'#6a3a52',dark:'#3a1a30',trim:'#ffb35c',eye:'#ffcf6a'}}
];
function drawImp(c,x,y,t,ch,flash){
  const P=ENEMY_PAL[ch].imp, s=Math.sin(t*6);
  c.save(); c.translate(x,y); if(flash>0) c.globalAlpha=0.72;
  shadow(c,0,9,9,3.4,0.26);
  // 몸통
  c.fillStyle=P.body; c.beginPath(); c.ellipse(0,s*0.7,9,8.4,0,0,TAU); fillOl(c,P.body,2.2);
  // 뿔/귀
  c.fillStyle=P.dark; c.beginPath(); c.moveTo(-7,-4); c.lineTo(-13,-10); c.lineTo(-5,-7); c.closePath(); c.fill(); ol(c,1.8); c.stroke();
  c.beginPath(); c.moveTo(7,-4); c.lineTo(13,-10); c.lineTo(5,-7); c.closePath(); c.fill(); ol(c,1.8); c.stroke();
  // 모자/잎 (챕터 모티프)
  if(ch===0){ c.fillStyle='#7cc486'; c.beginPath(); c.moveTo(0,-13); c.quadraticCurveTo(8,-10,6,-2); c.quadraticCurveTo(0,-5,-6,-2); c.quadraticCurveTo(-8,-10,0,-13); c.fill(); ol(c,1.6); c.stroke(); c.strokeStyle='#4e8f5a'; c.lineWidth=1.2; c.beginPath(); c.moveTo(0,-11); c.lineTo(0,-4); c.stroke(); }
  else if(ch===1){ c.fillStyle='#e8f6ff'; c.beginPath(); c.moveTo(0,-15); c.lineTo(4,-6); c.lineTo(0,-2); c.lineTo(-4,-6); c.closePath(); c.fill(); ol(c,1.6); c.stroke(); }
  else { c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(0,-15); c.quadraticCurveTo(5,-8,2,-3); c.quadraticCurveTo(0,-8,-2,-3); c.quadraticCurveTo(-5,-8,0,-15); c.fill(); ol(c,1.6); c.stroke(); drawGlow(c,0,-11,9,'#ff9a4a',0.5); }
  // 눈·입
  c.fillStyle=P.eye; c.beginPath(); c.arc(-3.4,-1,1.5,0,TAU); c.arc(3.4,-1,1.5,0,TAU); c.fill();
  c.strokeStyle='#2a2038'; c.lineWidth=1.3; c.beginPath(); c.moveTo(-3,3.2); c.lineTo(-1.4,4.6); c.lineTo(0,3.2); c.lineTo(1.4,4.6); c.lineTo(3,3.2); c.stroke();
  c.restore();
}
function drawWolf(c,x,y,t,ch,flash){
  const P=ENEMY_PAL[ch].wolf, s=Math.sin(t*7);
  c.save(); c.translate(x,y); if(flash>0) c.globalAlpha=0.72;
  shadow(c,0,10,13,3.6,0.26);
  // 꼬리
  c.strokeStyle=P.dark; c.lineWidth=3.4; c.lineCap='round'; c.beginPath(); c.moveTo(-10,0); c.quadraticCurveTo(-20,-6+s*2,-18,-12); c.stroke();
  // 몸
  c.beginPath(); c.ellipse(0,s*0.5,13,8.2,0,0,TAU); fillOl(c,P.body,2.2);
  // 등 털
  c.fillStyle=P.dark; for(let k=-2;k<=2;k++){ c.beginPath(); c.moveTo(k*4-2,-6); c.lineTo(k*4,-12-Math.abs(k)*-1); c.lineTo(k*4+2,-6); c.closePath(); c.fill(); }
  // 머리
  c.beginPath(); c.ellipse(11,0,6.6,5.8,0,0,TAU); fillOl(c,P.body,2.2);
  c.beginPath(); c.moveTo(14,1.6); c.lineTo(21,3.2); c.lineTo(14,5); c.closePath(); fillOl(c,P.dark,1.8);
  // 귀
  c.beginPath(); c.moveTo(8,-4); c.lineTo(9,-12); c.lineTo(13,-5); c.closePath(); fillOl(c,P.dark,1.8);
  // 눈
  drawGlow(c,12,-1,6,P.eye,0.5); c.fillStyle=P.eye; c.beginPath(); c.arc(12,-1.4,1.5,0,TAU); c.fill();
  c.fillStyle='#2a2038'; c.beginPath(); c.arc(12,-1.4,0.7,0,TAU); c.fill();
  // 다리
  c.strokeStyle=P.dark; c.lineWidth=3; c.lineCap='round'; for(const lx of [-8,-2,5]){ c.beginPath(); c.moveTo(lx,6); c.lineTo(lx+(lx<0?-1:1)+Math.sin(t*10+lx)*1.6,11.5); c.stroke(); }
  c.restore();
}
function drawArmor(c,x,y,t,ch,flash){
  const P=ENEMY_PAL[ch].armor, s=Math.sin(t*5);
  c.save(); c.translate(x,y); if(flash>0) c.globalAlpha=0.72;
  shadow(c,0,12,12,4,0.28);
  // 망토
  c.fillStyle=P.dark; c.beginPath(); c.moveTo(-10,-10); c.lineTo(10,-10); c.lineTo(13,11); c.lineTo(-13,11); c.closePath(); c.fill(); ol(c,2); c.stroke();
  // 몸 갑옷
  rr(c,-10,-11+s*0.5,20,22,6); fillOl(c,lgrad(c,0,-11,0,11,[[0,P.body],[1,P.dark]]),2.4);
  // 투구
  c.beginPath(); c.arc(0,-13+s*0.5,7.6,Math.PI,0); c.lineTo(7.6,-9+s*0.5); c.lineTo(-7.6,-9+s*0.5); c.closePath(); fillOl(c,P.dark,2);
  // 틈새 눈빛
  c.fillStyle=P.eye; c.fillRect(-5,-12.6+s*0.5,10,2.4); drawGlow(c,0,-11+s*0.5,8,P.trim,0.25);
  // 방패
  c.save(); c.translate(-13,2); c.beginPath(); c.moveTo(0,-9); c.lineTo(7,-5); c.lineTo(7,3); c.quadraticCurveTo(3,9,0,10); c.quadraticCurveTo(-3,9,-7,3); c.lineTo(-7,-5); c.closePath(); fillOl(c,P.dark,2); c.fillStyle=P.trim; c.beginPath(); c.arc(0,0,2.4,0,TAU); c.fill(); c.restore();
  // 검
  c.strokeStyle=P.trim; c.lineWidth=2.4; c.lineCap='round'; c.beginPath(); c.moveTo(11,-2); c.lineTo(17,-13+Math.sin(t*4)*1.5); c.stroke();
  // 장식
  c.fillStyle=P.trim; c.fillRect(-5,0,10,2.4);
  c.restore();
}

/* ----- 보스 (초상화 엔진을 필드 크기로 축소해 사용) ----- */
function drawBossSprite(c,b,t){
  const ch=b.chIdx, sc=0.46, emo=(b.hp/b.max<0.5)?'angry':(b.enraged?'smug':'normal');
  c.save(); c.translate(b.x,b.y+14); c.scale(sc,sc);
  if(b.hit>0) c.globalAlpha=0.8;
  if(ch===0) pMor(c,emo,t); else if(ch===1) pNibel(c,emo,t); else pKargon(c,emo,t);
  c.restore();
  if(b.enraged){ drawGlow(c,b.x,b.y-6,42,'#ff5a4a',0.25+0.1*Math.sin(t*6)); }
}

/* ----- 별빛 화살탑 ----- */
function drawTowerSprite(c,x,y,t,lv){
  c.save(); c.translate(x,y);
  shadow(c,0,15,13,4.4,0.3);
  // 받침 돌
  rr(c,-11,-2,22,20,5); fillOl(c,lgrad(c,0,-2,0,18,[[0,'#d8c8b8'],[1,'#9a8a9e']]),2.2);
  c.strokeStyle='rgba(60,44,70,.4)'; c.lineWidth=1.2; c.beginPath(); c.moveTo(-9,6); c.lineTo(9,6); c.moveTo(-9,11); c.lineTo(9,11); c.stroke();
  // 기둥
  c.fillStyle='#8a7a92'; c.fillRect(-3,-12,6,11); ol(c,1.8); c.strokeRect(-3,-12,6,11);
  // 등불 (별빛 수정)
  drawGlow(c,0,-19,17+Math.sin(t*5)*3,'#ffe9a0',0.6);
  c.fillStyle='#fff6d0'; c.beginPath(); c.moveTo(0,-29); c.lineTo(6,-20); c.lineTo(0,-11); c.lineTo(-6,-20); c.closePath(); fillOl(c,'#fff3c8',2);
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,-20,2.6,0,TAU); c.fill();
  // 회전하는 별 고리
  c.save(); c.translate(0,-20); c.rotate(t*1.6); c.strokeStyle='rgba(255,220,130,.75)'; c.lineWidth=1.4; c.beginPath(); c.ellipse(0,0,12,4,0,0,TAU); c.stroke(); c.restore();
  // 레벨 별
  for(let k=0;k<Math.min(4,lv);k++){ c.fillStyle='#ffe08a'; c.beginPath(); c.arc(-8+k*5.2,12,1.5,0,TAU); c.fill(); }
  c.restore();
}

/* ----- 등대 탑문 (지켜야 할 탑) ----- */
function drawTowerGate(c,t,frac,shake,chIdx){
  const x=TOWER.x+(shake>0?rnd(-2.5,2.5)*shake:0), y=TOWER.y+8;
  const gcol=chIdx===0?'#ffe9a0':chIdx===1?'#bfeaff':'#ffb35c';
  c.save(); c.translate(x,y); c.scale(0.84,0.84);
  const lit=frac>0.35?1:0.45;
  // 등대 불빛 후광
  drawGlow(c,0,-64,86+4*Math.sin(t*2),gcol,0.34*lit);
  // 탑 몸체 (아래 넓고 위 좁은)
  c.beginPath(); c.moveTo(-30,26); c.lineTo(-20,-30); c.lineTo(20,-30); c.lineTo(30,26); c.closePath();
  fillOl(c,lgrad(c,-30,0,30,0,[[0,chIdx===1?'#c8dcf0':chIdx===2?'#5a2a44':'#f2e2c8'],[0.5,chIdx===1?'#eef8ff':chIdx===2?'#7a3a54':'#fff7e4'],[1,chIdx===1?'#9ab8d8':chIdx===2?'#3a1a30':'#d6c2a0']]),2.8);
  // 돌 줄눈
  c.strokeStyle='rgba(60,44,70,.3)'; c.lineWidth=1.3;
  for(let k=0;k<4;k++){ const yy=-18+k*11; const w=20+(yy+30)*0.16; c.beginPath(); c.moveTo(-w,yy); c.lineTo(w,yy); c.stroke(); }
  for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-12+k*12,-24); c.lineTo(-13+k*12,-14); c.stroke(); }
  // 문 (아치, 불빛)
  c.beginPath(); c.moveTo(-9,26); c.lineTo(-9,4); c.quadraticCurveTo(0,-6,9,4); c.lineTo(9,26); c.closePath(); fillOl(c,lgrad(c,0,0,0,26,[[0,'#ffe6a0'],[1,'#c98a4a']]),2.2);
  c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(0,-1,2.2,0,TAU); c.fill();
  // 창문들 + 기사 방패 문장
  for(const [wx,wy] of [[-11,-12],[11,-12],[0,-20]]){ c.fillStyle=lit>0.5?'rgba(255,230,150,.95)':'rgba(120,120,140,.6)'; c.beginPath(); c.roundRect(wx-2.4,wy-4,4.8,8,2); c.fill(); ol(c,1.2); c.stroke(); }
  // 상단 발코니
  rr(c,-24,-36,48,9,3); fillOl(c,chIdx===1?'#9ab8d8':chIdx===2?'#3a1a30':'#d6c2a0',2.2);
  // 램프 룸 (유리)
  c.beginPath(); c.roundRect(-14,-56,28,22,4); fillOl(c,lgrad(c,0,-56,0,-34,[[0,'rgba(255,255,255,.9)'],[1,hexA(gcol,0.85)]]),2.2);
  c.strokeStyle='rgba(60,44,70,.55)'; c.lineWidth=1.4; for(const vx of [-7,0,7]){ c.beginPath(); c.moveTo(vx,-55); c.lineTo(vx,-35); c.stroke(); }
  // 등불 수정 (밝기 = frac)
  drawGlow(c,0,-46,22*lit+6*Math.sin(t*3),'#fff3b0',0.85*lit);
  c.fillStyle='#fffbe0'; c.beginPath(); c.arc(0,-46,5*lit+2,0,TAU); c.fill();
  // 지붕 (원뿔 + 쌍둥이 방패 휘장)
  c.beginPath(); c.moveTo(-19,-56); c.lineTo(0,-82); c.lineTo(19,-56); c.closePath(); fillOl(c,chIdx===1?'#5e8ac0':chIdx===2?'#8f2a44':'#e08a5a',2.6);
  c.strokeStyle='rgba(255,255,255,.4)'; c.lineWidth=1.4; c.beginPath(); c.moveTo(-9,-64); c.lineTo(0,-80); c.lineTo(9,-64); c.stroke();
  c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,-84,3.2,0,TAU); c.fill(); ol(c,1.4); c.stroke();
  // 쌍둥이 방패 휘장
  for(const s of [-1,1]){ c.save(); c.translate(s*7,-24); c.beginPath(); c.moveTo(0,-5); c.lineTo(4.4,-2.4); c.lineTo(4.4,1.6); c.quadraticCurveTo(2,4.6,0,5.6); c.quadraticCurveTo(-2,4.6,-4.4,1.6); c.lineTo(-4.4,-2.4); c.closePath(); c.fillStyle=s<0?'#fff3c8':'#ff8a4a'; c.fill(); ol(c,1.4); c.stroke(); c.restore(); }
  // 수호 결계 (반투명 돔)
  c.save(); c.globalCompositeOperation='lighter'; const da=0.16+0.06*Math.sin(t*2.4)+ (frac<0.4?0.05*Math.sin(t*9):0);
  c.strokeStyle=hexA(gcol,da*2.4); c.lineWidth=2; c.beginPath(); c.ellipse(0,-8,40,52,0,Math.PI*1.05,Math.PI*1.95); c.stroke();
  c.fillStyle=hexA(gcol,da); c.beginPath(); c.ellipse(0,-8,38,50,0,Math.PI*1.05,Math.PI*1.95); c.fill(); c.restore();
  // 균열
  if(frac<0.55){ c.strokeStyle='rgba(60,30,50,.7)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(16,-24); c.lineTo(10,-12); c.lineTo(17,-4); c.moveTo(10,-12); c.lineTo(4,-10); c.stroke(); }
  if(frac<0.3){ c.beginPath(); c.moveTo(-18,4); c.lineTo(-12,10); c.lineTo(-18,18); c.stroke(); }
  c.restore();
}

/* ----- 투사체 : 카이의 화염 도끼 · 화살탑 별빛 볼트 ----- */
function drawShot(c,s,t){
  c.save();
  if(s.type==='axe'){
    drawGlow(c,s.x,s.y,20,'#ff8a3a',0.7);
    c.translate(s.x,s.y); c.rotate(s.rot*10);
    c.strokeStyle='#8a5a3a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(-9,0); c.lineTo(8,0); c.stroke();
    c.beginPath(); c.moveTo(4,-8); c.quadraticCurveTo(13,-6,12,4); c.quadraticCurveTo(7,1,4,0); c.closePath(); fillOl(c,lgrad(c,4,-8,12,4,[[0,'#ffe0a0'],[1,'#ff7a3a']]),1.8);
    c.fillStyle='rgba(255,220,150,.85)'; c.beginPath(); c.moveTo(-8,-2-Math.sin(t*18)*2); c.quadraticCurveTo(-14,0,-8,2); c.fill();
  } else {
    drawGlow(c,s.x,s.y,16,'#ffe9a0',0.75);
    c.fillStyle='#fff6d0'; c.beginPath(); for(let i=0;i<4;i++){ const a=i/4*TAU+t*6; c.lineTo(s.x+Math.cos(a)*7, s.y+Math.sin(a)*7); c.lineTo(s.x+Math.cos(a+TAU/8)*2.6, s.y+Math.sin(a+TAU/8)*2.6); } c.closePath(); c.fill();
  }
  c.restore();
}

/* ----- 협동 필살 컷인 : 「쌍둥이 심판 · 별빛 십자」 ----- */
function drawCutin(c,t,G){
  const DUR=1.2, k=clamp(1-G.cutin/DUR,0,1), fade=Math.sin(Math.min(1,k*1.2)*Math.PI);
  c.save();
  // 배경 암전 + 대각선 빛의 띠
  c.fillStyle='rgba(16,10,30,'+(0.72*fade+0.1).toFixed(3)+')'; c.fillRect(0,0,W,H);
  c.save(); c.globalCompositeOperation='lighter';
  const gr=c.createLinearGradient(0,240,W,560); gr.addColorStop(0,'rgba(255,230,150,.42)'); gr.addColorStop(0.5,'rgba(255,255,255,.3)'); gr.addColorStop(1,'rgba(255,120,80,.42)');
  c.fillStyle=gr; c.beginPath(); c.moveTo(-20,300-k*40); c.lineTo(W+20,240-k*40); c.lineTo(W+20,520-k*40); c.lineTo(-20,580-k*40); c.closePath(); c.fill();
  c.restore();
  // 레터박스
  const bar=54*Math.min(1,k*3.2); c.fillStyle='#120c24'; c.fillRect(0,0,W,bar); c.fillRect(0,H-bar,W,bar);
  // 좌우 초상 (루나 · 카이)
  c.save(); c.beginPath(); c.rect(-10,300-k*40,205,290); c.clip(); c.translate(84-k*70,560-k*110); c.scale(0.86,0.86); pLuna(c,'deter',t); c.restore();
  c.save(); c.beginPath(); c.rect(195,240-k*40,205,300); c.clip(); c.translate(306+k*70,520-k*110); c.scale(0.86,0.86); pKai(c,'angry',t); c.restore();
  // 경계의 빛 칼날
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=fade; c.strokeStyle='#fffbe8'; c.lineWidth=6; c.lineCap='round';
  c.beginPath(); c.moveTo(210-k*40,250); c.lineTo(170+k*40,620); c.stroke();
  c.strokeStyle='rgba(255,170,100,.8)'; c.lineWidth=14; c.globalAlpha=fade*0.5; c.stroke(); c.restore();
  // 제목
  c.textAlign='center';
  const pop=1+0.12*Math.sin(Math.min(1,k*4)*Math.PI);
  c.save(); c.translate(W/2,196-k*10); c.rotate(-0.045); c.scale(pop,pop);
  c.font='900 34px Georgia,"Batang",serif'; c.lineWidth=9; c.strokeStyle='#1a1028'; c.lineJoin='round'; c.strokeText('쌍둥이 심판',0,0);
  const tg=c.createLinearGradient(0,-30,0,6); tg.addColorStop(0,'#fffbe8'); tg.addColorStop(0.5,'#ffd76a'); tg.addColorStop(1,'#ff7a4a'); c.fillStyle=tg; c.fillText('쌍둥이 심판',0,0); c.restore();
  c.font='900 15px system-ui,sans-serif'; c.lineWidth=4; c.strokeStyle='#1a1028'; c.strokeText('— 별빛 십자 · 둘이 함께라면 두 배 —',W/2,228-k*10); c.fillStyle='#ffeec0'; c.fillText('— 별빛 십자 · 둘이 함께라면 두 배 —',W/2,228-k*10);
  c.textAlign='left';
  // 십자 섬광 (후반)
  if(k>0.45){ const kk=(k-0.45)/0.55; c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=(1-kk)*0.9;
    c.strokeStyle='#fffbe8'; c.lineWidth=26*(1-kk*0.6); c.lineCap='round'; c.beginPath(); c.moveTo(-20,110); c.lineTo(W+20,H-100); c.stroke(); c.beginPath(); c.moveTo(W+20,110); c.lineTo(-20,H-100); c.stroke();
    c.strokeStyle='rgba(255,200,120,.8)'; c.lineWidth=54*(1-kk*0.6); c.globalAlpha=(1-kk)*0.45; c.stroke(); c.restore(); }
  c.restore();
}

/* ----- 카드 아이콘 (벡터 드로잉) ----- */
function drawCardIcon(c,id,cx,cy,s,t){
  c.save(); c.translate(cx,cy); c.scale(s,s);
  if(id==='shield'){
    c.beginPath(); c.moveTo(0,-15); c.lineTo(12,-9); c.lineTo(12,2); c.quadraticCurveTo(7,12,0,16); c.quadraticCurveTo(-7,12,-12,2); c.lineTo(-12,-9); c.closePath();
    fillOl(c,lgrad(c,-12,-14,12,15,[[0,'#fffbe8'],[1,'#f0c45a']]),2.4);
    c.fillStyle='#fff3c0'; c.beginPath(); for(let i=0;i<8;i++){ const a=i/8*TAU-Math.PI/2, r=i%2?2.6:7; c.lineTo(Math.cos(a)*r,Math.sin(a)*r-0); } c.closePath(); c.fill(); ol(c,1.4); c.stroke();
  } else if(id==='tower'){
    c.fillStyle='#b8a8c0'; rr(c,-9,4,18,13,3); c.fill(); ol(c,2); c.stroke();
    c.fillStyle='#8a7a92'; c.fillRect(-3,-6,6,11); ol(c,1.8); c.strokeRect(-3,-6,6,11);
    drawGlow(c,0,-11,13,'#ffe9a0',0.6);
    c.beginPath(); c.moveTo(0,-20); c.lineTo(6,-12); c.lineTo(0,-3); c.lineTo(-6,-12); c.closePath(); fillOl(c,'#fff3c8',2); c.fillStyle='#ffd76a'; c.beginPath(); c.arc(0,-12,2.2,0,TAU); c.fill();
  } else if(id==='bomb'){
    drawGlow(c,1,-1,17,'#ff8a4a',0.6);
    c.beginPath(); c.arc(0,2,11,0,TAU); fillOl(c,lgrad(c,-8,-8,8,12,[[0,'#5a3448'],[1,'#241426']]),2.4);
    c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-4,-2,3.4,2.2,-0.5,0,TAU); c.fill();
    c.strokeStyle='#c98a4a'; c.lineWidth=2.2; c.beginPath(); c.moveTo(5,-8); c.quadraticCurveTo(11,-14,8,-18); c.stroke();
    drawGlow(c,8,-19,9,'#ffd76a',0.8); c.fillStyle='#fff3b0'; c.beginPath(); c.moveTo(8,-22); c.quadraticCurveTo(12,-17,8,-14); c.quadraticCurveTo(4,-17,8,-22); c.fill();
  } else if(id==='mend'){
    // 등대 수리 : 망치 + 불씨
    c.save(); c.rotate(-0.6);
    c.fillStyle='#b98a5a'; rr(c,-2.6,-4,5.2,20,2); c.fill(); ol(c,2); c.stroke();
    c.fillStyle='#d8d0e0'; rr(c,-10,-14,20,10,3); c.fill(); ol(c,2); c.stroke();
    c.restore();
    drawGlow(c,8,-12,9,'#7ecf8a',0.7); c.fillStyle='#c8f4c8'; c.beginPath(); c.arc(8,-12,3,0,TAU); c.fill();
  } else if(id==='freeze'){
    c.strokeStyle='#bfeaff'; c.lineWidth=2.8; c.lineCap='round';
    for(let i=0;i<3;i++){ const a=i*Math.PI/3; c.beginPath(); c.moveTo(Math.cos(a)*-15,Math.sin(a)*-15); c.lineTo(Math.cos(a)*15,Math.sin(a)*15); c.stroke(); }
    c.lineWidth=2; for(let i=0;i<6;i++){ const a=i*Math.PI/3, bx=Math.cos(a)*10, by=Math.sin(a)*10; c.beginPath(); c.moveTo(bx,by); c.lineTo(bx+Math.cos(a+0.9)*5,by+Math.sin(a+0.9)*5); c.moveTo(bx,by); c.lineTo(bx+Math.cos(a-0.9)*5,by+Math.sin(a-0.9)*5); c.stroke(); }
    c.fillStyle='#e8f8ff'; c.beginPath(); c.arc(0,0,3.4,0,TAU); c.fill(); ol(c,1.4); c.stroke();
  } else {
    // 나팔
    c.save(); c.rotate(-0.35);
    c.beginPath(); c.moveTo(-14,-2); c.lineTo(2,-3); c.quadraticCurveTo(10,-13,16,-14); c.lineTo(16,14); c.quadraticCurveTo(10,13,2,3); c.lineTo(-14,2); c.closePath(); fillOl(c,lgrad(c,-14,-8,16,10,[[0,'#ffe0a0'],[1,'#e08a3a']]),2.4);
    c.fillStyle='#ffd76a'; c.fillRect(-16,-4,4,8); ol(c,1.6); c.strokeRect(-16,-4,4,8);
    c.restore();
    drawGlow(c,14,-11,9,'#ffd76a',0.7);
  }
  c.restore();
}

/* ----- GameSprites 파사드 ----- */
const GameSprites={
  bg(c,t,z,opt){ drawBG(c,t,z,opt||{}); },
  luna(c,p,t){ drawLuna(c,p,t); },
  kai(c,p,t){ drawKai(c,p,t); },
  enemy(c,type,x,y,t,ch,flash){ if(type==='imp') drawImp(c,x,y,t,ch||0,flash); else if(type==='wolf') drawWolf(c,x,y,t,ch||0,flash); else drawArmor(c,x,y,t,ch||0,flash); },
  boss(c,b,t){ drawBossSprite(c,b,t); },
  tower(c,x,y,t,lv){ drawTowerSprite(c,x,y,t,lv); },
  towerGate(c,t,frac,shake,chIdx){ drawTowerGate(c,t,frac,shake,chIdx); },
  shot(c,s,t){ drawShot(c,s,t); },
  portrait(c,who,emo,cx,cy,s,t){ drawPortrait(c,who,emo,cx,cy,s,t); },
  cutin(c,t,G){ drawCutin(c,t,G); },
  cardIcon(c,id,cx,cy,s,t){ drawCardIcon(c,id,cx,cy,s,t); }
};
/* ---------- 초상화 (감정 표정 변화 7종 : normal · smile · angry · shock · sad · deter · smug) ---------- */
function pEye(c,x,y,rx,ry,emo,iris,skin){
  c.save();
  c.fillStyle='#fff'; c.beginPath(); c.ellipse(x,y,rx,ry,0,0,TAU); c.fill();
  if(emo==='smile'){ c.strokeStyle='#2a2038'; c.lineWidth=3.2; c.lineCap='round'; c.beginPath(); c.arc(x,y+ry*0.35,rx*0.9,Math.PI*1.14,Math.PI*1.86); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle=iris; c.beginPath(); c.arc(x,y,rx*0.34,0,TAU); c.fill(); c.fillStyle='#2a2038'; c.beginPath(); c.arc(x,y,rx*0.16,0,TAU); c.fill(); }
  else { const ir=Math.min(rx,ry)*0.74; c.fillStyle=iris; c.beginPath(); c.arc(x,y,ir,0,TAU); c.fill(); c.fillStyle='#2a2038'; c.beginPath(); c.arc(x,y,ir*0.52,0,TAU); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x-rx*0.28,y-ry*0.32,rx*0.3,0,TAU); c.fill(); }
  const lid = emo==='smug'?0.46:(emo==='angry'?0.32:(emo==='sad'?0.4:(emo==='deter'?0.26:0)));
  if(lid>0&&emo!=='smile'){ c.fillStyle=skin; c.fillRect(x-rx-1.5,y-ry-1.5,rx*2+3,ry*2*lid+1.5); }
  c.strokeStyle='#2a2038'; c.lineWidth=2.4; c.lineCap='round';
  if(emo!=='smile'){ c.beginPath(); c.ellipse(x,y,rx,ry,0,Math.PI*1.05,Math.PI*1.95); c.stroke(); }
  c.restore();
}
function pBrow(c,x,y,rx,emo,col,side){
  let t=0.05; if(emo==='angry') t=0.44; else if(emo==='sad') t=-0.36; else if(emo==='deter') t=0.2; else if(emo==='shock') t=-0.24; else if(emo==='smug') t=0.12;
  const lift=emo==='shock'?8:((emo==='smug'&&side>0)?5:0);
  const ix=x-side*rx*0.95, ox=x+side*rx*0.95;
  c.strokeStyle=col||'#2a2038'; c.lineWidth=3.8; c.lineCap='round';
  c.beginPath(); c.moveTo(ix,y+t*6-lift); c.lineTo(ox,y-t*6-lift-((emo==='smug'&&side>0)?2:0)); c.stroke();
}
function pMouth(c,emo,y,w){
  c.save(); c.translate(0,y); c.strokeStyle='#6a2a2a'; c.lineWidth=3.2; c.lineCap='round'; c.beginPath();
  if(emo==='smile'){ c.fillStyle='#9a2f2a'; c.beginPath(); c.moveTo(-w*0.85,y-3); c.quadraticCurveTo(0,y+w*1.25,w*0.85,y-3); c.closePath(); c.fill(); c.stroke(); }
  else if(emo==='angry'){ c.fillStyle='#6a1a20'; c.beginPath(); c.moveTo(-w*0.9,y-2); c.quadraticCurveTo(0,y-w*1.0,w*0.9,y-2); c.quadraticCurveTo(0,y+w*0.9,-w*0.9,y-2); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff'; c.fillRect(-w*0.58,y-w*0.42,w*1.16,w*0.26); }
  else if(emo==='shock'){ c.fillStyle='#4a1a1e'; c.beginPath(); c.ellipse(0,y+w*0.25,w*0.42,w*0.58,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.moveTo(-w*0.8,y+w*0.45); c.quadraticCurveTo(0,y-w*0.5,w*0.8,y+w*0.45); c.stroke(); }
  else if(emo==='deter'){ c.moveTo(-w*0.8,y); c.lineTo(w*0.8,y); c.stroke(); }
  else if(emo==='smug'){ c.moveTo(-w*0.8,y+w*0.2); c.quadraticCurveTo(0,y+w*0.45,w*0.85,y-w*0.55); c.stroke(); }
  else { c.moveTo(-w*0.48,y); c.quadraticCurveTo(0,y+w*0.4,w*0.48,y); c.stroke(); }
  c.restore();
}
function pTear(c,x,y){ c.fillStyle='rgba(150,215,255,.88)'; c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-4,y+11,x,y+13); c.quadraticCurveTo(x+4,y+11,x,y); c.fill(); }
function pEmoMark(c,emo,t){ if(emo==='angry'){ c.save(); c.translate(34,-58); c.strokeStyle='#e04a4a'; c.lineWidth=3.4; c.lineCap='round'; for(const a of [0.5,1.6,2.7,3.8]){ c.beginPath(); c.moveTo(Math.cos(a)*4,Math.sin(a)*4); c.lineTo(Math.cos(a)*10,Math.sin(a)*10); c.stroke(); } c.restore(); }
  if(emo==='shock'){ c.save(); c.fillStyle='rgba(170,225,255,.9)'; c.beginPath(); c.moveTo(38,-44); c.quadraticCurveTo(44,-32,38,-28); c.quadraticCurveTo(32,-32,38,-44); c.fill(); c.restore(); }
  if(emo==='smug'||emo==='smile'){ drawGlow(c,-44,-62,10,'#fff3b0',0.5+0.3*Math.sin(t*4)); c.fillStyle='#fff6c8'; c.beginPath(); for(let i=0;i<4;i++){ const a=i/4*TAU+t; c.lineTo(-44+Math.cos(a)*6,-62+Math.sin(a)*6); c.lineTo(-44+Math.cos(a+TAU/8)*2,-62+Math.sin(a+TAU/8)*2); } c.closePath(); c.fill(); }
}

/* ===== 루나 : 빛의 창과 방패 ===== */
function pLuna(c,emo,t){
  const skin='#fde6d2', hair='#d6cff0', hairD='#b3a8dc', gold='#f4c15a';
  // 뒤: 빛의 방패 + 창
  c.save(); c.translate(58,32); c.rotate(0.18);
  drawGlow(c,0,0,46,'#ffe9a0',0.4);
  c.beginPath(); c.moveTo(0,-30); c.lineTo(24,-18); c.lineTo(24,4); c.quadraticCurveTo(14,24,0,32); c.quadraticCurveTo(-14,24,-24,4); c.lineTo(-24,-18); c.closePath(); fillOl(c,lgrad(c,-24,-30,24,32,[[0,'#fffbe8'],[0.6,'#f7e0a0'],[1,'#d9a84a']]),3);
  c.fillStyle='#fff6d0'; c.beginPath(); for(let i=0;i<8;i++){ const a=i/8*TAU+Math.PI/2, r=i%2?6:15; c.lineTo(Math.cos(a)*r,Math.sin(a)*r); } c.closePath(); c.fill(); ol(c,2); c.stroke();
  c.restore();
  c.save(); c.translate(-58,4); c.rotate(0.34);
  c.strokeStyle='#b98a4a'; c.lineWidth=6; c.lineCap='round'; c.beginPath(); c.moveTo(0,92); c.lineTo(0,-52); c.stroke(); ol(c,1.4); c.stroke();
  c.beginPath(); c.moveTo(0,-96); c.lineTo(10,-56); c.lineTo(0,-44); c.lineTo(-10,-56); c.closePath(); fillOl(c,lgrad(c,0,-96,0,-44,[[0,'#fffbe8'],[1,'#ffd76a']]),2.6);
  drawGlow(c,0,-82,20,'#fff0b0',0.6+0.15*Math.sin(t*3));
  c.restore();
  // 뒤머리
  c.fillStyle=hair; c.beginPath(); c.moveTo(-52,-30); c.quadraticCurveTo(-64,-92,0,-98); c.quadraticCurveTo(64,-92,52,-30); c.quadraticCurveTo(58,14,40,40); c.lineTo(24,28); c.quadraticCurveTo(40,-2,36,-30); c.lineTo(-36,-30); c.quadraticCurveTo(-40,-2,-24,28); c.lineTo(-40,40); c.quadraticCurveTo(-58,14,-52,-30); c.closePath(); c.fill(); ol(c,3);
  // 어깨 망토(백금 + 금)
  c.beginPath(); c.moveTo(-76,108); c.quadraticCurveTo(-74,56,-34,44); c.lineTo(34,44); c.quadraticCurveTo(74,56,76,108); c.closePath(); fillOl(c,lgrad(c,0,44,0,108,[[0,'#fff8e6'],[0.6,'#f2e6f6'],[1,'#d9c8ea']]),3.2);
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*50,52,20,10,s*0.3,0,TAU); fillOl(c,gold,2.8); drawGlow(c,s*50,52,14,'#ffe9a0',0.3); }
  c.fillStyle=gold; c.beginPath(); c.moveTo(-14,46); c.lineTo(14,46); c.lineTo(0,92); c.closePath(); fillOl(c,gold,2.4);
  c.fillStyle='#fff6d0'; c.beginPath(); c.arc(0,62,6,0,TAU); c.fill(); ol(c,2); c.stroke();
  // 목
  c.fillStyle=skin; c.fillRect(-10,18,20,28); ol(c,2.4); c.strokeRect(-10,18,20,28);
  // 얼굴
  c.beginPath(); c.ellipse(0,-24,38,42,0,0,TAU); fillOl(c,skin,3.2);
  // 앞머리
  c.fillStyle=hair; c.beginPath(); c.moveTo(-42,-34); c.quadraticCurveTo(-40,-76,2,-78); c.quadraticCurveTo(42,-76,42,-32); c.quadraticCurveTo(32,-46,22,-48); c.quadraticCurveTo(16,-30,4,-42); c.quadraticCurveTo(-8,-30,-18,-46); c.quadraticCurveTo(-30,-40,-42,-34); c.closePath(); c.fill(); ol(c,3);
  // 양갈래 머리 (금 고리)
  for(const s of [-1,1]){ c.fillStyle=hair; c.beginPath(); c.moveTo(s*38,-20); c.quadraticCurveTo(s*58,10,s*44,66); c.quadraticCurveTo(s*36,40,s*30,4); c.closePath(); c.fill(); ol(c,2.8);
    c.fillStyle=gold; c.beginPath(); c.arc(s*40,4,5.4,0,TAU); c.fill(); ol(c,1.8); c.stroke(); }
  // 금 머리띠 + 별
  c.strokeStyle=gold; c.lineWidth=5; c.beginPath(); c.moveTo(-38,-40); c.quadraticCurveTo(0,-32,38,-40); c.stroke(); ol(c,1.4); c.stroke();
  drawGlow(c,0,-38,14,'#fff3b0',0.7);
  c.fillStyle='#fff6c8'; c.beginPath(); for(let i=0;i<8;i++){ const a=i/8*TAU-Math.PI/2, r=i%2?4:9; c.lineTo(Math.cos(a)*r,-38+Math.sin(a)*r); } c.closePath(); c.fill(); ol(c,1.8); c.stroke();
  // 볼터치
  c.fillStyle='rgba(240,130,130,.3)'; c.beginPath(); c.ellipse(-24,-8,9,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(24,-8,9,5,0,0,TAU); c.fill();
  // 눈썹 · 눈 · 입
  pBrow(c,-17,-44,12,emo,hairD==='#b3a8dc'?'#7a6ab0':'#6a5a9a',-1); pBrow(c,17,-44,12,emo,'#6a5a9a',1);
  pEye(c,-17,-24,10,12,emo,'#d99a2a',skin); pEye(c,17,-24,10,12,emo,'#d99a2a',skin);
  c.strokeStyle='rgba(170,110,90,.65)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-1,-12); c.lineTo(2,-8); c.stroke();
  pMouth(c,emo,0,10);
  if(emo==='sad') pTear(c,-27,-8);
  pEmoMark(c,emo,t);
  // 별가루
  for(let i=0;i<4;i++){ const sx=Math.sin(t*1.6+i*1.9)*66, sy=-46-Math.abs(Math.cos(t*1.9+i))*44; drawGlow(c,sx,sy,8+2*Math.sin(t*3+i),'#fff0b0',0.55); }
}

/* ===== 카이 : 화염 도끼와 결계 ===== */
function pKai(c,emo,t){
  const skin='#fbdab9', hair='#d8402e', hairL='#ff8a3a', dark='#2e1a2a';
  // 뒤: 화염 도끼 + 불티
  c.save(); c.translate(60,-4); c.rotate(0.24);
  drawGlow(c,10,-46,44,'#ff8a3a',0.5+0.1*Math.sin(t*9));
  c.strokeStyle='#8a5a3a'; c.lineWidth=7; c.lineCap='round'; c.beginPath(); c.moveTo(0,96); c.lineTo(0,-62); c.stroke(); ol(c,1.6); c.stroke();
  c.beginPath(); c.moveTo(0,-74); c.quadraticCurveTo(46,-76,52,-30); c.quadraticCurveTo(26,-40,0,-24); c.closePath(); fillOl(c,lgrad(c,0,-74,44,-24,[[0,'#fff0c0'],[0.5,'#ff9a4a'],[1,'#d83a2a']]),3);
  c.fillStyle='rgba(255,230,170,.9)'; c.beginPath(); c.moveTo(22,-78-Math.sin(t*10)*4); c.quadraticCurveTo(38,-52,24,-38); c.quadraticCurveTo(14,-58,22,-78); c.fill();
  c.restore();
  // 망토 (불꽃 끝)
  c.beginPath(); c.moveTo(-78,108); c.quadraticCurveTo(-72,52,-32,42); c.lineTo(32,42); c.quadraticCurveTo(72,52,78,108); c.closePath(); fillOl(c,lgrad(c,0,42,0,108,[[0,'#a8302a'],[1,'#4a1622']]),3.2);
  for(const [x,h] of [[-52,18],[ -28,24],[0,28],[28,24],[52,18]]){ c.fillStyle='rgba(255,160,80,.55)'; c.beginPath(); c.moveTo(x-9,106); c.quadraticCurveTo(x-3,106-h*0.6,x,106-h-Math.sin(t*7+x)*4); c.quadraticCurveTo(x+3,106-h*0.6,x+9,106); c.closePath(); c.fill(); }
  // 갑옷 어깨 (어두운 가죽 + 불씨)
  for(const s of [-1,1]){ c.beginPath(); c.ellipse(s*50,50,22,11,s*0.32,0,TAU); fillOl(c,lgrad(c,0,40,0,62,[[0,'#7a2a30'],[1,'#3a1626']]),2.8); c.fillStyle='#ffb35c'; c.beginPath(); c.arc(s*50,50,4.6,0,TAU); c.fill(); ol(c,1.6); c.stroke(); }
  c.fillStyle='#3a1a2a'; c.beginPath(); c.moveTo(-16,44); c.lineTo(16,44); c.lineTo(0,96); c.closePath(); fillOl(c,lgrad(c,0,44,0,96,[[0,'#5a2a3a'],[1,'#2a1222']]),2.4);
  c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(0,58); c.lineTo(6,70); c.lineTo(0,82); c.lineTo(-6,70); c.closePath(); c.fill(); ol(c,1.8); c.stroke();
  // 털 달린 깃 칼라
  for(let k=-3;k<=3;k++){ c.beginPath(); c.arc(k*10,44+(k%2?4:0),11,0,TAU); fillOl(c,k%2?'#e8d8c0':'#d0b8a0',2.4); }
  // 목
  c.fillStyle=skin; c.fillRect(-10,18,20,26); ol(c,2.4); c.strokeRect(-10,18,20,26);
  // 얼굴
  c.beginPath(); c.ellipse(0,-24,37,41,0,0,TAU); fillOl(c,skin,3.2);
  // 삐죽 머리
  c.fillStyle=hair; c.beginPath(); c.moveTo(-40,-30); c.quadraticCurveTo(-46,-70,-18,-74); c.lineTo(-12,-90); c.lineTo(-2,-76); c.lineTo(10,-92); c.lineTo(14,-74); c.lineTo(30,-84); c.lineTo(28,-66); c.quadraticCurveTo(44,-62,40,-28); c.quadraticCurveTo(30,-46,18,-46); c.quadraticCurveTo(12,-32,2,-44); c.quadraticCurveTo(-10,-32,-18,-46); c.quadraticCurveTo(-30,-42,-40,-30); c.closePath(); c.fill(); ol(c,3);
  // 끝 하이라이트
  c.fillStyle=hairL; c.beginPath(); c.moveTo(-12,-90); c.lineTo(-4,-74); c.lineTo(-14,-72); c.closePath(); c.fill(); c.beginPath(); c.moveTo(10,-92); c.lineTo(14,-76); c.lineTo(4,-74); c.closePath(); c.fill(); c.beginPath(); c.moveTo(30,-84); c.lineTo(28,-68); c.lineTo(20,-68); c.closePath(); c.fill();
  // 머리띠 (금)
  c.strokeStyle='#ffd76a'; c.lineWidth=4; c.beginPath(); c.moveTo(-38,-36); c.quadraticCurveTo(0,-30,38,-36); c.stroke(); ol(c,1.2); c.stroke();
  // 반대쪽 결계 부적 (어깨 앞)
  c.save(); c.translate(-54,74); c.rotate(-0.2); drawGlow(c,0,0,20,'#ff9a4a',0.4); c.beginPath(); c.moveTo(0,-18); c.lineTo(14,0); c.lineTo(0,20); c.lineTo(-14,0); c.closePath(); fillOl(c,lgrad(c,0,-18,0,20,[[0,'#fff0c0'],[1,'#ff9a4a']]),2.6); c.fillStyle='#c8322a'; c.beginPath(); c.arc(0,0,4,0,TAU); c.fill(); c.restore();
  // 볼터치
  c.fillStyle='rgba(235,120,90,.28)'; c.beginPath(); c.ellipse(-23,-8,9,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(23,-8,9,5,0,0,TAU); c.fill();
  pBrow(c,-17,-43,12,emo,'#7a2018',-1); pBrow(c,17,-43,12,emo,'#7a2018',1);
  pEye(c,-17,-24,10,11,emo,'#e0761a',skin); pEye(c,17,-24,10,11,emo,'#e0761a',skin);
  c.strokeStyle='rgba(160,90,70,.65)'; c.lineWidth=1.6; c.beginPath(); c.moveTo(-1,-12); c.lineTo(2,-8); c.stroke();
  pMouth(c,emo,0,10);
  if(emo==='smile'||emo==='smug'){ c.fillStyle='#fff'; c.beginPath(); c.moveTo(8,2); c.lineTo(13,2); c.lineTo(10.5,7); c.closePath(); c.fill(); ol(c,1.2); c.stroke(); }
  if(emo==='sad') pTear(c,27,-8);
  pEmoMark(c,emo,t);
  // 불티
  for(let i=0;i<5;i++){ const sx=Math.sin(t*2+i*1.4)*68, sy=20-((t*30+i*27)%90); drawGlow(c,sx,sy,7,'#ff9a4a',0.55*(1-(20-sy)/120+0.3)); c.fillStyle='rgba(255,214,150,.9)'; c.beginPath(); c.arc(sx,sy,1.5,0,TAU); c.fill(); }
}

/* ===== 숲의 수호수 · 모르 ===== */
function pMor(c,emo,t){
  const fur='#a8734a', furD='#7a4f30', furL='#c99468', moss='#6fb06c', mossL='#93d08a', snout='#e6c79e';
  // 어깨·몸 (이끼 숲 망토)
  c.beginPath(); c.moveTo(-86,108); c.quadraticCurveTo(-84,52,-40,42); c.lineTo(40,42); c.quadraticCurveTo(84,52,86,108); c.closePath(); fillOl(c,lgrad(c,0,42,0,108,[[0,furL],[1,furD]]),3.4);
  // 이끼 망토
  c.fillStyle=moss; c.beginPath(); c.moveTo(-84,96); c.quadraticCurveTo(-70,58,-36,50); c.quadraticCurveTo(-20,62,-34,84); c.quadraticCurveTo(-52,84,-60,108); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.beginPath(); c.moveTo(84,96); c.quadraticCurveTo(70,58,36,50); c.quadraticCurveTo(20,62,34,84); c.quadraticCurveTo(52,84,60,108); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  for(const [x,y] of [[-62,74],[64,78],[-44,58],[48,60]]){ c.fillStyle=pick(['#fff3b0','#ffc6d6','#fff']); c.beginPath(); c.arc(x,y,3.4,0,TAU); c.fill(); ol(c,1.2); c.stroke(); }
  // 귀
  for(const s of [-1,1]){ c.beginPath(); c.arc(s*38,-70,19,0,TAU); fillOl(c,fur,3.2); c.beginPath(); c.arc(s*38,-68,10,0,TAU); fillOl(c,'#d9a07a',2.2); }
  // 가지 뿔 + 잎
  c.strokeStyle='#7a5534'; c.lineWidth=7; c.lineCap='round';
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*24,-84); c.quadraticCurveTo(s*30,-112,s*50,-116); c.stroke(); c.lineWidth=4.4; c.beginPath(); c.moveTo(s*32,-100); c.lineTo(s*46,-92); c.stroke(); c.lineWidth=7; }
  ol(c,1.6); for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*24,-84); c.quadraticCurveTo(s*30,-112,s*50,-116); c.stroke(); }
  c.fillStyle=mossL; for(const [x,y,r] of [[-52,-116,10],[52,-118,10],[-40,-106,7],[42,-104,8],[-62,-104,6],[66,-108,7]]){ c.beginPath(); c.ellipse(x,y,r,r*0.62,0.4,0,TAU); c.fill(); ol(c,1.8); c.stroke(); }
  // 머리
  c.beginPath(); c.ellipse(0,-24,46,44,0,0,TAU); fillOl(c,lgrad(c,-30,-64,30,20,[[0,furL],[0.5,fur],[1,furD]]),3.4);
  // 정수리 이끼
  c.fillStyle=moss; c.beginPath(); c.moveTo(-34,-56); c.quadraticCurveTo(-20,-76,6,-74); c.quadraticCurveTo(30,-74,36,-54); c.quadraticCurveTo(20,-46,8,-52); c.quadraticCurveTo(-10,-44,-34,-56); c.closePath(); c.fill(); ol(c,2.4); c.stroke();
  c.fillStyle=mossL; c.beginPath(); c.ellipse(-12,-64,9,4.6,0.3,0,TAU); c.fill(); c.beginPath(); c.ellipse(18,-62,8,4,0.5,0,TAU); c.fill();
  // 이마 잎사귀
  c.fillStyle=mossL; c.beginPath(); c.moveTo(0,-72); c.quadraticCurveTo(12,-92,22,-86); c.quadraticCurveTo(12,-78,4,-70); c.closePath(); c.fill(); ol(c,2); c.stroke();
  // 주둥이
  c.beginPath(); c.ellipse(0,-2,28,22,0,0,TAU); fillOl(c,snout,3);
  // 코
  c.fillStyle='#3a2418'; c.beginPath(); c.ellipse(0,-12,12,8,0,0,TAU); c.fill(); ol(c,2); c.stroke(); c.fillStyle='rgba(255,255,255,.35)'; c.beginPath(); c.ellipse(-4,-15,4,2,0,0,TAU); c.fill();
  // 볼터치 (이끼 홍조)
  c.fillStyle='rgba(120,170,110,.35)'; c.beginPath(); c.ellipse(-33,-12,9,6,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(33,-12,9,6,0,0,TAU); c.fill();
  // 눈 (햇살 금빛)
  for(const s of [-1,1]){ drawGlow(c,s*20,-34,17,'#ffe08a',0.5); pEye(c,s*20,-34,10,11,emo,'#e8a82a',fur); }
  // 눈썹 (이끼 덩굴)
  c.strokeStyle='#4a6a40'; c.lineWidth=5; c.lineCap='round';
  const bt=emo==='angry'?1:(emo==='sad'?-0.7:(emo==='deter'?0.4:0));
  c.beginPath(); c.moveTo(-32,-50+bt*4); c.lineTo(-10,-46-bt*6); c.moveTo(32,-50+bt*4); c.lineTo(10,-46-bt*6); c.stroke();
  // 입 (주둥이 아래)
  c.save(); c.translate(0,6); c.strokeStyle='#4a2a1a'; c.lineWidth=3.4; c.lineCap='round'; c.beginPath();
  if(emo==='angry'||emo==='smug'){ c.fillStyle='#3a1414'; c.beginPath(); c.moveTo(-16,0); c.quadraticCurveTo(0,20,16,0); c.closePath(); c.fill(); c.stroke(); c.fillStyle='#fff8e8'; c.beginPath(); c.moveTo(-10,1); c.lineTo(-6,8); c.lineTo(-2,1); c.closePath(); c.fill(); c.beginPath(); c.moveTo(10,1); c.lineTo(6,8); c.lineTo(2,1); c.closePath(); c.fill(); }
  else if(emo==='smile'){ c.arc(0,-3,14,0.25,Math.PI-0.25); c.stroke(); }
  else if(emo==='shock'){ c.fillStyle='#3a1414'; c.beginPath(); c.ellipse(0,6,8,7,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.moveTo(-12,4); c.quadraticCurveTo(0,-4,12,4); c.stroke(); }
  else { c.moveTo(-10,2); c.quadraticCurveTo(0,6,10,2); c.stroke(); }
  c.restore();
  if(emo==='sad') pTear(c,-34,-16);
  // 반딧불
  for(let i=0;i<5;i++){ const bx=Math.sin(t*0.9+i*1.6)*72, by=-30+Math.cos(t*1.1+i*2)*46; drawGlow(c,bx,by,8+2*Math.sin(t*2+i),'#d8ff9a',0.55); }
  pEmoMark(c,emo,t);
}

/* ===== 얼음 호수의 여왕 · 니벨 ===== */
function pNibel(c,emo,t){
  const skin='#ecf5ff', hair='#c4e6ff', hairD='#8fc0ea', ice='#e0f6ff', gown='#2f5e9e', gownD='#173462';
  // 뒤: 얼음 왕관 후광
  c.save(); c.translate(0,-30);
  for(let i=0;i<7;i++){ const a=-Math.PI*0.86+i*(Math.PI*0.72/6); c.save(); c.translate(Math.cos(a)*66,Math.sin(a)*66); c.rotate(a+Math.PI/2);
    drawGlow(c,0,0,20,'#bfefff',0.45); c.fillStyle=hexA(ice,0.88); c.beginPath(); c.moveTo(0,-20-(i%2)*8); c.lineTo(7,4); c.lineTo(0,12); c.lineTo(-7,4); c.closePath(); c.fill(); ol(c,2.2); c.stroke(); c.restore(); }
  c.restore();
  // 긴 얼음 머리카락 (뒤)
  c.fillStyle=hairD; c.beginPath(); c.moveTo(-54,-32); c.quadraticCurveTo(-72,-100,0,-104); c.quadraticCurveTo(72,-100,54,-32); c.quadraticCurveTo(72,30,58,86); c.lineTo(40,70); c.quadraticCurveTo(50,16,40,-28); c.lineTo(-40,-28); c.quadraticCurveTo(-50,16,-40,70); c.lineTo(-58,86); c.quadraticCurveTo(-72,30,-54,-32); c.closePath(); c.fill(); ol(c,3.2);
  // 드레스 어깨 (얼음 장막)
  c.beginPath(); c.moveTo(-78,108); c.quadraticCurveTo(-72,54,-34,44); c.lineTo(34,44); c.quadraticCurveTo(72,54,78,108); c.closePath(); fillOl(c,lgrad(c,0,44,0,108,[[0,'#5e90cf'],[1,gownD]]),3.2);
  // 어깨 얼음 결정
  for(const s of [-1,1]){ c.save(); c.translate(s*46,48); c.rotate(s*0.4); c.fillStyle=hexA(ice,0.92); c.beginPath(); c.moveTo(0,-22); c.lineTo(11,0); c.lineTo(0,14); c.lineTo(-11,0); c.closePath(); c.fill(); ol(c,2.4); c.stroke(); c.restore(); }
  // 눈결정 깃 스카프
  for(let k=-2;k<=2;k++){ c.save(); c.translate(k*15,46+(k%2?4:0)); c.rotate(k*0.16);
    c.fillStyle=hexA('#dff4ff',0.94); c.beginPath(); c.moveTo(0,-16-(2-Math.abs(k))*5); c.lineTo(10,2); c.lineTo(0,8); c.lineTo(-10,2); c.closePath(); c.fill(); ol(c,2.4); c.stroke(); c.restore(); }
  // 눈결정 목걸이
  c.save(); c.translate(0,64); c.strokeStyle='#dff4ff'; c.lineWidth=2.6; for(let i=0;i<3;i++){ const a=i*Math.PI/3; c.beginPath(); c.moveTo(Math.cos(a)*-10,Math.sin(a)*-10); c.lineTo(Math.cos(a)*10,Math.sin(a)*10); c.stroke(); } drawGlow(c,0,0,12,'#bfefff',0.6); c.restore();
  // 목
  c.fillStyle=skin; c.fillRect(-10,20,20,26); ol(c,2.4); c.strokeRect(-10,20,20,26);
  // 얼굴
  c.beginPath(); c.ellipse(0,-24,36,41,0,0,TAU); fillOl(c,skin,3.2);
  // 앞머리 (일자 + 옆 가닥)
  c.fillStyle=hair; c.beginPath(); c.moveTo(-40,-34); c.quadraticCurveTo(-40,-80,0,-80); c.quadraticCurveTo(40,-80,40,-34); c.lineTo(30,-30); c.quadraticCurveTo(24,-50,10,-52); c.lineTo(6,-32); c.lineTo(-6,-32); c.lineTo(-10,-52); c.quadraticCurveTo(-24,-50,-30,-30); c.closePath(); c.fill(); ol(c,3);
  // 얼음 왕관 (5개 고드름)
  for(let k=-2;k<=2;k++){ c.save(); c.translate(k*14,-76); c.rotate(k*0.16); c.fillStyle=hexA('#e6f8ff',0.96); c.beginPath(); c.moveTo(0,-28-(2-Math.abs(k))*7); c.lineTo(8,6); c.lineTo(0,12); c.lineTo(-8,6); c.closePath(); c.fill(); ol(c,2.6); c.stroke(); c.strokeStyle='rgba(255,255,255,.85)'; c.lineWidth=2; c.beginPath(); c.moveTo(-2,-4); c.lineTo(-2,-18); c.stroke(); c.restore(); }
  c.fillStyle='#8fd8ff'; c.beginPath(); c.arc(0,-74,4.4,0,TAU); c.fill(); ol(c,1.8); c.stroke(); drawGlow(c,0,-74,12,'#bfefff',0.7);
  // 볼터치 (서리)
  c.fillStyle='rgba(143,220,255,.32)'; c.beginPath(); c.ellipse(-24,-8,8,5,0,0,TAU); c.fill(); c.beginPath(); c.ellipse(24,-8,8,5,0,0,TAU); c.fill();
  // 속눈썹
  c.strokeStyle='#5a8ac8'; c.lineWidth=2; c.lineCap='round';
  pBrow(c,-16,-44,11,emo,'#5a8ac8',-1); pBrow(c,16,-44,11,emo,'#5a8ac8',1);
  pEye(c,-16,-24,10,11,emo,'#3f8fe0',skin); pEye(c,16,-24,10,11,emo,'#3f8fe0',skin);
  // 입 (서리빛 립)
  c.save(); c.translate(0,0); c.strokeStyle='#3f6aa8'; c.lineWidth=3.2; c.lineCap='round'; c.fillStyle='#2f5a9a';
  if(emo==='smile'){ c.beginPath(); c.arc(0,-4,11,0.25,Math.PI-0.25); c.stroke(); }
  else if(emo==='smug'){ c.beginPath(); c.moveTo(-10,-2); c.quadraticCurveTo(0,-1,11,-9); c.stroke(); }
  else if(emo==='angry'){ c.beginPath(); c.moveTo(-12,-4); c.quadraticCurveTo(0,-11,12,-4); c.quadraticCurveTo(0,8,-12,-4); c.closePath(); c.fill(); c.stroke(); }
  else if(emo==='shock'){ c.beginPath(); c.ellipse(0,2,6,8,0,0,TAU); c.fill(); c.stroke(); }
  else if(emo==='sad'){ c.beginPath(); c.moveTo(-10,2); c.quadraticCurveTo(0,-5,10,2); c.stroke(); }
  else if(emo==='deter'){ c.beginPath(); c.moveTo(-9,-1); c.lineTo(9,-1); c.stroke(); }
  else { c.beginPath(); c.moveTo(-6,-1); c.quadraticCurveTo(0,2,6,-1); c.stroke(); }
  c.restore();
  if(emo==='sad'){ c.fillStyle='rgba(190,235,255,.92)'; c.beginPath(); c.moveTo(-26,-6); c.quadraticCurveTo(-30,6,-26,8); c.quadraticCurveTo(-22,6,-26,-6); c.fill(); }
  // 서리 입김
  if(emo==='sad'||emo==='shock'||emo==='angry'){ c.save(); c.globalAlpha=0.35; for(let i=0;i<3;i++){ wcBlob(c, 26+i*9+t%3*3, 12-i*3, 12, 8, '#cfeaff', 0.5); } c.restore(); }
  // 눈결정 반짝임
  for(let i=0;i<5;i++){ const sx=Math.sin(t*1.3+i*2.2)*70, sy=-40+Math.cos(t*1.7+i*1.4)*48; drawGlow(c,sx,sy,7,'#dff4ff',0.6); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=1; const r=2.6+Math.sin(t*3+i); c.beginPath(); c.moveTo(sx-r,sy); c.lineTo(sx+r,sy); c.moveTo(sx,sy-r); c.lineTo(sx,sy+r); c.stroke(); }
  pEmoMark(c,emo,t);
}

/* ===== 용의 성 문지기 · 카르곤 ===== */
function pKargon(c,emo,t){
  const scale='#7a2a3e', scaleD='#3a1224', belly='#c9764a', gold='#ffd76a', horn='#e8d0b0';
  // 뒤: 박쥐 날개
  for(const s of [-1,1]){ c.save(); c.scale(s,1);
    c.beginPath(); c.moveTo(30,40); c.quadraticCurveTo(70,-40,96,-66); c.quadraticCurveTo(88,-20,100,6); c.quadraticCurveTo(80,0,74,34); c.quadraticCurveTo(58,16,42,58); c.closePath();
    fillOl(c,lgrad(c,30,40,100,-60,[[0,'#5a1c34'],[1,'#2a0c20']]),3.2);
    c.strokeStyle='rgba(255,120,90,.5)'; c.lineWidth=2; c.beginPath(); c.moveTo(40,44); c.lineTo(92,-58); c.moveTo(52,40); c.lineTo(96,2); c.moveTo(46,50); c.lineTo(74,32); c.stroke(); c.restore(); }
  // 어깨·몸 (비늘 갑주 + 마그마 균열)
  c.beginPath(); c.moveTo(-84,108); c.quadraticCurveTo(-80,48,-36,40); c.lineTo(36,40); c.quadraticCurveTo(80,48,84,108); c.closePath(); fillOl(c,lgrad(c,0,40,0,108,[[0,scale],[1,scaleD]]),3.4);
  c.strokeStyle='rgba(255,150,80,.7)'; c.lineWidth=2.4; c.beginPath(); c.moveTo(-40,70); c.lineTo(-24,84); c.lineTo(-30,102); c.moveTo(40,70); c.lineTo(24,84); c.lineTo(30,102); c.moveTo(0,64); c.lineTo(6,84); c.lineTo(-4,100); c.stroke();
  // 가슴 배 비늘
  c.fillStyle=belly; c.beginPath(); c.ellipse(0,82,22,26,0,0,TAU); c.fill(); ol(c,2.6); c.stroke();
  c.strokeStyle='rgba(90,40,20,.45)'; c.lineWidth=2; for(let k=0;k<4;k++){ c.beginPath(); c.moveTo(-18+k*2,70+k*9); c.quadraticCurveTo(0,76+k*9,18-k*2,70+k*9); c.stroke(); }
  // 뾰족 어깨 견갑
  for(const s of [-1,1]){ c.beginPath(); c.moveTo(s*34,44); c.lineTo(s*66,26); c.lineTo(s*70,56); c.lineTo(s*40,66); c.closePath(); fillOl(c,lgrad(c,s*34,40,s*70,60,[[0,'#9a3a52'],[1,'#4a1628']]),2.8); c.fillStyle=gold; c.beginPath(); c.arc(s*60,40,4.4,0,TAU); c.fill(); ol(c,1.6); c.stroke(); }
  // 목
  c.fillStyle=scale; rr(c,-16,12,32,32,8); c.fill(); ol(c,2.6); c.stroke();
  c.fillStyle=belly; c.beginPath(); c.moveTo(-9,20); c.lineTo(9,20); c.lineTo(0,42); c.closePath(); c.fill();
  // 머리 (용 두상)
  c.beginPath(); c.moveTo(-42,-16); c.quadraticCurveTo(-46,-66,-18,-78); c.quadraticCurveTo(0,-86,18,-78); c.quadraticCurveTo(46,-66,42,-16); c.quadraticCurveTo(40,24,0,34); c.quadraticCurveTo(-40,24,-42,-16); c.closePath(); fillOl(c,lgrad(c,-30,-80,30,30,[[0,'#9a3a52'],[0.55,scale],[1,scaleD]]),3.4);
  // 이마 룬 (맹세의 인장)
  drawGlow(c,0,-52,20,'#ffd76a',0.55+0.2*Math.sin(t*3));
  c.fillStyle='#ffd76a'; c.beginPath(); c.moveTo(0,-66); c.lineTo(10,-52); c.lineTo(0,-38); c.lineTo(-10,-52); c.closePath(); c.fill(); ol(c,2.2); c.stroke();
  c.strokeStyle='#7a2a1a'; c.lineWidth=2; c.beginPath(); c.moveTo(0,-62); c.lineTo(0,-42); c.moveTo(-5,-52); c.lineTo(5,-52); c.stroke();
  // 뿔 왕관 (4개)
  for(const [hx,hy,ang,len] of [[-26,-66,-0.55,46],[-12,-76,-0.22,38],[12,-76,0.22,38],[26,-66,0.55,46]]){ c.save(); c.translate(hx,hy); c.rotate(ang); c.beginPath(); c.moveTo(-7,8); c.quadraticCurveTo(-5,-len*0.6,0,-len); c.quadraticCurveTo(5,-len*0.6,7,8); c.closePath(); fillOl(c,lgrad(c,0,-len,0,8,[[0,'#fff0d8'],[0.6,horn],[1,'#a88a6a']]),2.6); c.strokeStyle='rgba(120,90,70,.5)'; c.lineWidth=1.4; for(let k=0;k<3;k++){ c.beginPath(); c.moveTo(-4,-8-k*8); c.quadraticCurveTo(0,-11-k*8,4,-8-k*8); c.stroke(); } c.restore(); }
  // 옆 뺨 가시
  for(const s of [-1,1]){ for(let k=0;k<2;k++){ c.beginPath(); c.moveTo(s*38,-16+k*18); c.lineTo(s*56,-10+k*20); c.lineTo(s*38,2+k*18); c.closePath(); fillOl(c,scaleD,2); } }
  // 주둥이 (앞으로 튀어나온 융기)
  c.beginPath(); c.ellipse(0,-4,26,18,0,0,TAU); fillOl(c,lgrad(c,0,-22,0,14,[[0,'#a84458'],[1,scaleD]]),2.8);
  // 콧구멍
  c.fillStyle='#2a0a16'; c.beginPath(); c.ellipse(-8,-10,3.4,2.2,0.3,0,TAU); c.fill(); c.beginPath(); c.ellipse(8,-10,3.4,2.2,-0.3,0,TAU); c.fill();
  // 눈 : 수직 동공의 금빛 용안
  for(const s of [-1,1]){
    drawGlow(c,s*21,-40,18,(emo==='angry'||emo==='smug')?'#ffd76a':'#ffb35c',0.55);
    c.save(); c.translate(s*21,-40); c.rotate(s*0.22);
    c.fillStyle='#2a0a16'; c.beginPath(); c.ellipse(0,0,12,8,0,0,TAU); c.fill(); ol(c,2.4); c.stroke();
    c.fillStyle=(emo==='angry')?'#ff5a4a':'#ffd76a'; c.beginPath(); c.ellipse(0,0,10,6,0,0,TAU); c.fill();
    c.fillStyle='#2a0a16'; c.beginPath(); c.ellipse(0,0,2.6,6,0,0,TAU); c.fill();
    c.fillStyle='rgba(255,255,255,.8)'; c.beginPath(); c.arc(-3,-2,1.6,0,TAU); c.fill();
    // 눈꺼풀 (감정)
    const lid=emo==='angry'?0.4:(emo==='smug'?0.5:(emo==='sad'?0.36:(emo==='deter'?0.28:0)));
    if(lid>0){ c.fillStyle=scale; c.beginPath(); c.moveTo(-14,-10); c.lineTo(14,-10); c.lineTo(14,-10+20*lid); c.quadraticCurveTo(0,-6+20*lid,-14,-10+20*lid); c.closePath(); c.fill(); ol(c,2); c.stroke(); }
    c.restore();
    // 무거운 눈썹 뿔판
    c.strokeStyle=scaleD; c.lineWidth=7; c.lineCap='round'; const bt=emo==='angry'?1:(emo==='sad'?-0.7:(emo==='deter'?0.4:0));
    c.beginPath(); c.moveTo(s*38,-54+bt*5); c.lineTo(s*8,-50-bt*7); c.stroke(); ol(c,1.6); c.stroke();
  }
  // 입 + 송곳니
  c.save(); c.translate(0,8); c.fillStyle='#2a0a16'; c.beginPath();
  if(emo==='angry'||emo==='smug'){ c.moveTo(-24,0); c.quadraticCurveTo(0,16,24,0); c.quadraticCurveTo(0,6,-24,0); c.fill(); c.strokeStyle='#2a0a16'; c.lineWidth=2.6; c.stroke();
    c.fillStyle='#fff6e0'; for(const fx of [-16,-8,8,16]){ c.beginPath(); c.moveTo(fx-3,2); c.lineTo(fx,10); c.lineTo(fx+3,2); c.closePath(); c.fill(); ol(c,1.2); c.stroke(); } }
  else if(emo==='smile'){ c.moveTo(-20,-2); c.quadraticCurveTo(0,14,20,-2); c.quadraticCurveTo(0,4,-20,-2); c.fill(); c.fillStyle='#fff6e0'; c.beginPath(); c.moveTo(-14,1); c.lineTo(-10,8); c.lineTo(-6,2); c.closePath(); c.fill(); c.beginPath(); c.moveTo(14,1); c.lineTo(10,8); c.lineTo(6,2); c.closePath(); c.fill(); }
  else if(emo==='shock'){ c.ellipse(0,2,9,8,0,0,TAU); c.fill(); }
  else if(emo==='sad'){ c.strokeStyle='#2a0a16'; c.lineWidth=3; c.beginPath(); c.moveTo(-18,4); c.quadraticCurveTo(0,-4,18,4); c.stroke(); }
  else if(emo==='deter'){ c.rect(-20,0,40,4); c.fill(); c.fillStyle='#fff6e0'; for(const fx of [-14,14]){ c.beginPath(); c.moveTo(fx-3,2); c.lineTo(fx,10); c.lineTo(fx+3,2); c.closePath(); c.fill(); ol(c,1.2); c.stroke(); } }
  else { c.strokeStyle='#2a0a16'; c.lineWidth=3; c.beginPath(); c.moveTo(-16,2); c.quadraticCurveTo(0,6,16,2); c.stroke(); }
  c.restore();
  if(emo==='sad') pTear(c,-30,-24);
  // 입에서 흩날리는 불티
  if(emo==='angry'||emo==='smug'||emo==='deter'){ for(let i=0;i<4;i++){ const ex=Math.sin(t*3+i*1.7)*20, ey=26+((t*36+i*22)%46); drawGlow(c,ex,ey,8,'#ff8a4a',0.5); c.fillStyle='rgba(255,214,150,.9)'; c.beginPath(); c.arc(ex,ey,1.8,0,TAU); c.fill(); } }
  pEmoMark(c,emo,t);
}

function drawPortrait(c,who,emo,cx,cy,s,t){
  const ch=CHARS[who]||CHARS.luna;
  c.save(); c.translate(cx,cy); c.scale(s,s);
  drawGlow(c,0,6,120,ch.color,0.4);
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.46;
  for(let i=0;i<16;i++){ const a=i/16*TAU+t*0.13; c.fillStyle=hexA(ch.color,0.09); c.beginPath(); c.moveTo(Math.cos(a)*44,6+Math.sin(a)*44); c.lineTo(Math.cos(a-0.05)*132,6+Math.sin(a-0.05)*132); c.lineTo(Math.cos(a+0.05)*132,6+Math.sin(a+0.05)*132); c.closePath(); c.fill(); }
  c.restore();
  c.save(); c.globalCompositeOperation='lighter'; c.globalAlpha=0.42; c.strokeStyle=ch.color; c.lineWidth=3; c.beginPath(); c.arc(0,8,106,0,TAU); c.stroke(); c.restore();
  if(who==='luna') pLuna(c,emo,t);
  else if(who==='kai') pKai(c,emo,t);
  else if(who==='mor') pMor(c,emo,t);
  else if(who==='nibel') pNibel(c,emo,t);
  else pKargon(c,emo,t);
  c.restore();
}

/* ---------- 런타임 : 상태 · 서사 · 태그 전투 · 웨이브 · 카드 · 메뉴 · HUD ---------- */

/* ============================================================================
 * 모듈 API
 * ========================================================================== */
PaletteFX.onChange(function () {
  // 필터가 바뀌면 필터 색으로 구워 둔 오프스크린 캐시(글로우·배경 레이어·빛내림·오로라 그라디언트)를 모두 폐기 → 다음 프레임에 새 팔레트로 재생성
  for (const k in GLOW) delete GLOW[k];
  for (const k in SHAFT) delete SHAFT[k];
  BG.far = {}; BG.mid = {}; BG.ground = {}; BG.grain = null; BG.vig = null; BG.patBaked = null;
  AMB.grad = null;
});

const GameFXApi = { draw(c) { PaletteFX.attach(c); return FX.draw(c); } };
for (const k in FX) { if (k === 'draw') continue; const v = FX[k]; GameFXApi[k] = (typeof v === 'function') ? v.bind(FX) : v; }

const PORTRAIT_LIST = ['luna', 'kai', 'mor', 'nibel', 'kargon'];
const EMOS = ['normal', 'smile', 'angry', 'shock', 'sad', 'deter', 'smug'];
const BACKGROUNDS = [
  { id: 0, name: '1장 · 숲의 입구', short: '숲의 입구' },
  { id: 1, name: '2장 · 얼어붙은 호수', short: '얼어붙은 호수' },
  { id: 2, name: '3장 · 용의 성 계단', short: '용의 성 계단' },
  { id: 'night', name: '프롤로그 · 꺼진 등대의 밤', short: '밤' },
  { id: 'dawn', name: '엔딩 · 다시 켜진 새벽', short: '새벽' }
];

const api = {
  VERSION: 'v2.0', NUM: '031', SLUG: 'tower-tag', TITLE: '타워 태그 ULTRA v2.0',
  FILTERS: FILTER_ORDER, FILTER_META: FILTER_META, PaletteFX: PaletteFX,
  setFilter(name) { return PaletteFX.set(name); },
  getFilter() { return PaletteFX.get(); },
  setSize(w, h, ss) {
    W = w | 0 || 390; H = h | 0 || 800; SS = ss || 1;
    for (const k in GLOW) delete GLOW[k];
    for (const k in SHAFT) delete SHAFT[k];
    BG.far = {}; BG.mid = {}; BG.ground = {}; BG.grain = null; BG.vig = null; BG.patBaked = null;
    AMB.grad = null;
    return api;
  },
  CHAPS: CHAPS, CHARS: CHARS, EMO_NAME: EMO_NAME, EMOS: EMOS, PORTRAIT_LIST: PORTRAIT_LIST, BACKGROUNDS: BACKGROUNDS,
  ENEMY_INFO: ENEMY, ENEMY_KEYS: ['imp', 'wolf', 'armor'], BOSS_KEYS: ['mor', 'nibel', 'kargon'],
  CARD: CARD, CARD_KEYS: ['shield', 'tower', 'bomb', 'mend', 'freeze', 'rally'],
  Portraits: {
    draw(c, who, emo, x, y, s, t) { PaletteFX.attach(c); return drawPortrait(c, who, emo || 'normal', x, y, s == null ? 1 : s, t || 0); },
    list: PORTRAIT_LIST.slice(), EMOS: EMOS.slice(), LABELS: EMO_NAME, CHARS: CHARS
  },
  drawBG(c, t, kind, opt) { PaletteFX.attach(c); return drawBG(c, t, kind, opt || {}); },
  storyFrame(c, accent) { PaletteFX.attach(c); return storyFrame(c, accent); },
  GameSprites: (function () {
    const src = GameSprites; const out = {};
    for (const k of Object.keys(src)) {
      const v = src[k];
      if (typeof v === 'function') out[k] = function (ctx) { if (ctx && ctx.canvas) PaletteFX.attach(ctx); return v.apply(src, arguments); };
      else out[k] = v;
    }
    return out;
  })(),
  GameFX: GameFXApi,
  _internal: { FX, BG, PAR, GameSprites, drawPortrait, drawBG }
};

return api;
});
