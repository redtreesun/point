/* ============================================================================
 * 076-spirit-keeper-sprites.v2.js — [076] 정령 사육사 ULTRA v2.0 코드 아트 모듈
 * 「황혼 여우 사당과 열두 등불의 노래」 (v1.0 assets/code/076-spirit-keeper-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 원본: games/076-spirit-keeper-v2.html (단독 HTML · 외부 요청 0) 의 인라인 코드 아트를 그대로 추출
 * 포함: 황혼 신사 × 수채 먹번짐 배경 5구역(moss 이끼 둥지 · pond 안개 연못 · mush 버섯 회랑 · heart 고목 심장 · moon 달빛 둥지)
 *       + 배경 레이어 캐시(buildZone/background) · 한지 질감·비네트(finish) · 도리이·석등·신목·사당·석탑·빅버섯·별자리
 *       주인공 윤슬(hero) · 황혼 여우 호롱(fox) · 정령 12종 × 3단 진화(spirit) · 보스 5인(boss)
 *       룬 결계(runeCircle) · GameFX(수채 번짐·파티클·실·링·문구)
 *       초상화 9인(윤슬·호롱·여울·묵례·물안개·홍갓·타오·무지·나레이터) × 감정 10종(calm·smile·happy·sad·cry·shock·resolve·mischief·corrupt·angry)
 *       스토리 컷신 배경 16종(drawStoryBG) · 스토리 프레임(drawStoryFrame) · 스토리 대본 STORY
 *       PaletteFX 팔레트/필터 스위처 — filter: 'none' | 'neon' | 'sepia' | 'mono' | 'ink' | 'sunset'
 * 사용: <script src="../code/076-spirit-keeper-sprites.v2.js"></script>
 *       → window.SpiritKeeperArtV2
 *       예) api.setSize(390, 600, dpr); api.setTime(t); api.setFilter('sunset');
 *           api.GameSprites.background(ctx, 0, 195, t); api.GameSprites.finish(ctx);
 *           api.GameSprites.hero(ctx, 195, 420, {r:20, face:1, moving:true, walk:t*8});
 *           api.GameSprites.spirit(ctx, 120, 360, {idx:0, stage:2, r:16});
 *           api.GameSprites.boss(ctx, 195, 330, {r:52, bossKind:0, phase:1});
 *           api.Portraits.draw(ctx, 'yunseul', 'smile', W*0.5, H*0.46, 1.0, t);
 * 데모: assets/demos/076-spirit-keeper-v2-demo.html
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.SpiritKeeperArtV2 = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';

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

const CFG={"num":"076","slug":"spirit-keeper","title":"정령 사육사 ULTRA v2.0","bpm":112,"root":60,"scale":[0,2,4,7,9,12],"wave":"sine","drum":"marimba","theme":"forest","halftone":false,
"prog":[[0,[0,4,7]],[7,[0,4,7]],[9,[0,3,7]],[5,[0,4,7]]],
"bassPat":[0,null,null,7,null,null,12,null,0,null,null,7,null,10,null,7],
"leadPat":[[12,null,16,null,19,null,16,null,14,null,12,null,null,null,null,null],[null,null,19,null,16,null,14,null,12,null,null,null,7,null,null,null],[16,null,null,19,null,21,null,19,16,null,14,null,12,null,null,null],[19,null,16,null,14,null,12,null,null,null,7,null,12,null,null,null]],
"palette":{"bg1":"#101f2a","bg2":"#1e4a44","ground":"#16332b","accent":"#ffb347","accent2":"#8ff0c0","ink":"#0d0a1e","hero":"#2b3a6b","hero2":"#e85d75","enemy":"#7a4c93","enemy2":"#e0709a"},
"actions":["공격","대시","소환"],"keymap":{"j":1,"k":2,"shift":1,"l":0},
"chapters":[
 {"name":"이끼 둥지","sub":"잊힌 이름의 이끼","boss":"묵례 · 고목 수호자","bossKind":0},
 {"name":"안개 연못","sub":"삼켜진 자장가","boss":"물안개 · 안개 대왕개구리","bossKind":1},
 {"name":"버섯 회랑","sub":"흩어진 기억의 포자","boss":"홍갓 · 버섯 여왕","bossKind":2},
 {"name":"고목 심장","sub":"얼어붙은 불씨","boss":"타오 · 심장 파수꾼","bossKind":3},
 {"name":"달빛 둥지","sub":"열두 등불의 노래","boss":"무지 · 달빛 무지개용","bossKind":4}
],
"collect":[
 {"name":"이끼정령","icon":"🌿","role":"orbit","desc":"주위를 도는 잎날로 적을 베는 궤도형","col":"#5fae5f","col2":"#b7e4a8","shape":0,
  "legend":"사당 뜰의 첫 이끼에서 태어났다. 누군가 그 이름을 불러 주면 잎이 한 겹씩 돋는다고 한다.",
  "evo":[{"name":"이끼수호정령","line":"이끼가 온몸을 덮치더니, 잎날이 두 겹으로 늘었다."},{"name":"태고이끼신","line":"정원에서 가장 오래된 이끼가 깨어나 발밑에 작은 숲을 만들었다."}]},
 {"name":"물방울령","icon":"💧","role":"shooter","desc":"원거리에서 물방울을 쏘는 사격형","col":"#4aa8d8","col2":"#cfeaff","shape":1,
  "legend":"안개 연못에 떨어진 첫 빗방울이 잊힌 노래를 기억하고 있었다.",
  "evo":[{"name":"빗방울령","line":"빗방울이 실이 되어 이어지니, 쏘아 보내는 물줄기가 가늘고 길어졌다."},{"name":"폭우령","line":"한 방울이 천 방울이 되어, 연못 전체에 노래를 적셨다."}]},
 {"name":"버섯요정","icon":"🍄","role":"healer","desc":"체력을 조금씩 회복시켜 주는 치유형","col":"#c65b8f","col2":"#ffd1e3","shape":2,
  "legend":"버섯 회랑 모퉁이에서 밤마다 작은 등불을 켜 두는 요정. 길 잃은 기억이 그 불빛을 따라 집으로 돌아갔다.",
  "evo":[{"name":"새벽버섯요정","line":"갓 끝에 새벽빛이 맺히자, 치유의 포자가 주변까지 퍼진다."},{"name":"등불버섯요정","line":"요정의 갓이 등불이 되어, 지친 사당지기의 그림자를 밝힌다."}]},
 {"name":"바람새","icon":"🐦","role":"bomber","desc":"폭발하는 바람 씨앗을 던지는 광역형","col":"#5b8fd6","col2":"#cfe6ff","shape":3,
  "legend":"바람의 가장자리를 날며, 흩어진 이름들을 깃털에 실어 날라 왔다.",
  "evo":[{"name":"폭풍바람새","line":"날갯짝이 커지고, 던지는 씨앗이 작은 돌풍을 부른다."},{"name":"황혼바람새","line":"황혼 하늘을 가르는 깃털이 불꽃처럼 빛나며 폭풍을 남긴다."}]},
 {"name":"불씨여우","icon":"🦊","role":"orbit","desc":"불꽃 궤도를 그리며 적을 태우는 궤도형","col":"#e07b39","col2":"#ffd9a8","shape":4,
  "legend":"고목 심장의 꺼져 가는 불씨에서 태어난 여우. 황혼 여우 호롱의 먼 친척이라고 스스로 말한다.",
  "evo":[{"name":"황혼불꽃여우","line":"꼬리 끝마다 황혼빛 불꽃이 피어나, 궤도가 두 겹으로 늘었다."},{"name":"등불여우","line":"여우의 불꽃이 등불과 같은 색을 띠고, 닿는 적을 녹여 버린다."}]},
 {"name":"돌거북","icon":"🐢","role":"healer","desc":"대지의 이끼로 상처를 덮는 치유형","col":"#7a8f8a","col2":"#c9dbb0","shape":5,
  "legend":"버섯 회랑의 돌을 등에 지고 백 년을 걸었다. 그 등껍질 위에 작은 나무 한 그루가 자랐다.",
  "evo":[{"name":"이끼등거북","line":"등껍질에 낀 이끼가 초록빛으로 피어나, 치유의 기운이 짙어졌다."},{"name":"신목거북","line":"등에 오른 나무가 하늘로 뻗어, 걷는 것만으로 숲이 살아난다."}]},
 {"name":"달나방","icon":"🦋","role":"orbit","desc":"별가루 날개로 주위를 쓸어내는 궤도형","col":"#9b5de5","col2":"#e0c8ff","shape":6,
  "legend":"달빛 둥지의 별가루를 날개에 묻혀 날아든다. 등불이 꺼진 밤에는 대신 불을 밝혀 준다.",
  "evo":[{"name":"은하나방","line":"날개에 작은 은하가 흐르고, 별가루 궤도가 넓어졌다."},{"name":"등불나방","line":"날갯짝이 황혼빛으로 물들어, 어둠 속에서 등불처럼 타오른다."}]},
 {"name":"꽃사슴","icon":"🦌","role":"shooter","desc":"꽃화살을 쏘아 보내는 사격형","col":"#e88bb0","col2":"#ffe0ec","shape":7,
  "legend":"겨울이 끝나지 않던 시절, 얼어붙은 숲에서 홀로 매화를 피워 낸 사슴.",
  "evo":[{"name":"홍매화사슴","line":"뿔마다 홍매화가 피어, 꽃화살이 두 갈래로 나간다."},{"name":"황혼꽃사슴","line":"뿔에 핀 꽃이 황혼빛으로 빛나며, 꽃잎이 쏟아져 적을 태운다."}]},
 {"name":"번개족제비","icon":"⚡","role":"bomber","desc":"번개 구슬을 떨어뜨리는 광역형","col":"#f2c230","col2":"#fff3b0","shape":8,
  "legend":"잊힌 사람의 이름을 부르면, 하늘에서 작은 벼락이 대답한다.",
  "evo":[{"name":"천둥족제비","line":"꼬리의 벼락이 굵어져, 떨어지는 번개가 두 배로 번쩍인다."},{"name":"황금번개족제비","line":"번개가 황금빛으로 물들어, 작은 폭풍을 남기고 사라진다."}]},
 {"name":"심해해파리","icon":"🪼","role":"bomber","desc":"전기 막을 터뜨리는 광역형","col":"#3a7bd5","col2":"#a8e6ff","shape":9,
  "legend":"안개 연못 깊은 곳, 물속에 잠긴 별들의 빛을 모아 떠오른 해파리.",
  "evo":[{"name":"등불해파리","line":"몸속에 등불 하나가 켜지고, 전기 막이 넓게 퍼진다."},{"name":"별바다해파리","line":"몸 전체가 작은 별바다로 변해, 떠 있는 것만으로 물결이 빛난다."}]},
 {"name":"고목수호자","icon":"🌳","role":"bomber","desc":"뿌리 폭발로 대지를 뒤흔드는 광역형","col":"#6aa85f","col2":"#d9e8a8","shape":10,
  "legend":"고목 묵례가 처음 사당지기와 약속을 맺을 때 곁을 지켰던 작은 묘목이 자란 정령.",
  "evo":[{"name":"이끼신목수호자","line":"줄기가 굵어지고 뿌리가 뻗어, 폭발이 대지 깊이까지 닿는다."},{"name":"태고수호자","line":"가지마다 등불이 열려, 숲 전체를 지키는 태고의 수호자가 되었다."}]},
 {"name":"무지개용","icon":"🐉","role":"shooter","desc":"무지개 빛줄기를 쏘는 사격형","col":"#4aa8d8","col2":"#ffd1e3","shape":11,
  "legend":"열두 등불의 노래를 등에 지고 밤하늘을 건너던 용. 그 노래가 다시 숲에 울리면 용도 다시 날개를 편다.",
  "evo":[{"name":"황혼무지개용","line":"등에 지고 있던 노래가 빛나는 비늘로 굳어, 빛줄기가 두 갈래로 갈라진다."},{"name":"열두등불용","line":"열두 빛깔의 등불이 비늘에서 피어나, 빛줄기가 화면을 가로지른다."}]}
]};
/* ===== 유틸 ===== */
const SAVE_KEY="point."+CFG.num+"."+CFG.slug+".v1";
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a), irand=(a,b)=>Math.floor(rand(a,b+1));
const choice=a=>a[Math.floor(Math.random()*a.length)];
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);
const angTo=(x1,y1,x2,y2)=>Math.atan2(y2-y1,x2-x1);
function angLerp(a,b,t){let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return a+d*t;}
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeBack=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
function hexRGB(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];}
function mix(c1,c2,t){const a=hexRGB(c1),b=hexRGB(c2);return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')})`;}
function rgba(c,a){const v=hexRGB(c);return `rgba(${v[0]},${v[1]},${v[2]},${a})`;}
function seeded(s){let x=s*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
const TAU=Math.PI*2;
let W = 390, H = 600, DPR = 1, animT = 0;
const G = { shake: 0, hitstop: 0, slowmo: 0, slowScale: 0.25, flash: 0, flashCol: "#fff" };
/* ===== 글로우/수채 블롯 스프라이트 캐시 ===== */
/* ===== 글로우/수채 블롯 스프라이트 캐시 (shadowBlur 대체: 가산 합성) ===== */
const GlowCache=new Map();
function glowSprite(col){let g=GlowCache.get(col);if(g)return g;
 g=newCanvasEl();g.width=g.height=64;const x=g.getContext('2d');
 const gr=x.createRadialGradient(32,32,0,32,32,32);
 gr.addColorStop(0,'rgba(255,255,255,.95)');gr.addColorStop(.22,rgba(col,.8));gr.addColorStop(.55,rgba(col,.32));gr.addColorStop(1,rgba(col,0));
 x.fillStyle=gr;x.fillRect(0,0,64,64);GlowCache.set(col,g);return g;}
function drawGlow(c,x,y,r,col,alpha){c.save();c.globalCompositeOperation='lighter';
 c.globalAlpha=alpha===undefined?1:alpha;c.drawImage(glowSprite(col),x-r,y-r,r*2,r*2);c.restore();}
const BlotCache=new Map();
function blotSprite(col,seed){const key=col+'|'+(seed||0);let g=BlotCache.get(key);if(g)return g;
 g=newCanvasEl();g.width=g.height=128;const x=g.getContext('2d');const rnd=seeded(37+(seed||0)*11);
 for(let k=0;k<4;k++){x.beginPath();const n=14,cx=64,cy=64,base=50-k*8;
  for(let i=0;i<=n;i++){const a=i/n*TAU,rr=base*(.72+rnd()*.42);const px=cx+Math.cos(a)*rr,py=cy+Math.sin(a)*rr;
   i?x.lineTo(px,py):x.moveTo(px,py);}x.closePath();
  x.fillStyle=rgba(col,.10+k*.03);x.fill();}
 BlotCache.set(key,g);return g;}
function drawBlot(c,x,y,r,col,alpha,seed){c.save();c.globalAlpha=alpha===undefined?.6:alpha;
 c.drawImage(blotSprite(col,seed||0),x-r,y-r,r*2,r*2);c.restore();}
function starPath(c,x,y,rO,rI,rot){c.beginPath();for(let i=0;i<10;i++){const r=i%2?rI:rO,a=rot+i*Math.PI/5-Math.PI/2;
 const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}
function polyPath(c,x,y,r,n,rot,wob,seed){c.beginPath();const rnd=seeded(seed||1);
 for(let i=0;i<n;i++){const a=rot+i/n*TAU,rr=r*(1+(wob?Math.sin(a*3+(seed||1))*wob:0));
  const px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}

/* ================= GameFX ================= */
/* ================= GameFX ================= */
const GameFX={
 parts:[],floats:[],rings:[],ghosts:[],threads:[],blots:[],
 burst(x,y,col,n,spd,life,size,grav,glow){for(let i=0;i<(n||12);i++){const a=rand(0,TAU),s=rand(.3,1)*(spd||160);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,t:0,life:rand(.5,1)*(life||.55),
   col,size:rand(.5,1.2)*(size||4),grav:grav===undefined?260:grav,shape:Math.random()<.3?'star':'dot',glow:!!glow});}},
 sparks(x,y,ang,col,n){for(let i=0;i<(n||10);i++){const a=ang+rand(-.7,.7),s=rand(120,340);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,life:rand(.15,.35),col,size:rand(2,4),grav:0,shape:'line'});}},
 ring(x,y,col,maxR,life,lw){this.rings.push({x,y,col,t:0,life:life||.45,maxR:maxR||70,lw:lw||3.5});},
 floater(x,y,text,col,size){this.floats.push({x:x+rand(-6,6),y,text,col:col||'#fff',size:size||15,t:0,life:.95});},
 ghost(x,y,draw,life){this.ghosts.push({x,y,draw,t:0,life:life||.28});},
 thread(x1,y1,x2,y2,col,life){this.threads.push({x1,y1,x2,y2,col,col2:'#ffffff',t:0,life:life||.28,
  bend:rand(-.22,.22),mx:(x1+x2)/2+rand(-18,18),my:(y1+y2)/2+rand(-18,18)});},
 blot(x,y,col,size,life){this.blots.push({x,y,col,size:size||60,t:0,life:life||.8,seed:irand(1,6)});},
 shake(n){G.shake=Math.max(G.shake,n);},
 hitstop(sec){G.hitstop=Math.max(G.hitstop,sec);},
 slowmo(sec,scale){G.slowmo=Math.max(G.slowmo,sec);G.slowScale=scale||0.25;},
 flash(col,a){G.flash=Math.max(G.flash,a||.5);G.flashCol=col||'#fff';},
 update(dt){for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*dt;p.vx*=.985;}
  this.parts=this.parts.filter(p=>p.t<p.life);
  for(const f of this.floats){f.t+=dt;f.y-=46*dt;}
  this.floats=this.floats.filter(f=>f.t<f.life);
  for(const r of this.rings)r.t+=dt;this.rings=this.rings.filter(r=>r.t<r.life);
  for(const g of this.ghosts)g.t+=dt;this.ghosts=this.ghosts.filter(g=>g.t<g.life);
  for(const t of this.threads)t.t+=dt;this.threads=this.threads.filter(t=>t.t<t.life);
  for(const b of this.blots)b.t+=dt;this.blots=this.blots.filter(b=>b.t<b.life);},
 draw(c){
  for(const b of this.blots){const t=b.t/b.life;
   drawBlot(c,b.x,b.y,b.size*(0.5+easeOut(t)*.9),b.col,(1-t)*.55,b.seed);}
  for(const g of this.ghosts){c.save();c.globalAlpha=.34*(1-g.t/g.life);g.draw(c,g.x,g.y);c.restore();}
  for(const t of this.threads){const k=t.t/t.life,al=1-k;
   c.save();c.globalCompositeOperation='lighter';c.lineCap='round';
   c.strokeStyle=rgba(t.col,.5*al);c.lineWidth=8*(1-k)+2;
   c.beginPath();c.moveTo(t.x1,t.y1);c.quadraticCurveTo(t.mx,t.my,t.x2,t.y2);c.stroke();
   c.strokeStyle=`rgba(255,255,255,${.85*al})`;c.lineWidth=2.6*(1-k)+.8;
   c.beginPath();c.moveTo(t.x1,t.y1);c.quadraticCurveTo(t.mx,t.my,t.x2,t.y2);c.stroke();
   c.restore();
   drawGlow(c,t.x2,t.y2,26*(1-k)+8,t.col,al*.9);}
  for(const r of this.rings){const t=r.t/r.life;c.save();c.globalAlpha=.85*(1-t);
   if(r.lw>=5){c.globalCompositeOperation='lighter';}
   c.strokeStyle=r.col;c.lineWidth=r.lw*(1-t)+1;c.beginPath();
   c.arc(r.x,r.y,r.maxR*easeOut(t),0,TAU);c.stroke();c.restore();}
  for(const p of this.parts){const t=p.t/p.life;
   if(p.glow){drawGlow(c,p.x,p.y,p.size*3.2,p.col,(1-t)*.7);}
   c.save();c.globalAlpha=1-t;c.fillStyle=p.col;c.strokeStyle=p.col;
   if(p.shape==='line'){c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);
    c.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);c.stroke();}
   else if(p.shape==='star'){starPath(c,p.x,p.y,p.size*1.7,p.size*.75,p.t*6);c.fill();}
   else{c.beginPath();c.arc(p.x,p.y,p.size*(1-t*.6),0,TAU);c.fill();}
   c.restore();}
  c.textAlign='center';for(const f of this.floats){const t=f.t/f.life;
   c.save();c.globalAlpha=t<.7?1:1-(t-.7)/.3;
   c.font='900 '+f.size+'px system-ui,sans-serif';
   c.lineWidth=3.5;c.strokeStyle='rgba(0,0,0,.65)';c.strokeText(f.text,f.x,f.y);
   c.fillStyle=f.col;c.fillText(f.text,f.x,f.y);c.restore();}}
};
/* ================= GameSprites: 황혼 신사 × 수채 먹번짐 × 미로 조형 ================= */
/* ================= GameSprites: 황혼 신사 × 수채 먹번짐 × 미로 조형 ================= */
const GameSprites={
 pal:Object.assign({},CFG.palette),
 skin:{accent:CFG.palette.accent,accent2:CFG.palette.accent2},
 cache:{},over:null,overKey:'',
 invalidate(){this.cache={};this.over=null;this.overKey='';},
 ZONES:[
  {key:'moss', sky:['#081826','#103a42','#2a6a58','#e39a55'], moon:'#ffd08a', moonX:.70, moonY:.20, ridgeA:'#0d2a2a', ridgeB:'#091c1e', mid:'#071619', ground:['#17352d','#071613'], accent:'#ffb347', accent2:'#8ff0c0', mist:'#3c8a7c', star:'#c9f2e2', torii:'#c8403a', lanternGlow:'#ffb347', petal:'#ffd08a', firefly:'#a8ffd8', fireflyN:26, constellation:'fox'},
  {key:'pond', sky:['#081228','#17335e','#3f6b9c','#f2c98a'], moon:'#ffe9b8', moonX:.28, moonY:.17, ridgeA:'#10284a', ridgeB:'#0a1a33', mid:'#081428', ground:['#12294a','#060f22'], accent:'#9fe8ff', accent2:'#ffd98a', mist:'#8fc8e8', star:'#d8ecff', torii:'#b83a44', lanternGlow:'#ffd98a', petal:'#cfeaff', firefly:'#9fe8ff', fireflyN:24, constellation:'frog'},
  {key:'mush', sky:['#170a2e','#3f1d5a','#8a3a76','#f08a9a'], moon:'#ffd1e3', moonX:.74, moonY:.22, ridgeA:'#2a1440', ridgeB:'#180a28', mid:'#120a22', ground:['#2a1535','#10061a'], accent:'#ff8fab', accent2:'#ffe08a', mist:'#c86ab0', star:'#ffe0f0', torii:'#d0455a', lanternGlow:'#ff8fab', petal:'#ffd1e3', firefly:'#ffb1c8', fireflyN:24, constellation:'mushroom'},
  {key:'heart', sky:['#150810','#42141c','#98351f','#ff9a4a'], moon:'#ffd9a0', moonX:.5, moonY:.26, ridgeA:'#30110f','ridgeB':'#1c0808', mid:'#150808', ground:['#2e1310','#120605'], accent:'#ffb347', accent2:'#ff6a4a', mist:'#c85a3a', star:'#ffd9b8', torii:'#e04a3a', lanternGlow:'#ff9a4a', petal:'#ffb347', firefly:'#ffcf7a', fireflyN:30, constellation:'heart'},
  {key:'moon', sky:['#040720','#13174e','#35348f','#7de3ff'], moon:'#f4f0ff', moonX:.66, moonY:.16, ridgeA:'#141650','ridgeB':'#0a0c30', mid:'#070a26', ground:['#11123c','#06071c'], accent:'#b9a8ff', accent2:'#7de3ff', mist:'#8f9cff', star:'#e6e9ff', torii:'#8f7bff', lanternGlow:'#b9a8ff', petal:'#cfd6ff', firefly:'#b9e8ff', fireflyN:32, constellation:'dragon'}
 ],

 /* ---------- 공용 조형 헬퍼 ---------- */
 ribbon(c,x0,y0,ang,len,amp,phase,col,col2,w){
  c.save();c.lineCap='round';
  const ex=x0+Math.cos(ang)*len,ey=y0+Math.sin(ang)*len;
  const nx=Math.cos(ang+Math.PI/2),ny=Math.sin(ang+Math.PI/2);
  const sw=Math.sin(phase)*amp;
  const mx=x0+Math.cos(ang)*len*.55+nx*sw,my=y0+Math.sin(ang)*len*.55+ny*sw;
  c.strokeStyle=rgba(col,.5);c.lineWidth=w;
  c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();
  c.strokeStyle=rgba(col2,.82);c.lineWidth=w*.4;
  c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo(mx,my,ex,ey);c.stroke();
  drawGlow(c,ex,ey,w*1.7,col2,.5);
  c.restore();
 },
 eyes(c,ex1,ex2,ey,er,t,angry,look,style){
  const ink='rgba(12,8,24,.88)';
  for(const ex of (ex2===null?[ex1]:[ex1,ex2])){
   const px=(look||0)*er*.35, blink=(Math.sin(t*.7+ex*.13)>0.985);
   c.save();
   if(style===2){ // 기하학 눈: 삼각 홍채
    c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=Math.max(1.6,er*.16);
    c.beginPath();c.ellipse(ex,ey,er,er*1.05,0,0,TAU);c.fill();c.stroke();
    c.fillStyle='#1a1438';
    c.beginPath();c.arc(ex+px,ey+er*.05,er*.42,0,TAU);c.fill();
   }else{
    c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=Math.max(1.5,er*.16);
    c.beginPath();c.ellipse(ex,ey,er,er*1.12,0,0,TAU);c.fill();c.stroke();
    if(blink){c.fillStyle=ink;c.fillRect(ex-er*.8,ey-er*.1,er*1.6,er*.24);}
    else{c.fillStyle=angry?'#d81e3a':ink;
     c.beginPath();c.arc(ex+px,ey+er*.06,er*.46,0,TAU);c.fill();
     c.fillStyle='#fff';c.beginPath();c.arc(ex+px+er*.14,ey-er*.1,er*.17,0,TAU);c.fill();}
   }
   if(angry){c.strokeStyle=ink;c.lineWidth=Math.max(1.8,er*.2);c.lineCap='round';
    const s=ex>0?1:-1;
    c.beginPath();c.moveTo(ex-s*er*.9,ey-er*1.25);c.lineTo(ex+s*er*.55,ey-er*.82);c.stroke();}
   c.restore();
  }
 },
 /* 도리이 */
 torii(c,x,y,s,col,alpha,rot){
  c.save();c.translate(x,y);if(rot)c.rotate(rot);c.scale(s,s);
  if(alpha!==undefined)c.globalAlpha=alpha;
  const ink='rgba(14,8,20,.85)';c.lineJoin='round';
  const g=c.createLinearGradient(0,-120,0,0);g.addColorStop(0,mix(col,'#ffd0a0',.35));g.addColorStop(.5,col);g.addColorStop(1,mix(col,'#000000',.38));
  c.fillStyle=g;c.strokeStyle=ink;c.lineWidth=3;
  // 기둥 2개
  for(const px of[-34,34]){c.beginPath();c.moveTo(px-6,0);c.lineTo(px-5,-86);c.lineTo(px+5,-86);c.lineTo(px+6,0);c.closePath();c.fill();c.stroke();
   c.fillStyle=mix(col,'#000000',.28);c.fillRect(px-8,0,16,6);c.fillStyle=g;}
  // 아래 횡목 (누키)
  c.beginPath();c.rect(-46,-62,92,9);c.fill();c.stroke();
  // 가운데 판
  c.fillRect(-6,-82,12,22);c.strokeRect(-6,-82,12,22);
  // 위 횡목 (가사기) - 양끝 들림
  c.beginPath();c.moveTo(-58,-88);c.quadraticCurveTo(0,-100,58,-88);c.lineTo(62,-98);c.quadraticCurveTo(0,-112,-62,-98);c.closePath();c.fill();c.stroke();
  // 물결 패턴
  c.strokeStyle=rgba('#ffe0c0',.3);c.lineWidth=1.4;
  c.beginPath();c.moveTo(-52,-93);c.quadraticCurveTo(-26,-98,-10,-94);c.moveTo(10,-94);c.quadraticCurveTo(26,-98,52,-93);c.stroke();
  c.restore();
 },
 /* 석등 */
 stoneLantern(c,x,y,s,t,glowCol){
  c.save();c.translate(x,y);c.scale(s,s);
  const ink='rgba(14,10,24,.72)';
  const st=c.createLinearGradient(-20,0,20,0);st.addColorStop(0,'#8a8a9c');st.addColorStop(.5,'#5e5e74');st.addColorStop(1,'#3a3a4e');
  c.fillStyle=st;c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.roundRect(-25,-12,50,14,4);c.fill();c.stroke(); // 받침
  c.beginPath();c.rect(-9,-50,18,40);c.fill();c.stroke(); // 기둥
  c.beginPath();c.roundRect(-22,-72,44,24,4);c.fill();c.stroke(); // 불상자
  // 창
  const fl=.72+.28*Math.abs(Math.sin(t*3.1+x*.05))+Math.sin(t*11+x)*.05;
  c.fillStyle=rgba(glowCol||'#ffb347',.95);c.beginPath();c.roundRect(-11,-67,22,14,3);c.fill();
  c.strokeStyle=ink;c.lineWidth=1.5;c.stroke();
  // 지붕
  c.fillStyle='#4a4a5e';c.beginPath();c.moveTo(-32,-72);c.lineTo(-14,-86);c.lineTo(14,-86);c.lineTo(32,-72);
  c.quadraticCurveTo(0,-78,-32,-72);c.closePath();c.fill();c.stroke();
  c.beginPath();c.arc(0,-89,4,0,TAU);c.fill();c.stroke();
  c.restore();
  // 광휘 (가산 합성)
  drawGlow(c,x,y-58*s,62*s,(glowCol||'#ffb347'),.55*fl);
  drawGlow(c,x,y-58*s,24*s,'#fff3dc',.5*fl);
 },
 /* 신목 실루엣 */
 sacredTree(c,x,baseY,s,col,col2,t){
  c.save();c.translate(x,baseY);c.scale(s,s);
  const ink='rgba(8,6,18,.75)';c.lineJoin='round';
  // 줄기
  const g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,mix(col,'#000000',.3));g.addColorStop(.5,col);g.addColorStop(1,mix(col,'#000000',.45));
  c.fillStyle=g;c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.moveTo(-34,0);c.quadraticCurveTo(-16,-60,-22,-140);c.lineTo(22,-140);c.quadraticCurveTo(16,-60,34,0);c.closePath();c.fill();c.stroke();
  // 뿌리
  for(const s2 of[-1,1]){c.beginPath();c.moveTo(s2*10,0);c.quadraticCurveTo(s2*38,-8,s2*52,4);c.lineTo(s2*20,4);c.closePath();c.fill();c.stroke();}
  // 가지
  c.strokeStyle=col;c.lineWidth=9;c.lineCap='round';
  const sway=Math.sin(t||0)*3;
  for(const [dx,dy] of [[-70,-190],[-120,-160],[70,-196],[126,-166]]){
   c.beginPath();c.moveTo(0,-132);c.quadraticCurveTo(dx*.5,-170+sway,dx,dy);c.stroke();
   c.lineWidth=5;c.beginPath();c.moveTo(dx*.6,-166);c.lineTo(dx*.85,-200+sway);c.stroke();c.lineWidth=9;}
  // 수관
  const rnd=seeded(71+Math.round(x));
  for(let i=0;i<9;i++){const a=rnd()*TAU,rr=rnd()*96+20,cx=Math.cos(a)*rr*.9,cy=-196+Math.sin(a)*rr*.48;
   c.fillStyle=rgba(col2,.55+.2*rnd());c.beginPath();c.ellipse(cx,cy,30+rnd()*24,22+rnd()*14,0,0,TAU);c.fill();}
  c.fillStyle=rgba(col2,.5);
  for(let i=0;i<7;i++){const cx=-96+i*32,cy=-230+Math.sin(i*1.7)*20+sway;c.beginPath();c.arc(cx,cy,9+((i*7)%5),0,TAU);c.fill();}
  // 시메나와 + 종이 꼬리
  c.strokeStyle='#e8d8a8';c.lineWidth=4;
  c.beginPath();c.moveTo(-26,-112);c.quadraticCurveTo(0,-96,26,-112);c.stroke();
  c.fillStyle='#fff7e0';
  for(let i=-1;i<=1;i++){const px=i*15,py=-104+Math.abs(i)*4;
   c.beginPath();c.moveTo(px-4,py);c.lineTo(px+4,py);c.lineTo(px+2,py+16);c.lineTo(px+5,py+24);c.lineTo(px-4,py+22);c.lineTo(px-1,py+14);c.closePath();c.fill();}
  c.restore();
 },
 /* 사당 */
 shrine(c,x,baseY,s,t){
  c.save();c.translate(x,baseY);c.scale(s,s);
  const ink='rgba(10,6,18,.85)';c.lineJoin='round';
  // 돌계단
  c.fillStyle='#4a4458';c.strokeStyle=ink;c.lineWidth=2.5;
  for(let i=0;i<3;i++){c.beginPath();c.rect(-62+i*8,6+i*9,124-i*16,9);c.fill();c.stroke();}
  // 기둥 + 벽
  c.fillStyle='#3a2a44';c.fillRect(-52,-78,104,84);c.strokeRect(-52,-78,104,84);
  c.fillStyle='#e85d75';
  for(const px of[-48,-16,16,48]){c.fillRect(px-4,-78,8,84);}
  // 불빛 창문
  const fl=.7+.3*Math.abs(Math.sin((t||0)*2.6));
  c.fillStyle=rgba('#ffb347',.95*fl);c.fillRect(-30,-54,24,34);c.fillRect(8,-54,24,34);
  c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(-30,-54,24,34);c.strokeRect(8,-54,24,34);
  c.beginPath();c.moveTo(-18,-54);c.lineTo(-18,-20);c.moveTo(20,-54);c.lineTo(20,-20);c.moveTo(-30,-37);c.lineTo(-6,-37);c.moveTo(8,-37);c.lineTo(32,-37);c.stroke();
  // 지붕 (곡선)
  const rg=c.createLinearGradient(0,-140,0,-76);rg.addColorStop(0,'#5a4a6a');rg.addColorStop(1,'#231a30');
  c.fillStyle=rg;c.strokeStyle=ink;c.lineWidth=3;
  c.beginPath();c.moveTo(-92,-74);c.quadraticCurveTo(-60,-84,-42,-104);c.lineTo(-30,-134);c.lineTo(30,-134);c.lineTo(42,-104);c.quadraticCurveTo(60,-84,92,-74);c.closePath();c.fill();c.stroke();
  c.strokeStyle=rgba('#ffd9a8',.3);c.lineWidth=2;
  for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(i*12,-130);c.lineTo(i*20,-78);c.stroke();}
  // 층계 꼭대기 장식
  c.fillStyle='#ffd166';c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.moveTo(-14,-134);c.lineTo(-14,-146);c.lineTo(-6,-140);c.lineTo(0,-152);c.lineTo(6,-140);c.lineTo(14,-146);c.lineTo(14,-134);c.closePath();c.fill();c.stroke();
  c.restore();
  drawGlow(c,x,baseY-44*s,96*s,'#ffb347',.4);
 },
 ridge(c,baseY,amp,freq,seedN,col,LW,H){
  c.save();c.fillStyle=col;c.beginPath();c.moveTo(0,H);
  for(let x=0;x<=LW;x+=14){const y=baseY-amp*(.5+Math.sin(x*freq+seedN)*.28+Math.sin(x*freq*2.7+seedN*1.7)*.16+Math.sin(x*freq*.43+seedN*.3)*.2);
   c.lineTo(x,y);}
  c.lineTo(LW,H);c.closePath();c.fill();c.restore();
 },
 treeLine(c,baseY,LW,col,seedN,tall){
  const rnd=seeded(seedN);c.save();c.fillStyle=col;c.strokeStyle=col;
  for(let x=-10;x<LW+20;x+=26+rnd()*22){const hh=(tall||60)*(.6+rnd()*.9),w=12+rnd()*12;
   c.beginPath();c.moveTo(x,baseY);c.lineTo(x+w*.5,baseY-hh*.55);c.lineTo(x+w*.28,baseY-hh*.55);c.lineTo(x+w*.62,baseY-hh);c.lineTo(x+w*.14,baseY-hh*.72);c.lineTo(x,baseY-hh*1.02);
   c.lineTo(x-w*.14,baseY-hh*.72);c.lineTo(x-w*.62,baseY-hh);c.lineTo(x-w*.28,baseY-hh*.55);c.lineTo(x-w*.5,baseY-hh*.55);c.closePath();c.fill();}
  c.restore();
 },
 constellation(c,kind,x,y,s,col,alpha){
  const P={
   fox:[[-60,10],[-30,-18],[0,-6],[26,-26],[54,-4],[40,20],[6,16],[0,-6],[6,16],[-22,26],[-30,-18]],
   frog:[[-52,14],[-26,-16],[8,-22],[40,-10],[56,12],[20,22],[-18,24],[-52,14]],
   mushroom:[[-40,22],[-36,-6],[0,-24],[36,-6],[40,22],[0,10],[-40,22],[0,-24],[0,10]],
   heart:[[0,26],[-34,0],[-18,-26],[0,-10],[18,-26],[34,0],[0,26]],
   dragon:[[-74,26],[-44,-6],[-8,-22],[28,-14],[58,-30],[84,-8],[60,14],[24,12],[-10,24],[-44,20],[-74,26]]
  }[kind]||[];
  c.save();c.strokeStyle=rgba(col,alpha||.4);c.lineWidth=1.3;c.beginPath();
  P.forEach((p,i)=>{const px=x+p[0]*s,py=y+p[1]*s;i?c.lineTo(px,py):c.moveTo(px,py);});c.stroke();
  c.fillStyle=rgba(col,.9);
  P.forEach((p,i)=>{const px=x+p[0]*s,py=y+p[1]*s;c.beginPath();c.arc(px,py,1.8+ (i%3)*.6,0,TAU);c.fill();});
  c.restore();
 },

 /* ---------- 구역 배경 캐시 빌드 ---------- */
 buildZone(z){
  const D=Math.min(2,DPR||1), LW=W+260, LH=H, Z=this.ZONES[z];
  const mk=()=>{const cn=newCanvasEl();cn.width=Math.ceil(LW*D);cn.height=Math.ceil(LH*D);const x=cn.getContext('2d');x.scale(D,D);return[cn,x];};
  // ---- FAR ----
  const [far,f]=mk();
  const sky=f.createLinearGradient(0,0,0,LH);
  sky.addColorStop(0,Z.sky[0]);sky.addColorStop(.32,Z.sky[1]);sky.addColorStop(.62,Z.sky[2]);sky.addColorStop(.8,Z.sky[3]);sky.addColorStop(1,Z.sky[3]);
  f.fillStyle=sky;f.fillRect(0,0,LW,LH);
  const rnd=seeded(100+z*37);
  // 수채 번짐 워시
  for(let i=0;i<12;i++){const bx=rnd()*LW,by=rnd()*LH*.62,br=80+rnd()*180;
   f.save();f.globalAlpha=.32+rnd()*.26;f.drawImage(blotSprite(Z.sky[1+(i%3)],z*7+i%4),bx-br,by-br,br*2,br*2);f.restore();}
  for(let i=0;i<4;i++){f.fillStyle=rgba(Z.sky[3],.045+i*.012);f.fillRect(0,LH*(.44+i*.09),LW,LH*(.05+i*.015));}
  // 별
  for(let i=0;i<130;i++){const sx=rnd()*LW,sy=rnd()*LH*.52,tw=.35+.65*Math.abs(Math.sin(animT*1.3+i*1.7));
   f.fillStyle=rgba(Z.star,.25+.5*tw);f.beginPath();f.arc(sx,sy,.5+rnd()*1.5,0,TAU);f.fill();
   if(i%17===0)drawGlow(f,sx,sy,7,Z.star,.5*tw);}
  // 별자리
  const cx=LW*(.2+(z*.17)%0.6),cy=LH*.12;
  this.constellation(f,Z.constellation,cx,cy,.9,Z.star,.36);
  // 달
  const mx=LW*Z.moonX,my=LH*Z.moonY;
  f.save();f.globalCompositeOperation='lighter';f.drawImage(glowSprite(Z.moon),mx-170,my-170,340,340);f.restore();
  f.fillStyle=Z.moon;f.beginPath();f.arc(mx,my,42,0,TAU);f.fill();
  f.fillStyle=rgba(Z.moon,'.28');
  for(const [ox,oy,rr] of [[-12,-8,10],[10,12,7],[16,-14,5],[-18,14,6]]){f.beginPath();f.arc(mx+ox,my+oy,rr,0,TAU);f.fill();}
  if(z===4){ // 초승달 음영
   f.fillStyle=rgba(Z.sky[0],.8);f.beginPath();f.arc(mx+18,my-6,40,0,TAU);f.fill();}
  // 먼 능선 2겹
  this.ridge(f,LH*.64,74,.012,3+z,mix3(Z.sky[2],'#000000',.4),LW,LH);
  this.ridge(f,LH*.72,44,.022,9+z,mix3(Z.sky[1],'#000000',.42),LW,LH);
  // 안개띠
  const mg=f.createLinearGradient(0,LH*.56,0,LH*.78);
  mg.addColorStop(0,rgba(Z.mist,0));mg.addColorStop(.5,rgba(Z.mist,.22));mg.addColorStop(1,rgba(Z.mist,0));
  f.fillStyle=mg;f.fillRect(0,LH*.56,LW,LH*.24);

  // ---- MID ----
  const [mid,m]=mk();
  m.save();
  // 먼 숲 실루엣
  this.treeLine(m,LH*.70,LW,Z.mid,41+z*3,70);
  this.treeLine(m,LH*.735,LW,mix3(Z.mid,Z.sky[2],.14),77+z*5,48);
  // 구역별 대형 실루엣
  if(z===0){ this.sacredTree(m,LW*.16,LH*.76,.86,mix3(Z.mid,Z.ridgeA,.5),Z.accent2,animT); this.sacredTree(m,LW*.88,LH*.75,.62,mix3(Z.mid,Z.ridgeA,.4),Z.accent2,animT); }
  else if(z===1){ this.sacredTree(m,LW*.90,LH*.74,.7,mix3(Z.mid,Z.ridgeA,.5),Z.accent2,animT);
   // 연못 수면
   const wg=m.createLinearGradient(0,LH*.70,0,LH);
   wg.addColorStop(0,rgba(Z.sky[3],.5));wg.addColorStop(.2,rgba(Z.sky[2],.35));wg.addColorStop(1,rgba(Z.ground[1],.85));
   m.fillStyle=wg;m.beginPath();m.ellipse(LW*.5,LH*.86,LW*.62,LH*.17,0,0,TAU);m.fill();
  }
  else if(z===2){
   // 거대 버섯 실루엣들
   this.bigMushroom(m,LW*.14,LH*.76,.9,Z);this.bigMushroom(m,LW*.86,LH*.74,.7,Z);this.bigMushroom(m,LW*.52,LH*.70,.42,Z);
  }else if(z===3){
   this.sacredTree(m,LW*.5,LH*.78,1.35,mix3(Z.mid,'#3a1210',.5),Z.accent2,animT);
  }else{
   // 달빛 신목 + 부유 섬
   this.sacredTree(m,LW*.2,LH*.76,.8,mix3(Z.mid,Z.ridgeA,.5),Z.accent2,animT);
   for(const [fx,fy,fs] of [[.78,.3,.7],[.62,.18,.4]]){m.fillStyle=mix3(Z.mid,Z.ridgeA,.4);m.beginPath();m.ellipse(LW*fx,LH*fy,60*fs,16*fs,0,0,TAU);m.fill();
    m.fillStyle=rgba(Z.accent2,.25);m.fillRect(LW*fx-40*fs,LH*fy-14*fs,80*fs,5*fs);}
  }
  // 정적 도리이 (배경 안쪽)
  this.torii(m,LW*(.34+z*.02),LH*.745,.62,mix3(Z.torii,'#1a1024',.25),.92);
  m.restore();

  // ---- GROUND ----
  const [grd,g]=mk();
  const gg=g.createLinearGradient(0,LH*.70,0,LH);
  gg.addColorStop(0,Z.ground[0]);gg.addColorStop(1,Z.ground[1]);
  g.fillStyle=gg;g.fillRect(0,LH*.70,LW,LH*.30);
  // 물가/지면 수채 블롯
  const r2=seeded(500+z);
  for(let i=0;i<14;i++){const bx=r2()*LW,by=LH*.74+r2()*LH*.24,br=40+r2()*110;
   g.save();g.globalAlpha=.3+r2()*.25;g.drawImage(blotSprite(Z.ground[0],i%5+z),bx-br,by-br*.5,br*2,br);g.restore();}
  // 반짝이는 지면 점/풀/돌
  for(let i=0;i<110;i++){const gx=r2()*LW,gy=LH*.735+r2()*LH*.25;
   if(i%6===0){g.fillStyle=rgba(Z.accent2,.32);g.beginPath();g.ellipse(gx,gy,3+r2()*6,1.4+r2()*2.4,0,0,TAU);g.fill();}
   else if(i%7===0){g.fillStyle=rgba('#000000',.22);g.beginPath();g.ellipse(gx,gy,4+r2()*7,2+r2()*3,0,0,TAU);g.fill();}
   else{g.fillStyle=rgba(Z.accent,.25);g.fillRect(gx,gy,1.4+r2()*2,1.4+r2()*2);}}
  // 지평선 수채 번짐 (딱딱한 경계 완화)
  for(let i=0;i<9;i++){const bx=(i+.3)*LW/9,by=LH*.70,br=44+r2()*54;
   g.save();g.globalAlpha=.55;g.drawImage(blotSprite(Z.ground[0],i%5+z),bx-br,by-br*.55,br*2,br);g.restore();}
  // 지평선 하이라이트
  g.fillStyle=rgba(Z.sky[3],.22);g.fillRect(0,LH*.70,LW,2.5);
  g.fillStyle=rgba('#000000',.2);g.fillRect(0,LH*.706,LW,6);
  return {far,mid,grd,LW,LH,D,z};
 },

 /* ---------- 배경 렌더 ---------- */
 background(c,chapter,camX,t){
  const z=clamp(chapter|0,0,4),Z=this.ZONES[z];
  let L=this.cache['z'+z];if(!L||L.LW!==W+260||L.LH!==H){L=this.cache['z'+z]=this.buildZone(z);}
  const pc=clamp((camX||0)/W,0,1);
  const oxF=-130+(pc-.5)*110, oxM=-130+(pc-.5)*200, oxG=-130+(pc-.5)*70;
  c.drawImage(L.far,0,0,L.far.width,L.far.height,oxF,0,L.LW,L.LH);
  // 반짝이는 별 (동적)
  const rnd=seeded(900+z);
  for(let i=0;i<16;i++){const sx=rnd()*W+((rnd()*200-100)*.4),sy=rnd()*H*.42;
   const tw=Math.abs(Math.sin(animT*2.2+i*1.9));drawGlow(c,sx,sy,4+tw*2.5,Z.star,.22+tw*.3);}
  // 달 광휘 펄스
  drawGlow(c,oxF+L.LW*Z.moonX,H*Z.moonY,95+Math.sin(animT*.8)*10,Z.moon,.3);
  // 떠다니는 도리이 2기
  const tx1=oxM+L.LW*(.62+.12*Math.sin(animT*.16+z)),ty1=H*(.2+.03*Math.sin(animT*.5+z));
  this.torii(c,tx1,ty1,.46,Z.torii,.9,.03*Math.sin(animT*.4+z));
  const tx2=oxM+L.LW*(.24+.1*Math.sin(animT*.13+2+z)),ty2=H*(.33+.04*Math.sin(animT*.6+1));
  this.torii(c,tx2,ty2,.3,Z.torii,.6,-.04*Math.sin(animT*.5+z));
  // 중간층 + 지면
  c.drawImage(L.mid,0,0,L.mid.width,L.mid.height,oxM,0,L.LW,L.LH);
  c.drawImage(L.grd,0,0,L.grd.width,L.grd.height,oxG,0,L.LW,L.LH);
  // 석등 3기 + 등불 광휘
  const lx=[.1,.52,.92],ls=[.62,.8,.56],ly=[.735,.76,.73];
  for(let i=0;i<3;i++){const sx=oxG+L.LW*(lx[i]+((z*7+i*3)%5)*.01),sy=H*ly[i];
   this.stoneLantern(c,sx,sy,ls[i],animT,Z.lanternGlow);}
  // 수면 반사 (안개 연못/달빛)
  if(z===1||z===4){
   c.save();c.globalCompositeOperation='lighter';
   const rx=oxF+L.LW*Z.moonX;
   for(let i=0;i<7;i++){const ry=H*(.76+i*.03)+Math.sin(animT*2+i+z)*2;const ww=(30+i*14)*(.8+.2*Math.sin(animT*3+i));
    c.fillStyle=rgba(Z.moon,.05+.03*Math.sin(animT*1.7+i));c.beginPath();c.ellipse(rx,ry,ww,3,0,0,TAU);c.fill();}
   c.restore();
  }
  // 빛줄기 (고목 심장/달빛 둥지)
  if(z===3||z===4){c.save();c.globalCompositeOperation='lighter';
   for(let i=0;i<4;i++){const bx=oxF+L.LW*(.3+i*.14)+Math.sin(animT*.3+i)*20;
    const g=c.createLinearGradient(bx,0,bx-40,H*.8);g.addColorStop(0,rgba(Z.accent2,.12));g.addColorStop(1,rgba(Z.accent2,0));
    c.fillStyle=g;c.beginPath();c.moveTo(bx-10,0);c.lineTo(bx+14,0);c.lineTo(bx+80,H*.82);c.lineTo(bx-10,H*.82);c.closePath();c.fill();}
   c.restore();}
  // 안개띠 이동 (연못)
  if(z===1||z===4){c.save();c.globalCompositeOperation='screen';
   for(let i=0;i<5;i++){const mx=((animT*10*(i%2?1:-1)+i*160)%(W+260)+W+260)%(W+260)-130;
    const g=c.createRadialGradient(mx,H*.74,10,mx,H*.74,150);g.addColorStop(0,rgba(Z.mist,.1));g.addColorStop(1,rgba(Z.mist,0));
    c.fillStyle=g;c.beginPath();c.ellipse(mx,H*.74,150,36,0,0,TAU);c.fill();}
   c.restore();}
  // 반딧불 (가산)
  const fr=seeded(300+z*11);
  for(let i=0;i<Z.fireflyN;i++){
   const bx=fr()*W,by=H*(.32+fr()*.6),ph=fr()*6.28,sp=.3+fr()*.7,rr=18+fr()*46;
   const px=((bx+Math.sin(animT*sp+ph)*rr)%W+W)%W, py=by+Math.cos(animT*sp*.7+ph*1.4)*rr*.6;
   const al=.25+.5*Math.abs(Math.sin(animT*1.6+ph));
   drawGlow(c,px,py,5.5+2*Math.sin(animT*2+ph),Z.firefly,al*.75);
   c.fillStyle=rgba('#ffffff',al*.7);c.beginPath();c.arc(px,py,1.0,0,TAU);c.fill();}
  // 꽃잎 (일반 합성)
  const pr=seeded(700+z*13);
  for(let i=0;i<14;i++){
   const bx=pr()*W,by=pr()*H,ph=pr()*6.28,sp=16+pr()*30;
   const px=((bx+animT*sp+Math.sin(animT*.8+ph)*24)%(W+30)+W+30)%(W+30)-15;
   const py=((by+animT*(sp*.5)+Math.cos(animT*.6+ph)*14)%(H*.9));
   c.save();c.translate(px,py);c.rotate(animT*(.6+pr())+ph);
   c.fillStyle=rgba(Z.petal,.55+.2*Math.sin(animT+ph));c.beginPath();c.ellipse(0,0,4.2,2.2,0,0,TAU);c.fill();c.restore();}
 },
 /* 비네트 + 한지 질감 오버레이 */
 finish(c){
  if(!this.over||this.overKey!==W+'x'+H){
   const cn=newCanvasEl();cn.width=W;cn.height=H;const x=cn.getContext('2d');
   const rnd=seeded(4242);
   // 한지 섬유
   for(let i=0;i<180;i++){const sx=rnd()*W,sy=rnd()*H,len=8+rnd()*26,an=rnd()*TAU;
    x.strokeStyle=`rgba(255,240,215,${.02+rnd()*.035})`;x.lineWidth=.6+rnd()*.8;
    x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+Math.cos(an)*len*.5+rnd()*4-2,sy+Math.sin(an)*len*.5+rnd()*4-2,sx+Math.cos(an)*len,sy+Math.sin(an)*len);x.stroke();}
   for(let i=0;i<260;i++){x.fillStyle=`rgba(0,0,0,${.03+rnd()*.05})`;x.fillRect(rnd()*W,rnd()*H,1+rnd()*1.6,1+rnd()*1.6);}
   // 비네트
   const vg=x.createRadialGradient(W/2,H*.45,Math.min(W,H)*.36,W/2,H*.5,Math.max(W,H)*.78);
   vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,2,12,.55)');
   x.fillStyle=vg;x.fillRect(0,0,W,H);
   this.over=cn;this.overKey=W+'x'+H;}
  c.drawImage(this.over,0,0);
 },

 /* ---------- 윤슬 (사당지기) ---------- */
 shadow(c,x,y,r,a){c.save();c.fillStyle=`rgba(0,0,0,${a===undefined?.3:a})`;
  c.beginPath();c.ellipse(x,y,r,r*.34,0,0,TAU);c.fill();c.restore();},
 hero(c,x,y,o){o=o||{};const r=o.r||20,f=o.face||1;
  const t=animT, bob=o.moving?Math.abs(Math.sin(o.walk||0))*r*.1:Math.sin(t*2.2+x)*r*.035;
  const sq=o.squash||0, dash=o.dash||0;
  const P=this.pal;const cloth=o.hurt>0?'#ff6b81':(o.cloth||'#26325e'),trim=o.cloth2||P.hero2;
  const skin=o.hurt>0?'#ffb3b3':'#ffe0c2',hair=o.hurt>0?'#7a2a3a':'#2a2350';
  const ink='rgba(12,8,24,.88)';
  c.save();c.translate(x,y-bob);c.scale(f*(1+sq*.14+dash*.12),1-sq*.12-dash*.08);
  if(o.alpha!==undefined)c.globalAlpha=o.alpha;
  c.lineJoin='round';c.lineCap='round';
  // 망토 (뒤)
  const sway=Math.sin(t*4+x*.04)*r*.2+(o.moving?Math.sin(o.walk||0)*r*.16:0);
  c.fillStyle=mix(cloth,'#000000',.28);c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.085);
  c.beginPath();c.moveTo(-r*.3,-r*.42);c.quadraticCurveTo(-r*1.15-sway*.4,r*.1,-r*.95-sway,r*.86);
  c.quadraticCurveTo(-r*.4,r*.72,0,r*.3);c.lineTo(0,-r*.42);c.closePath();c.fill();c.stroke();
  c.strokeStyle=rgba(trim,.8);c.lineWidth=r*.08;c.beginPath();c.moveTo(-r*.42,-r*.28);c.quadraticCurveTo(-r*.95,r*.1,-r*.8-sway,r*.72);c.stroke();
  // 다리
  const legSwing=o.moving?Math.sin(o.walk||0)*r*.5:0;
  for(const s of[-1,1]){const lx=s*r*.26+(s>0?legSwing:-legSwing)*.65;
   c.fillStyle='#1b2238';c.strokeStyle=ink;c.lineWidth=Math.max(1.6,r*.075);
   c.beginPath();c.roundRect(lx-r*.16,r*.58,r*.32,r*.52,r*.12);c.fill();c.stroke();
   c.fillStyle=trim;c.beginPath();c.ellipse(lx+r*.07,r*1.1,r*.22,r*.11,0,0,TAU);c.fill();c.stroke();}
  // 몸통 (하오리)
  const grd=c.createLinearGradient(0,-r*.6,0,r*.7);grd.addColorStop(0,'#fffaf0');grd.addColorStop(.55,'#f4e8d4');grd.addColorStop(1,'#cdbca6');
  c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.085);
  c.beginPath();c.moveTo(-r*.5,r*.66);c.quadraticCurveTo(-r*.58,-r*.28,-r*.32,-r*.48);
  c.lineTo(r*.32,-r*.48);c.quadraticCurveTo(r*.58,-r*.28,r*.5,r*.66);c.quadraticCurveTo(0,r*.8,-r*.5,r*.66);c.closePath();c.fill();c.stroke();
  // 붉은 옷깃 + 띠
  c.strokeStyle=trim;c.lineWidth=r*.13;c.beginPath();c.moveTo(-r*.22,-r*.4);c.lineTo(r*.02,r*.1);c.lineTo(r*.26,-r*.4);c.stroke();
  c.fillStyle=trim;c.fillRect(-r*.48,r*.3,r*.96,r*.16);c.strokeStyle=ink;c.lineWidth=1.4;c.strokeRect(-r*.48,r*.3,r*.96,r*.16);
  // 등불 지팡이 (앞팔)
  const atk=o.atk||0;
  const shX=r*.42,shY=-r*.2;
  let hx,hy,stAng;
  if(atk>0){stAng=lerp(-1.9,.6,easeOut(atk));hx=shX+Math.cos(stAng)*r*.7;hy=shY+Math.sin(stAng)*r*.7;}
  else{stAng=-.55+(o.moving?Math.sin(o.walk||0)*.08:Math.sin(t*2)*.04);hx=r*.52;hy=r*.26;}
  // 지팡이
  c.save();c.translate(hx,hy);c.rotate(stAng);
  c.strokeStyle='#5a3a2a';c.lineWidth=r*.13;c.beginPath();c.moveTo(-r*.35,0);c.lineTo(r*1.35,0);c.stroke();
  c.strokeStyle=rgba('#c89a6a',.7);c.lineWidth=r*.04;c.beginPath();c.moveTo(-r*.3,-r*.03);c.lineTo(r*1.25,-r*.03);c.stroke();
  // 등불
  const lx=r*1.42,ly=0,fl=.8+.2*Math.abs(Math.sin(t*5));
  c.strokeStyle='#ffd166';c.lineWidth=1.4;c.beginPath();c.moveTo(lx,0);c.lineTo(lx,-r*.34);c.stroke();
  c.fillStyle='#2a1a2e';c.beginPath();c.roundRect(lx-r*.2,-r*.34,r*.4,r*.1,r*.03);c.fill();
  c.fillStyle=rgba('#ffb347',.95);c.beginPath();c.roundRect(lx-r*.17,-r*.25,r*.34,r*.34,r*.1);c.fill();
  c.strokeStyle=ink;c.lineWidth=1.4;c.stroke();
  c.fillStyle=rgba('#fff3c4',.9*fl);c.beginPath();c.ellipse(lx,-r*.08,r*.08,r*.13,0,0,TAU);c.fill();
  c.restore();
  drawGlow(c,hx+Math.cos(stAng)*r*1.42,hy+Math.sin(stAng)*r*1.42-r*.08,r*1.5,'#ffb347',.55*fl);
  drawGlow(c,hx+Math.cos(stAng)*r*1.42,hy+Math.sin(stAng)*r*1.42-r*.08,r*.55,'#fff3dc',.55*fl);
  // 앞팔 + 손
  c.strokeStyle='#f4e8d4';c.lineWidth=r*.24;c.beginPath();c.moveTo(shX,shY);c.lineTo(hx,hy);c.stroke();
  c.fillStyle=skin;c.strokeStyle=ink;c.lineWidth=1.6;c.beginPath();c.arc(hx,hy,r*.15,0,TAU);c.fill();c.stroke();
  // 리본 꼬리 (머리 뒤로 흐름)
  this.ribbon(c,-r*.3,-r*1.05,Math.PI*.92+(o.moving?Math.sin(o.walk||0)*.15:0),r*1.1,r*.28,t*5,trim,'#ffd9a8',r*.18);
  this.ribbon(c,-r*.2,-r*1.0,Math.PI*.72,r*.85,r*.24,t*5+1.3,trim,'#ffd9a8',r*.15);
  // 머리
  const hy0=-r*1.02;
  c.fillStyle=skin;c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.085);
  c.beginPath();c.arc(0,hy0,r*.6,0,TAU);c.fill();c.stroke();
  // 머리카락 (밥 + 앞머리)
  c.fillStyle=hair;
  c.beginPath();c.arc(0,hy0-r*.08,r*.64,Math.PI*1.0,Math.PI*2.0);
  c.quadraticCurveTo(r*.5,hy0-r*.1,r*.42,hy0+r*.3);
  c.quadraticCurveTo(r*.3,hy0-r*.12,r*.1,hy0-r*.28);
  c.quadraticCurveTo(-r*.16,hy0-r*.1,-r*.42,hy0+r*.3);
  c.quadraticCurveTo(-r*.58,hy0+r*.02,-r*.64,hy0-r*.08);c.closePath();c.fill();c.stroke();
  // 머리 리본 (빨간 나비)
  c.fillStyle=trim;c.strokeStyle=ink;c.lineWidth=1.6;
  for(const s of[-1,1]){c.beginPath();c.ellipse(s*r*.28,hy0-r*.66,r*.2,r*.12,s*.5,0,TAU);c.fill();c.stroke();}
  c.beginPath();c.arc(0,hy0-r*.64,r*.1,0,TAU);c.fill();c.stroke();
  // 얼굴 (눈/볼/입)
  const blink=(t*.6+x*.01)%3.8<.1;
  c.fillStyle=ink;
  for(const ex of[-r*.22,r*.24]){if(blink)c.fillRect(ex-r*.08,hy0+r*.02,r*.16,2.2);
   else{c.beginPath();c.ellipse(ex,hy0+r*.03,r*.085,r*.14,0,0,TAU);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.arc(ex+r*.02,hy0-r*.03,r*.04,0,TAU);c.fill();c.fillStyle=ink;}}
  c.fillStyle='rgba(255,130,150,.5)';
  c.beginPath();c.ellipse(-r*.36,hy0+r*.24,r*.12,r*.07,0,0,TAU);c.fill();
  c.beginPath();c.ellipse(r*.38,hy0+r*.24,r*.12,r*.07,0,0,TAU);c.fill();
  c.strokeStyle=ink;c.lineWidth=1.8;c.beginPath();
  if(o.hurt>0)c.arc(r*.02,hy0+r*.42,r*.1,Math.PI,TAU);else c.arc(r*.02,hy0+r*.28,r*.12,.15*Math.PI,.85*Math.PI);c.stroke();
  c.restore();
 },
 /* ---------- 추상 정령 ---------- */
 spirit(c,x,y,o){o=o||{};const idx=(o.idx|0),st=o.stage||1,r=o.r||16,f=o.face||1;
  const it=CFG.collect[clamp(idx,0,11)];const col=o.hurt>0?'#ff9aa2':(o.col||it.col),col2=o.col2||it.col2;
  const t=o.t===undefined?animT:o.t;const ink='rgba(12,8,24,.84)';
  const bob=Math.sin(t*3+x*.06)*(o.bob===undefined?r*.08:o.bob);
  c.save();c.translate(x,y-bob);c.scale(f,1);if(o.alpha!==undefined)c.globalAlpha=o.alpha;
  c.lineJoin='round';c.lineCap='round';
  if(o.glow!==false)drawGlow(c,0,0,r*2.1,col,(o.auraA===undefined?.32:o.auraA)*(st>=3?1.25:1));
  // 꼬리/오라 리본
  const nt=Math.min(4,(o.ribbons===undefined?1+st:o.ribbons));
  for(let i=0;i<nt;i++){const a=Math.PI*.86+i*.24+Math.sin(t*2+i)*.12;
   this.ribbon(c,-r*.5,-r*.05,Math.PI-a,r*(1.1+i*.28),r*.34,t*3.4+i*1.7,col,col2,r*.3);}
  // 진화 2·3단 궤도 점
  if(st>=2){const n=st*2;for(let i=0;i<n;i++){const a=t*1.6+i/n*TAU;const px=Math.cos(a)*r*1.5,py=Math.sin(a)*r*.72-r*.1;
   drawGlow(c,px,py,r*.34,col2,.7);c.fillStyle=col2;c.beginPath();c.arc(px,py,r*.11,0,TAU);c.fill();}}
  const grd=c.createLinearGradient(0,-r,0,r);
  grd.addColorStop(0,mix(col,'#ffffff',.4));grd.addColorStop(.55,col);grd.addColorStop(1,mix(col,'#000000',.34));
  const shape=o.shape===undefined?idx:o.shape;
  c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.12);
  let ey=-r*.15,er=r*.27,ex1=-r*.3,ex2=r*.3;
  switch(shape){
   case 0: { // 이끼정령 (몽글 블롭 + 새싹)
    polyPath(c,0,0,r*1.02,10,t*.6,.07,idx+1);c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.32);c.beginPath();c.ellipse(r*.1,r*.36,r*.54,r*.4,0,0,TAU);c.fill();
    c.fillStyle=rgba(col2,.75);for(const [px,py] of [[-r*.5,-r*.42],[r*.42,-r*.5],[r*.56,r*.1],[-r*.6,r*.14]]){c.beginPath();c.arc(px,py,r*.14,0,TAU);c.fill();}
    // 새싹
    c.strokeStyle='#3f8a3a';c.lineWidth=r*.12;c.beginPath();c.moveTo(0,-r*.92);c.quadraticCurveTo(r*.05,-r*1.25,r*.18,-r*1.34);c.stroke();
    c.fillStyle='#7fdc5a';c.strokeStyle=ink;c.lineWidth=1.4;
    c.beginPath();c.ellipse(r*.4,-r*1.36,r*.3,r*.15,-.45,0,TAU);c.fill();c.stroke();
    c.beginPath();c.ellipse(-r*.06,-r*1.46,r*.28,r*.14,.55,0,TAU);c.fill();c.stroke();break;}
   case 1: { // 물방울령
    c.beginPath();c.moveTo(0,-r*1.22);c.quadraticCurveTo(r*.95,-r*.2,r*.86,r*.18);
    c.quadraticCurveTo(r*.8,r*1.0,0,r*1.0);c.quadraticCurveTo(-r*.8,r*1.0,-r*.86,r*.18);c.quadraticCurveTo(-r*.95,-r*.2,0,-r*1.22);c.closePath();c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.42);c.beginPath();c.ellipse(-r*.3,-r*.24,r*.16,r*.34,-.5,0,TAU);c.fill();
    c.fillStyle=rgba(col2,.6);c.beginPath();c.arc(r*.36,r*.52,r*.14,0,TAU);c.fill();c.beginPath();c.arc(-r*.36,r*.66,r*.09,0,TAU);c.fill();
    ey=r*.06;break;}
   case 2: { // 버섯요정
    c.fillStyle=mix('#f4e6d4','#ffd1e3',.3);c.strokeStyle=ink;
    c.beginPath();c.roundRect(-r*.44,-r*.1,r*.88,r*1.02,r*.3);c.fill();c.stroke();
    c.fillStyle=grd;c.beginPath();c.moveTo(-r*1.02,-r*.02);c.quadraticCurveTo(0,-r*1.42,r*1.02,-r*.02);c.quadraticCurveTo(0,-r*.24,-r*1.02,-r*.02);c.closePath();c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.85);for(const [px,py,rr] of [[-r*.46,-r*.48,r*.16],[r*.12,-r*.72,r*.19],[r*.5,-r*.34,r*.12],[-r*.06,-r*.34,r*.1]]){c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();}
    ey=r*.36;er=r*.22;ex1=-r*.2;ex2=r*.24;break;}
   case 3: { // 바람새
    const flap=Math.sin(t*12+x)*.5;
    c.fillStyle=rgba(col2,.85);c.strokeStyle=ink;c.lineWidth=1.8;
    c.save();c.translate(-r*.1,-r*.2);c.rotate(-.5-flap*.5);c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(-r*1.2,-r*.9,-r*1.5,-r*.1);c.quadraticCurveTo(-r*.8,-r*.3,-r*.5,r*.1);c.closePath();c.fill();c.stroke();c.restore();
    c.fillStyle=grd;c.beginPath();c.ellipse(0,r*.1,r*.86,r*.92,0,0,TAU);c.fill();c.stroke();
    c.fillStyle=col2;c.beginPath();c.ellipse(r*.22,r*.4,r*.44,r*.36,0,0,TAU);c.fill();
    c.fillStyle='#ffb347';c.beginPath();c.moveTo(r*.66,-r*.08);c.lineTo(r*1.24,r*.08);c.lineTo(r*.64,r*.24);c.closePath();c.fill();c.stroke();
    c.fillStyle=col;c.beginPath();c.moveTo(r*.1,-r*.7);c.quadraticCurveTo(r*.3,-r*1.2,r*.02,-r*1.16);c.quadraticCurveTo(-r*.1,-r*.9,-r*.2,-r*.66);c.closePath();c.fill();c.stroke();
    ey=-r*.1;break;}
   case 4: { // 불씨여우
    c.fillStyle=col;c.strokeStyle=ink;c.beginPath();c.moveTo(-r*.5,-r*.5);c.lineTo(-r*.72,-r*1.3);c.lineTo(-r*.1,-r*.7);c.closePath();c.fill();c.stroke();
    c.beginPath();c.moveTo(r*.5,-r*.5);c.lineTo(r*.72,-r*1.3);c.lineTo(r*.1,-r*.7);c.closePath();c.fill();c.stroke();
    c.fillStyle=mix(col,'#ffffff',.5);c.beginPath();c.moveTo(-r*.4,-r*.62);c.lineTo(-r*.6,-r*1.06);c.lineTo(-r*.2,-r*.72);c.closePath();c.fill();
    c.beginPath();c.moveTo(r*.4,-r*.62);c.lineTo(r*.6,-r*1.06);c.lineTo(r*.2,-r*.72);c.closePath();c.fill();
    c.fillStyle=grd;c.beginPath();c.ellipse(0,r*.06,r*.94,r*.86,0,0,TAU);c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.5);c.beginPath();c.ellipse(r*.28,r*.22,r*.4,r*.5,0,0,TAU);c.fill();
    this.ribbon(c,-r*.74,r*.1,Math.PI*1.12,r*.95,r*.3,t*8,col2,'#fff3b0',r*.34);
    ey=r*.04;break;}
   case 5: { // 돌거북
    c.fillStyle=mix(col,'#ffffff',.3);c.strokeStyle=ink;c.beginPath();c.arc(r*.74,r*.1,r*.32,0,TAU);c.fill();c.stroke();
    c.fillStyle=grd;c.beginPath();c.arc(0,0,r*1.0,Math.PI,TAU);c.lineTo(r*.96,r*.28);c.quadraticCurveTo(0,r*.5,-r*.96,r*.28);c.closePath();c.fill();c.stroke();
    c.strokeStyle=rgba(col2,.6);c.lineWidth=r*.09;
    c.beginPath();c.moveTo(-r*.5,-r*.16);c.lineTo(0,-r*.72);c.lineTo(r*.5,-r*.16);c.stroke();c.beginPath();c.moveTo(0,-r*.72);c.lineTo(0,r*.3);c.stroke();
    c.fillStyle=rgba(col2,.55);c.beginPath();c.arc(-r*.28,-r*.3,r*.13,0,TAU);c.fill();c.beginPath();c.arc(r*.28,-r*.3,r*.13,0,TAU);c.fill();
    ey=r*.1;break;}
   case 6: { // 달나방
    const fl=Math.sin(t*9+x)*.2;
    for(const s of[-1,1]){c.save();c.scale(s,1);c.rotate(-fl*s);
     c.fillStyle=rgba(col,.9);c.strokeStyle=ink;c.lineWidth=1.8;
     c.beginPath();c.moveTo(r*.1,-r*.2);c.quadraticCurveTo(r*1.5,-r*1.1,r*1.36,r*.02);c.quadraticCurveTo(r*1.1,r*.1,r*.1,r*.2);c.closePath();c.fill();c.stroke();
     c.fillStyle=rgba(col2,.85);c.beginPath();c.arc(r*.78,-r*.34,r*.22,0,TAU);c.fill();c.stroke();
     c.beginPath();c.moveTo(r*.1,r*.15);c.quadraticCurveTo(r*1.0,r*.6,r*.7,r*1.0);c.quadraticCurveTo(r*.3,r*.8,r*.05,r*.3);c.closePath();c.fill();c.stroke();c.restore();}
    c.fillStyle=grd;c.beginPath();c.ellipse(0,0,r*.3,r*.86,0,0,TAU);c.fill();c.stroke();
    c.strokeStyle=ink;c.lineWidth=1.6;for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.1,-r*.7);c.quadraticCurveTo(s*r*.4,-r*1.2,s*r*.62,-r*1.14);c.stroke();}
    er=r*.2;ex1=-r*.14;ex2=r*.14;ey=-r*.2;break;}
   case 7: { // 꽃사슴
    c.fillStyle=grd;c.beginPath();c.ellipse(0,r*.1,r*.8,r*.82,0,0,TAU);c.fill();c.stroke();
    c.fillStyle=col;c.beginPath();c.ellipse(r*.62,-r*.5,r*.34,r*.4,.3,0,TAU);c.fill();c.stroke();
    c.fillStyle='#ffe0ec';c.beginPath();c.ellipse(r*.94,-r*.4,r*.24,r*.2,.3,0,TAU);c.fill();c.stroke();
    c.strokeStyle='#c89a5a';c.lineWidth=r*.11;
    for(const s of[-1,1]){c.beginPath();c.moveTo(r*.64,-r*.86);c.quadraticCurveTo(r*.72*s+r*.4,-r*1.3,r*.4+r*.24*s,-r*1.5);c.stroke();
     c.beginPath();c.moveTo(r*.56+r*.06*s,-r*1.1);c.lineTo(r*.56+r*.34*s,-r*1.16);c.stroke();}
    c.fillStyle=rgba(col2,.9);for(const [px,py] of [[-r*.44,-r*.1],[-r*.06,r*.3],[-r*.34,r*.5]]){c.beginPath();c.arc(px,py,r*.13,0,TAU);c.fill();}
    ey=-r*.02;er=r*.24;ex1=r*.56;ex2=null;break;}
   case 8: { // 번개족제비
    c.fillStyle=grd;c.beginPath();c.ellipse(-r*.1,r*.12,r*.96,r*.56,-.2,0,TAU);c.fill();c.stroke();
    c.beginPath();c.ellipse(r*.62,-r*.36,r*.44,r*.38,.2,0,TAU);c.fill();c.stroke();
    c.fillStyle=col2;c.beginPath();c.arc(r*.5,-r*.64,r*.13,0,TAU);c.fill();c.beginPath();c.arc(r*.76,-r*.68,r*.13,0,TAU);c.fill();
    c.fillStyle='#fff3b0';c.strokeStyle=ink;c.lineWidth=1.8;
    c.beginPath();c.moveTo(-r*.9,r*.06);c.lineTo(-r*1.5,-r*.24);c.lineTo(-r*1.16,-r*.24);c.lineTo(-r*1.54,-r*.74);c.lineTo(-r*.9,-r*.4);c.lineTo(-r*.84,-r*.1);c.closePath();c.fill();c.stroke();
    ey=-r*.4;er=r*.22;ex1=r*.52;ex2=r*.82;break;}
   case 9: { // 심해해파리
    c.fillStyle=grd;c.beginPath();c.arc(0,-r*.1,r*.9,Math.PI,TAU);c.quadraticCurveTo(r*.6,r*.14,0,r*.14);c.quadraticCurveTo(-r*.6,r*.14,-r*.9,-r*.1);c.closePath();c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.3);c.beginPath();c.ellipse(-r*.3,-r*.44,r*.24,r*.14,-.4,0,TAU);c.fill();
    c.strokeStyle=rgba(col2,.8);c.lineWidth=r*.1;
    for(let i=-2;i<=2;i++){const bx=i*r*.32;c.beginPath();c.moveTo(bx,r*.12);
     c.quadraticCurveTo(bx+Math.sin(t*5+i)*r*.3,r*.56,bx+Math.sin(t*5+i+1)*r*.26,r*1.04);c.stroke();}
    ey=-r*.2;er=r*.24;ex1=-r*.28;ex2=r*.28;break;}
   case 10: { // 고목수호자
    c.fillStyle=mix(col,'#000000',.25);c.strokeStyle=ink;c.beginPath();c.moveTo(-r*.56,r*1.0);c.quadraticCurveTo(-r*.34,r*.2,-r*.42,-r*.5);
    c.lineTo(r*.42,-r*.5);c.quadraticCurveTo(r*.34,r*.2,r*.56,r*1.0);c.closePath();c.fill();c.stroke();
    c.fillStyle=mix(col2,'#ffffff',.25);
    for(const [px,py,rr] of [[0,-r*.86,r*.72],[-r*.6,-r*.56,r*.46],[r*.6,-r*.56,r*.46]]){c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();c.stroke();}
    c.fillStyle=rgba(col,.7);for(const [px,py] of [[-r*.4,-r*.7],[r*.3,-r*.5],[r*.1,-r*1.1],[-r*.7,-r*.4],[r*.7,-r*.42]]){c.beginPath();c.arc(px,py,r*.12,0,TAU);c.fill();}
    ey=r*.14;er=r*.22;break;}
   case 11: case 15: { // 무지개용
    c.strokeStyle=ink;c.lineWidth=r*.34;c.fillStyle='none';
    c.beginPath();c.moveTo(-r*1.05,r*.7);c.bezierCurveTo(-r*.1,r*1.1,r*1.0,r*.8,r*.62,r*.1);c.stroke();
    c.strokeStyle=rgba(col,.94);c.lineWidth=r*.26;c.beginPath();c.moveTo(-r*1.05,r*.7);c.bezierCurveTo(-r*.1,r*1.1,r*1.0,r*.8,r*.62,r*.1);c.stroke();
    c.fillStyle=grd;c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.1);
    c.beginPath();c.ellipse(r*.56,-r*.24,r*.56,r*.5,0,0,TAU);c.fill();c.stroke();
    c.beginPath();c.moveTo(r*.86,-r*.2);c.lineTo(r*1.4,-r*.1);c.lineTo(r*.86,r*.12);c.closePath();c.fill();c.stroke();
    // 뿔/갈기
    c.strokeStyle='#ffe08a';c.lineWidth=r*.12;
    c.beginPath();c.moveTo(r*.46,-r*.64);c.quadraticCurveTo(r*.3,-r*1.16,r*.56,-r*1.24);c.stroke();
    c.beginPath();c.moveTo(r*.76,-r*.6);c.quadraticCurveTo(r*.8,-r*1.0,r*1.02,-r*1.12);c.stroke();
    const mane=shape===15?['#ff8fab','#ffd166','#8ff0c0','#7de3ff']:[col2];
    for(let i=0;i<mane.length;i++){c.strokeStyle=mane[i];c.lineWidth=r*.1;
     c.beginPath();c.moveTo(r*.1,-r*.3);c.quadraticCurveTo(-r*.3,-r*(.6+i*.14),-r*.74,-r*(.44+i*.12)+Math.sin(t*4+i)*r*.06);c.stroke();}
    ey=-r*.3;er=r*.2;ex1=r*.44;ex2=r*.78;break;}
   case 12: { // 개구리 왕
    c.fillStyle=grd;c.beginPath();c.ellipse(0,r*.16,r*1.06,r*.8,0,0,TAU);c.fill();c.stroke();
    c.fillStyle=col;c.beginPath();c.arc(-r*.46,-r*.42,r*.34,0,TAU);c.fill();c.stroke();c.beginPath();c.arc(r*.46,-r*.42,r*.34,0,TAU);c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.5);c.beginPath();c.ellipse(0,r*.42,r*.72,r*.4,0,0,TAU);c.fill();
    c.fillStyle='#ffe08a';c.strokeStyle=ink;c.lineWidth=1.6;
    c.beginPath();c.moveTo(-r*.36,-r*.76);c.lineTo(-r*.46,-r*1.1);c.lineTo(-r*.16,-r*.9);c.lineTo(0,-r*1.22);c.lineTo(r*.16,-r*.9);c.lineTo(r*.46,-r*1.1);c.lineTo(r*.36,-r*.76);c.closePath();c.fill();c.stroke();
    ey=-r*.42;er=r*.28;ex1=-r*.46;ex2=r*.46;break;}
   case 13: { // 버섯 여왕
    c.fillStyle='#f4e6d4';c.strokeStyle=ink;c.lineWidth=Math.max(1.8,r*.1);
    c.beginPath();c.moveTo(-r*.42,r*1.0);c.quadraticCurveTo(-r*.3,r*.2,-r*.5,-r*.06);c.lineTo(r*.5,-r*.06);c.quadraticCurveTo(r*.3,r*.2,r*.42,r*1.0);c.closePath();c.fill();c.stroke();
    c.fillStyle=grd;c.beginPath();c.moveTo(-r*1.12,-r*.02);c.quadraticCurveTo(-r*.9,-r*1.1,0,-r*1.42);c.quadraticCurveTo(r*.9,-r*1.1,r*1.12,-r*.02);
    c.quadraticCurveTo(0,-r*.3,-r*1.12,-r*.02);c.closePath();c.fill();c.stroke();
    c.fillStyle=rgba('#ffffff',.8);for(const [px,py,rr] of [[-r*.56,-r*.5,r*.16],[-r*.06,-r*.86,r*.2],[r*.5,-r*.44,r*.14],[r*.16,-r*.34,r*.1]]){c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();}
    // 왕관
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(-r*.28,-r*1.34);c.lineTo(-r*.32,-r*1.72);c.lineTo(-r*.1,-r*1.5);c.lineTo(r*.04,-r*1.84);c.lineTo(r*.2,-r*1.5);c.lineTo(r*.38,-r*1.72);c.lineTo(r*.3,-r*1.34);c.closePath();c.fill();c.stroke();
    ey=r*.32;er=r*.22;ex1=-r*.22;ex2=r*.24;break;}
   case 14: { // 심장 파수꾼 (화염)
    const wav=Math.sin(t*8)*r*.1;
    c.fillStyle=grd;c.beginPath();c.moveTo(0,-r*1.3);
    c.quadraticCurveTo(r*.5,-r*.7,r*.9+wav,r*.1);c.quadraticCurveTo(r*.86,r*.86,0,r*1.0);
    c.quadraticCurveTo(-r*.86,r*.86,-r*.9-wav,r*.1);c.quadraticCurveTo(-r*.5,-r*.7,0,-r*1.3);c.closePath();c.fill();c.stroke();
    c.fillStyle=rgba('#ffd166',.5);drawGlow(c,0,r*.2,r*1.1,'#ff6a4a',.6);
    // 불꽃 심장
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(0,-r*.16);c.quadraticCurveTo(r*.34,-r*.5,r*.42,r*.06);c.quadraticCurveTo(r*.3,r*.5,0,r*.34);c.quadraticCurveTo(-r*.3,r*.5,-r*.42,r*.06);c.quadraticCurveTo(-r*.34,-r*.5,0,-r*.16);c.closePath();c.fill();
    c.fillStyle=grd;c.beginPath();c.ellipse(0,-r*.1,r*.6,r*.6,0,Math.PI,TAU);c.fill();
    // 뿔
    c.fillStyle='#ffe08a';c.strokeStyle=ink;c.lineWidth=1.8;
    for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.64,-r*.62);c.quadraticCurveTo(s*r*1.2,-r*1.1,s*r*.9,-r*1.46);c.quadraticCurveTo(s*r*.6,-r*.96,s*r*.3,-r*.7);c.closePath();c.fill();c.stroke();}
    ey=-r*.14;er=r*.26;break;}
  }
  // 얼굴
  if(shape===7||shape===8)this.eyes(c,ex1,null,ey,er,t,o.angry,o.look||0,0);
  else this.eyes(c,ex1,ex2,ey,er,t,o.angry,o.look||0,((shape===15||(shape<12&&idx%3===1)))?2:0);
  // 공통 발광 입 / 입
  if(shape!==7&&shape!==8&&shape!==12){
   c.strokeStyle=ink;c.lineWidth=Math.max(1.6,r*.09);c.beginPath();
   if(o.angry)c.arc(0,r*.42,r*.2,Math.PI*1.1,Math.PI*1.9);else c.arc(0,r*.3,r*.18,.15*Math.PI,.85*Math.PI);
   c.stroke();}
  // 3단 진화: 황금 광륜 + 왕관별
  if(st>=3){c.save();c.globalCompositeOperation='lighter';c.strokeStyle=rgba('#ffd166',.85);c.lineWidth=Math.max(1.6,r*.08);
   c.beginPath();c.arc(0,-r*.1,r*1.62,t*.9,t*.9+Math.PI*1.45);c.stroke();
   for(let i=0;i<7;i++){const a=t*.9+i*TAU/7+1.1;c.beginPath();c.moveTo(Math.cos(a)*r*1.62,Math.sin(a)*r*1.62-r*.1);
    c.lineTo(Math.cos(a)*r*1.95,Math.sin(a)*r*1.95-r*.1);c.stroke();}
   c.restore();
   drawGlow(c,0,-r*.1,r*1.9,'#ffd166',.3);
   starPath(c,0,-r*1.58+Math.sin(t*3)*r*.08,r*.28,r*.12,t);c.fillStyle='#ffe08a';c.fill();}
  c.restore();
 },

 /* ---------- 보스 (거대 추상 수호 정령 + 결계 룬) ---------- */
 runeCircle(c,x,y,rx,ry,col,alpha,rot,phase){
  c.save();c.globalCompositeOperation='lighter';c.globalAlpha=alpha;
  c.strokeStyle=col;c.lineWidth=2.4;c.setLineDash([16,10]);c.lineDashOffset=-rot*30;
  c.beginPath();c.ellipse(x,y,rx,ry,0,0,TAU);c.stroke();c.setLineDash([]);
  c.lineWidth=1.4;c.beginPath();c.ellipse(x,y,rx*.72,ry*.72,0,0,TAU);c.stroke();
  c.beginPath();c.ellipse(x,y,rx*1.16,ry*1.16,0,0,TAU);c.stroke();
  // 룬 글리프 8개
  const n=8;for(let i=0;i<n;i++){const a=rot+i/n*TAU;const gx=x+Math.cos(a)*rx*.88,gy=y+Math.sin(a)*ry*.88;
   c.save();c.translate(gx,gy);c.rotate(a+rot);c.strokeStyle=col;c.lineWidth=1.8;
   switch(i%4){case 0:c.beginPath();c.moveTo(-5,4);c.lineTo(0,-6);c.lineTo(5,4);c.closePath();c.stroke();break;
    case 1:c.beginPath();c.arc(0,0,4.5,0,TAU);c.stroke();break;
    case 2:c.beginPath();c.moveTo(-5,-4);c.lineTo(4,0);c.lineTo(-5,4);c.stroke();break;
    case 3:c.beginPath();c.moveTo(-4,-5);c.lineTo(4,-1);c.lineTo(-4,3);c.lineTo(4,6);c.stroke();break;}
   c.restore();}
  c.restore();
 },
 boss(c,x,y,o){o=o||{};const r=o.r||52,bk=o.bossKind||0,ph=o.phase||1;
  const t=animT;
  // 지면 결계 룬
  const col=o.aura||CFG.palette.accent;
  this.runeCircle(c,x,y+r*.86,r*2.5,r*.78,ph>=3?'#ff6a6a':col,.5+.12*Math.sin(t*3),t*(.4+ph*.18),ph);
  // 오라
  drawGlow(c,x,y,r*2.7,r*2.7>0?col:col,.34+.08*Math.sin(t*3));
  drawGlow(c,x,y,r*1.5,'#fff3dc',.16);
  // 보스 몸체: 정령 형태 재사용 + 색/형태 매핑
  const map=[
   {idx:10,shape:10,col:'#6f9a5f',col2:'#d9e8a8'}, // 묵례 고목 수호자
   {idx:1,shape:12,col:'#3f9a9a',col2:'#a8e6e0'},  // 물안개 대왕개구리
   {idx:2,shape:13,col:'#c65b8f',col2:'#ffd1e3'},  // 홍갓 버섯 여왕
   {idx:4,shape:14,col:'#e0603a',col2:'#ffd9a8'},  // 타오 심장 파수꾼
   {idx:11,shape:15,col:'#4a7ad8',col2:'#ffd1e3'}  // 무지 달빛 무지개용
  ][clamp(bk,0,4)];
  c.save();c.translate(x,y);
  const pulse=1+Math.sin(t*3)*.025;c.scale(pulse*xf(o.face),pulse);
  const fl=o.flash>.0?1:0;
  this.spirit(c,0,0,{idx:map.idx,shape:map.shape,stage:3,r,face:1,col:fl?'#ffffff':map.col,col2:map.col2,
   hurt:o.hurt>0?1:0,angry:true,t,glow:false,ribbons:3,bob:r*.03,auraA:0,phase:ph});
  // 갑옷/왕관 장식 겹
  if(bk===0){ // 이끼 왕관 + 이름 새긴 판
   c.fillStyle=rgba(map.col2,.7);for(const [px,py] of [[-r*.5,-r*1.05],[r*.46,-r*1.0],[0,-r*1.5],[r*.74,-r*.6]]){c.beginPath();c.arc(px,py,r*.14,0,TAU);c.fill();}
  }else if(bk>=1){ // 왕관
   c.fillStyle='#ffd166';c.strokeStyle='rgba(12,8,24,.85)';c.lineWidth=2;
   c.beginPath();c.moveTo(-r*.36,-r*1.38);c.lineTo(-r*.4,-r*1.78);c.lineTo(-r*.14,-r*1.55);c.lineTo(0,-r*1.92);c.lineTo(r*.14,-r*1.55);c.lineTo(r*.4,-r*1.78);c.lineTo(r*.36,-r*1.38);c.closePath();c.fill();c.stroke();
   c.fillStyle='#e85d75';c.beginPath();c.arc(0,-r*1.56,r*.08,0,TAU);c.fill();}
  // 페이즈 2+ 균열
  if(ph>=2){c.strokeStyle='rgba(255,80,80,.9)';c.lineWidth=2.4;c.beginPath();
   let px=-r*.5,py=-r*.2;c.moveTo(px,py);for(let i=0;i<5;i++){px+=r*.22;py+=r*.26*(i%2?-.5:1);c.lineTo(px,py);}c.stroke();}
  c.restore();
 },

 /* ---------- 메뉴 장면 (황혼 사당) ---------- */
 menuScene(c){
  const t=animT;
  this.background(c,0,P_MENU.x,t);
  // 사당 + 도리이 + 여우
  this.shrine(c,P_MENU.shrineX,H*.7,.86,t);
  this.torii(c,P_MENU.toriiX,H*.735,.9,'#c8403a',1);
  // 호롱 (황혼 여우)
  this.fox(c,P_MENU.foxX,P_MENU.foxY,1.05,1,t);
  // 윤슬
  this.shadow(c,P_MENU.x,P_MENU.y+26,24,.3);
  this.hero(c,P_MENU.x,P_MENU.y,{r:21,face:1,walk:t*2,moving:false,cloth:'#26325e',cloth2:'#e85d75'});
  drawGlow(c,P_MENU.foxX,P_MENU.foxY-4,44,'#ffb347',.5);
 },
 /* 호롱: 황혼 여우 (아군 길잡이 · 꼬리 끝 등불) */
 fox(c,x,y,s,f,t){
  c.save();c.translate(x,y);c.scale(f*(s||1),s||1);
  c.lineJoin='round';c.lineCap='round';
  const ink='rgba(14,8,22,.86)';
  // 꼬리 3개 (리본 + 불꽃 끝)
  for(let i=0;i<3;i++){const a=Math.PI*(1.06+i*.12)+Math.sin(t*2.4+i)*.08;
   this.ribbon(c,-14,-2,a,42+i*9,12,t*3.6+i*1.4,'#e07b39','#ffd9a8',11);
   const ex=-14+Math.cos(a)*(42+i*9),ey=-2+Math.sin(a)*(42+i*9);
   drawGlow(c,ex,ey,14,'#ffb347',.7);}
  // 몸
  const g=c.createLinearGradient(0,-30,0,26);g.addColorStop(0,'#ffb56b');g.addColorStop(.55,'#e07b39');g.addColorStop(1,'#a84a22');
  c.fillStyle=g;c.strokeStyle=ink;c.lineWidth=3;
  c.beginPath();c.ellipse(0,4,26,22,0,0,TAU);c.fill();c.stroke();
  // 머리
  c.beginPath();c.ellipse(15,-18,15,13,0,0,TAU);c.fill();c.stroke();
  // 귀
  for(const s2 of[-1,1]){c.beginPath();c.moveTo(6+s2*4,-28);c.lineTo(4+s2*10,-48);c.lineTo(18+s2*2,-32);c.closePath();c.fill();c.stroke();}
  // 주둥이
  c.fillStyle='#ffe7c8';c.beginPath();c.moveTo(26,-16);c.lineTo(44,-11);c.lineTo(26,-4);c.closePath();c.fill();c.stroke();
  c.fillStyle=ink;c.beginPath();c.arc(43,-11,2.6,0,TAU);c.fill();
  // 눈 (게으른 여우 눈)
  c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=1.6;c.beginPath();c.ellipse(18,-22,5,4.4,0,0,TAU);c.fill();c.stroke();
  c.fillStyle=ink;c.beginPath();c.arc(19.4,-22,2.2,0,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(20,-23,1,0,TAU);c.fill();
  c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.moveTo(12,-27);c.lineTo(24,-25.6);c.stroke();
  // 가슴 불꽃 무늬
  drawGlow(c,2,2,20,'#ffb347',.55);
  c.fillStyle=rgba('#fff3c4',.85);c.beginPath();c.arc(2,2,4.4,0,TAU);c.fill();
  c.restore();
 }
};
const P_MENU={x:0,foxX:0,foxY:0,shrineX:0,toriiX:0};
function xf(f){return f||1;}
function mix3(c1,c2,t){return mix(c1,c2,t);}

/* 거대 버섯 실루엣 (버섯 회랑 배경용) */
GameSprites.bigMushroom=function(c,x,baseY,s,Z){
 c.save();c.translate(x,baseY);c.scale(s,s);const ink='rgba(8,5,16,.7)';
 const col=mix(Z.mid,'#5a2466',.5),col2=mix(Z.accent,'#ffffff',.25);
 c.fillStyle=mix(col,'#000000',.25);c.strokeStyle=ink;c.lineWidth=2.5;
 c.beginPath();c.moveTo(-16,0);c.quadraticCurveTo(-9,-60,-11,-118);c.lineTo(11,-118);c.quadraticCurveTo(9,-60,16,0);c.closePath();c.fill();c.stroke();
 const g=c.createLinearGradient(0,-118,0,-190);g.addColorStop(0,col);g.addColorStop(1,mix(col2,'#000000',.25));
 c.fillStyle=g;c.beginPath();c.moveTo(-92,-112);c.quadraticCurveTo(-70,-196,0,-200);c.quadraticCurveTo(70,-196,92,-112);c.quadraticCurveTo(0,-130,-92,-112);c.closePath();c.fill();c.stroke();
 c.fillStyle=rgba(col2,.55);
 for(const [px,py,rr] of [[-48,-146,11],[-14,-172,14],[36,-158,10],[64,-130,7],[-70,-124,6]]){c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();}
 c.restore();
 drawGlow(c,x,baseY-150*s,60*s,Z.accent,.25);
};
/* ================= 서사: 「황혼 여우 사당과 열두 등불의 노래」 ================= */
const WHO={
 narrator:{name:'',narr:true},
 yunseul:{name:'윤슬'}, horyong:{name:'호롱 · 황혼 여우'}, yeoul:{name:'여울 · 스승'},
 mukrye:{name:'묵례 · 고목 수호자'}, mulan:{name:'물안개 · 안개 대왕개구리'},
 honggat:{name:'홍갓 · 버섯 여왕'}, tao:{name:'타오 · 심장 파수꾼'}, muji:{name:'무지 · 달빛 무지개용'}
};
const STORY_META={
 prologue:{label:'서막 · 꺼져 가는 등불'},
 ch0_in:{label:'제1장 · 이끼 둥지'}, ch0_boss:{label:'제1장 · 묵례, 고목 수호자'}, ch0_clear:{label:'제1장 · 첫 번째 등불'},
 ch1_in:{label:'제2장 · 안개 연못'}, ch1_boss:{label:'제2장 · 물안개, 안개 대왕개구리'}, ch1_clear:{label:'제2장 · 두 번째 등불'},
 ch2_in:{label:'제3장 · 버섯 회랑'}, ch2_boss:{label:'제3장 · 홍갓, 버섯 여왕'}, ch2_clear:{label:'제3장 · 세 번째 등불'},
 ch3_in:{label:'제4장 · 고목 심장'}, ch3_boss:{label:'제4장 · 타오, 심장 파수꾼'}, ch3_clear:{label:'제4장 · 네 번째 등불'},
 ch4_in:{label:'제5장 · 달빛 둥지'}, ch4_boss:{label:'제5장 · 무지, 달빛 무지개용'}, ch4_clear:{label:'제5장 · 열두 번째 등불'},
 ending:{label:'종장 · 열두 등불의 노래'}, epilogue:{label:'후일담 · 다시 황혼이 내리면'}
};
const L=(bg,who,emo,text)=>({bg,who,emo,text});
const STORY={
 prologue:[
  L('shrine','narrator','calm','해가 지고 황혼이 숲에 내려앉는 시간. 사람들의 기억이 흩어질 때마다, 정령의 숲은 한 겹씩 얼어붙었다.'),
  L('shrine','narrator','calm','오늘 밤, 마지막 사당의 열두 등불 중 열하나가 하나둘 스러지고— 사당의 어린 지기 윤슬 곁에는 단 한 개의 불꽃만 남아 있었다.'),
  L('shrine','yunseul','sad','스승님…… 여울 스승님, 어디로 가신 거예요. 등불이 꺼져 가는데, 저 혼자 어떻게…'),
  L('shrine','horyong','calm','그 불꽃… 여울의 것이구나. 아직 꺼지지 않았어.'),
  L('shrine','yunseul','shock','당신은…? 꼬리에 불이 붙은 여우? 저를 부르는 목소리가 들려요!'),
  L('shrine','horyong','mischief','나는 호롱. 이 사당을 백 년 넘게 지켜 온 황혼 여우지. 등불이 모두 꺼지면 나도, 이 숲도 흩어져 버려.'),
  L('shrine','horyong','calm','여울은 마지막 불씨를 지키려고 제 몸을 등불에 담았어. 기억을 잃은 다섯 수호 정령을 정화하면, 그 길이 다시 보일 거야.'),
  L('shrine','yunseul','resolve','다섯 수호 정령을 정화하고, 열두 등불을 다시 밝히는 거군요. 스승님이 남긴 불꽃으로— 제가 가겠어요.'),
  L('shrine','horyong','smile','좋아. 정령의 작은 전설을 하나씩 다시 써 내려가는 거야. 그 노래가 이 숲을 다시 깨우지.')],
 ch0_in:[
  L('ch0','narrator','calm','첫 구역, 이끼 둥지. 발끝마다 이끼가 이름을 삼키고, 지워진 글자처럼 안개가 낮게 깔렸다.'),
  L('ch0','yunseul','calm','발자국이 이끼에 지워지고 있어요. 누가 지나간 길인지도 모르겠어요.'),
  L('ch0','horyong','calm','이 구역의 수호 정령은 묵례, 고목 수호자야. 잊힌 이름들을 삼킨 채 굳어 버렸지. 정령을 모아 힘을 키워— 그를 정화하자.'),
  L('ch0','yunseul','resolve','네! 먼저 이름을 기억하는 정령들과 친해져 볼게요.')],
 ch0_boss:[
  L('ch0','narrator','calm','이끼가 깊어지는 곳에서, 거대한 고목이 느리게 몸을 일으켰다. 몸통 가득 새겨진 이름들이 붉게 번쩍였다.'),
  L('ch0','mukrye','corrupt','…잊지 않으려고… 하나도, 하나도… 내 몸에 새겼어. 이 이름들이 사라지면… 누가 그들을 기억하지?'),
  L('ch0','yunseul','sad','묵례 님… 그 이름들, 하나도 잃지 않으려고 혼자 다 지고 계셨던 거예요?'),
  L('ch0','horyong','resolve','타락한 게 아니야. 너무 많이 지고 있었을 뿐. 윤슬, 그대로 베면 안 돼 — 정화해야 해.')],
 ch0_clear:[
  L('ch0','yunseul','cry','묵례 님, 이제 혼자 지지 않아도 돼요. 이 이름들은 제 등불이 같이 기억할게요.'),
  L('ch0','mukrye','cry','…따뜻하구나. 오랜만에… 이름이, 다시 도드라 보인다….'),
  L('ch0','narrator','calm','이끼가 걷히고, 고목의 몸에 새겨진 이름들이 작은 불빛이 되어 등불로 돌아갔다. 첫 번째 등불이 황혼빛으로 피어났다.')],
 ch1_in:[
  L('ch1','narrator','calm','두 번째 구역, 안개 연못. 물 위에 잠긴 달이 일렁이고, 안개 속에서 잘게 쪼개진 노래가 들려왔다.'),
  L('ch1','yunseul','calm','노래… 소리인데 가사가 없어요. 누군가 삼켜 버린 것 같아요.'),
  L('ch1','horyong','calm','물안개, 안개 대왕개구리. 이 연못의 자장가를 모조리 삼켜 버렸지. 그 노래가 없으면 잠 못 이루는 이들이 많아.'),
  L('ch1','yunseul','sad','자장가를 삼켜 가두고 있었군요… 정화해서 꼭 돌려줘야 해요.')],
 ch1_boss:[
  L('ch1','narrator','calm','안개가 벽처럼 갈라지고, 연꽃 왕관을 쓴 거대한 개구리가 물 밖으로 넘실넘실 걸어 나왔다.'),
  L('ch1','mulan','corrupt','크르릉… 노래를 삼켜 두면… 노래가 사라지지 않아. 뱉으면… 다 잊혀 버릴 텐데…'),
  L('ch1','yunseul','calm','노래는 삼키면 사라지지 않아요. 누가 다시 불러 주면, 어디든 흘러가요.'),
  L('ch1','horyong','resolve','말보다 빠른 건 베기 한 번이야, 윤슬! 단, 가운데만 노려. 정화의 불빛을 실어서!')],
 ch1_clear:[
  L('ch1','yunseul','smile','자장가, 이렇게 부르는 거예요. — 작은 배에 달을 싣고, 잠이 오는 헤이야—'),
  L('ch1','mulan','cry','…아, 아아… 그 노래다…. 내 배 속에만 두려고 해서… 미안했어….'),
  L('ch1','narrator','calm','삼켜졌던 노래가 안개 위로 풀려나고, 둘째 등불이 물결처럼 번지는 황혼빛을 밝혔다.')],
 ch2_in:[
  L('ch2','narrator','calm','세 번째 구역, 버섯 회랑. 제각각 빛나는 버섯 갓 아래로, 흩어진 기억의 포자가 눈송이처럼 떠다녔다.'),
  L('ch2','horyong','calm','홍갓, 버섯 여왕. 흩어진 기억을 포자로 붙들어 두느라 이 회랑을 포자 구름에 묶어 버렸어.'),
  L('ch2','yunseul','shock','저 포자 하나하나가… 누군가의 기억이에요?'),
  L('ch2','horyong','calm','그래. 하나하나 붙들고 있었던 거야. 너무 세게 흔들면 다 흩어지지. 정령들과 함께 조심조심 걷자.')],
 ch2_boss:[
  L('ch2','narrator','calm','회랑의 끝, 포자 구름이 우뚝 솟아 거대한 버섯 갓으로 펼쳐졌다. 그 밑에서 홍갓이 조용히 내려다보았다.'),
  L('ch2','honggat','corrupt','흩어지면… 다 사라지는 줄 알았어. 그런데 이 포자들을… 놓을 수가 없어. 놓으면 내가 텅 비어 버릴 거야.'),
  L('ch2','yunseul','sad','여왕님은 텅 빈 게 아니에요. 이 기억들을 다 품고 계셨잖아요.'),
  L('ch2','horyong','resolve','몸은 비워야 새 기억이 들어와. 정화의 불빛으로 그 포자들을 등불에 옮겨 담자!')],
 ch2_clear:[
  L('ch2','yunseul','smile','흩어져도 다 사라지지 않아요. 다시 이어지면 돼요. 이리 와요, 다 함께…'),
  L('ch2','honggat','cry','…아아. 포자들이… 등불 속에서 별처럼 빛나고 있어. 이제… 내려놓아도 되겠구나.'),
  L('ch2','narrator','calm','회랑을 덮고 있던 포자 구름이 걷히고, 셋째 등불이 작은 별들을 품은 채 타올랐다.')],
 ch3_in:[
  L('ch3','narrator','calm','네 번째 구역, 고목 심장. 숲에서 가장 오래된 나무의 속이 텅 비어 있고, 그 안에서 작은 불씨 하나가 추위에 떨고 있었다.'),
  L('ch3','yunseul','shock','이 불빛… 스승님의 불빛이에요! 스승님이 저기 계세요!'),
  L('ch3','horyong','sad','타오, 심장 파수꾼. 여울이 저 불씨를 지키다 기억을 다 태웠어. 이제는 그 불씨마저 얼지 않게 가둬 두고 있어.'),
  L('ch3','yunseul','resolve','꼭 찾을게요. 스승님이 지켜 온 불씨를, 제가 이어받아야 해요.')],
 ch3_boss:[
  L('ch3','narrator','calm','얼어붙은 불꽃이 갑옷처럼 부풀어 올라, 거대한 심장 파수꾼이 길을 막아섰다.'),
  L('ch3','tao','corrupt','건드리지 마라…! 이 불씨는… 그 사람이 마지막으로 남긴 거야. 꺼지면… 다시는 못 만나…'),
  L('ch3','yunseul','cry','스승님은 불을 꺼지게 두지 않아요. 제가 바로 그 불꽃을 이어받으러 왔어요!'),
  L('ch3','horyong','resolve','타오, 네가 막는 건 불이 아니라 여울의 길이야. 비켜 줘, 윤슬이 그 길을 이어받겠다고!')],
 ch3_clear:[
  L('ch3','narrator','calm','얼음이 갈라지며, 불씨 속에서 여울의 다정한 목소리가 물결처럼 흘러나왔다.'),
  L('ch3','yeoul','smile','윤슬아… 잘 컸구나. 너의 등불이 나보다 밝아. 남은 길은… 네가 이어 가렴.'),
  L('ch3','yunseul','cry','스승님…! 저… 다 따라올게요. 마지막 등불까지, 꼭 밝힐게요.'),
  L('ch3','narrator','calm','타오가 조용히 무릎을 꿇고 불씨를 내려놓았다. 넷째 등불이 숲 전체의 눈을 녹이며 타올랐다.')],
 ch4_in:[
  L('ch4','narrator','calm','마지막 구역, 달빛 둥지. 하늘에 두 개의 달이 떠 있고, 그 사이로 거대한 용의 그림자가 별자리처럼 감겨 있었다.'),
  L('ch4','horyong','calm','무지, 달빛 무지개용. 열두 등불의 노래를 등에 지고 도망친 녀석이야.'),
  L('ch4','yunseul','calm','노래를 지고 도망갔다구요? 왜요?'),
  L('ch4','horyong','sad','노래를 숲에 돌려주면, 자기는 다시 하늘로 가지 못해. 무지는 그게 두려운 거야. …이제 너에게 맡길게, 윤슬.')],
 ch4_boss:[
  L('ch4','narrator','calm','달빛이 일그러지며, 무지개 갈기를 휘날리는 거대한 용이 밤하늘에서 내려앉았다. 등 위에는 열두 겹의 노래가 빛나고 있었다.'),
  L('ch4','muji','corrupt','이 노래를 돌려주면… 나는 다시 하늘로 갈 수 없어. 열두 등불이 내 등을 무겁게 짓눌러 왔단다…!'),
  L('ch4','yunseul','resolve','노래는 혼자 지는 짐이 아니에요, 무지 님. 숲의 모두가 나눠 들게요.'),
  L('ch4','horyong','resolve','같이 날 하늘도 있어! 윤슬, 마지막 등불을 밝혀 — 열두 빛깔을 한 번에!')],
 ch4_clear:[
  L('ch4','muji','cry','…아아. 내려놓으니… 날개가 이렇게 가볍구나. 노래가… 숲으로, 하늘로, 다시 퍼져 나간다…'),
  L('ch4','yeoul','smile','열두 등불이 모두 다시 노래하는구나. 윤슬아, 이제 이 사당은 네가 지켜 다오.'),
  L('ch4','yunseul','resolve','네, 스승님. 다음 황혼이 와도— 제가 이 등불들을 지킬게요.'),
  L('ch4','narrator','calm','열두 번째 등불이 꺼진 자리에서, 열두 빛깔의 노래가 숲을 가로질러 밤하늘에 별자리가 되었다.')],
 ending:[
  L('ending','narrator','calm','얼어붙었던 숲에 봄바람이 돌아왔다. 멈춰 있던 시냇물이 노래를 흥얼거리기 시작했다.'),
  L('ending','yunseul','smile','호롱아, 들려? 열두 등불이 노래하고 있어. 숲이 다시 숨을 쉬는 게 느껴져.'),
  L('ending','horyong','smile','여울이 지켜 주던 사당이 이제 너의 사당이야. 내 꼬리 불꽃도… 오늘따라 유난히 따뜻하네.'),
  L('ending','narrator','calm','스승 여울은 등불 속에 작은 편지를 남겼다. — 「윤슬아, 너의 불꽃은 나보다 밝구나.」'),
  L('ending','yunseul','happy','다음 황혼도, 그다음 황혼도— 이 등불들 켜 두고 기다릴게요. 스승님이 돌아오실 때까지.')],
 epilogue:[
  L('epilogue','narrator','calm','그날 이후, 사당의 벽면에는 열두 정령의 작은 전설이 한 권의 책으로 엮였다.'),
  L('epilogue','narrator','calm','이끼정령의 전설은 사당 뜰에서, 물방울령의 전설은 연못가에서, 무지개용의 전설은 밤하늘에서— 아이들은 그 이야기를 노래처럼 외웠다.'),
  L('epilogue','yunseul','smile','호롱아, 오늘도 황혼이 내리는데… 한 줄만 더 써 볼까? 열두 등불의 노래, 제목은… 「황혼 여우 사당과 열두 등불의 노래」.'),
  L('epilogue','horyong','smile','…멋진 제목이네. 자, 그럼 첫 번째 이야기를 다시 시작해 볼까? 다음 밤의 불꽃을 위해.')]
};
function allCutsOf(keys){const out=[];for(const k of keys){const arr=STORY[k];if(!arr)continue;for(const cut of arr)out.push(Object.assign({key:k},cut));}return out;}
/* ---------- 스토리 컷신 일러스트 배경 / 프레임 / 초상화 ---------- */
let _storyT = 0;
function drawStoryFrame(c,W,H,cut,t){
 const bg=cut.bg||'shrine';
 drawStoryBG(c,W,H,bg,t);
 // 등장인물 초상
 const s=Math.min(W/430,H/430)*1.02;
 const px=W*0.5, py=H*0.455;
 // 무대 조명
 c.save();c.globalCompositeOperation='lighter';
 const sg=c.createRadialGradient(px,py,10,px,py,Math.max(W,H)*.55);sg.addColorStop(0,'rgba(255,190,110,.22)');sg.addColorStop(1,'rgba(255,190,110,0)');
 c.fillStyle=sg;c.fillRect(0,0,W,H);c.restore();
 drawPortrait(c,cut.who,cut.emo,px,py,s,t);
 // 컷 전환 먹번짐 (첫 0.45초)
 const k=clamp(_storyT/0.45,0,1);
 if(k<1){c.save();c.globalAlpha=(1-k)*.9;c.fillStyle='#07050f';c.fillRect(0,0,W,H);
  for(let i=0;i<5;i++)drawBlot(c,W*(.2*i+.1),H*(.25+.13*(i%3)),(1-k)*H*.9,'#07050f',1,i%4);c.restore();}
 // 비네트 + 한지
 c.save();c.globalCompositeOperation='source-over';
 const vg=c.createRadialGradient(W/2,H*.45,Math.min(W,H)*.34,W/2,H*.5,Math.max(W,H)*.72);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(4,2,12,.62)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 c.restore();
}
function drawStoryBG(c,W,H,bg,t){
 const GS=GameSprites;
 const special=(bg==='ending'||bg==='epilogue'), shr=(bg==='shrine');
 const zi=special||shr?0:clamp(parseInt(bg.slice(2),10)||0,0,4);
 const Z=GS.ZONES[zi];
 let sky=Z.sky, moon=Z.moon, moonX=Z.moonX, moonY=Z.moonY;
 if(shr){sky=['#100a2c','#311a58','#7a3a78','#f0a05a'];moon='#ffd9a8';}
 if(bg==='ending'){sky=['#1a1245','#4f2668','#c05a7a','#ffcf8a'];moon='#ffe2b0';}
 if(bg==='epilogue'){sky=['#24205e','#7a4a8a','#e08a8a','#ffe0a0'];moon='#fff0c8';}
 const skyG=c.createLinearGradient(0,0,0,H);
 skyG.addColorStop(0,sky[0]);skyG.addColorStop(.38,sky[1]);skyG.addColorStop(.7,sky[2]);skyG.addColorStop(.9,sky[3]);skyG.addColorStop(1,sky[3]);
 c.fillStyle=skyG;c.fillRect(0,0,W,H);
 const rnd=seeded(2000+zi*11);
 for(let i=0;i<9;i++){const bx=rnd()*W,by=rnd()*H*.6,br=70+rnd()*150;
  c.save();c.globalAlpha=.34+rnd()*.24;c.drawImage(blotSprite(sky[1+(i%3)],zi+i),bx-br,by-br,br*2,br*2);c.restore();}
 // 별
 if(!special||bg==='ending'){for(let i=0;i<70;i++){const sx=rnd()*W,sy=rnd()*H*.5,tw=.4+.6*Math.abs(Math.sin(t*1.4+i*1.9));
  c.fillStyle=rgba(Z.star,.25+.55*tw);c.beginPath();c.arc(sx,sy,.5+rnd()*1.4,0,TAU);c.fill();}}
 GS.constellation(c,Z.constellation,W*.24,H*.15,.9,Z.star,.34);
 // 달/해
 const mx=W*moonX,my=H*moonY;
 c.save();c.globalCompositeOperation='lighter';c.drawImage(glowSprite(moon),mx-H*.36,my-H*.36,H*.72,H*.72);c.restore();
 c.fillStyle=moon;c.beginPath();c.arc(mx,my,H*.07,0,TAU);c.fill();
 if(zi===4&&!special){c.fillStyle=rgba(sky[0],.82);c.beginPath();c.arc(mx+H*.03,my-H*.01,H*.066,0,TAU);c.fill();}
 // 능선
 GS.ridge(c,H*.72,60,.012,3+zi,mix(sky[2],'#000000',.42),W,H);
 GS.treeLine(c,H*.78,W,mix(Z.mid,sky[2],.1),41+zi*3,60);
 // 구역 실루엣
 const baseY=H*.9;
 if(shr||special){GS.shrine(c,W*.72,baseY,.82,t);GS.sacredTree(c,W*.16,baseY,.8,mix(Z.mid,'#000000',.2),Z.accent2,t);GS.torii(c,W*.44,baseY,.7,Z.torii,1);}
 else if(zi===0){GS.sacredTree(c,W*.18,baseY,.86,mix(Z.mid,'#000000',.15),Z.accent2,t);GS.torii(c,W*.68,baseY,.7,Z.torii,1);}
 else if(zi===1){GS.sacredTree(c,W*.84,baseY,.74,mix(Z.mid,'#000000',.15),Z.accent2,t);
  const wg=c.createLinearGradient(0,H*.76,0,H);wg.addColorStop(0,rgba(sky[3],.55));wg.addColorStop(1,rgba(Z.ground[1],.9));
  c.fillStyle=wg;c.fillRect(0,H*.78,W,H*.22);}
 else if(zi===2){GS.bigMushroom(c,W*.16,baseY,.92,Z);GS.bigMushroom(c,W*.86,baseY,.72,Z);GS.bigMushroom(c,W*.55,baseY,.42,Z);}
 else if(zi===3){GS.sacredTree(c,W*.5,baseY,1.25,mix(Z.mid,'#2a0c0c',.3),Z.accent2,t);}
 else {GS.sacredTree(c,W*.18,baseY,.8,mix(Z.mid,'#000000',.15),Z.accent2,t);
  // 밤하늘의 용 그림자
  c.save();c.strokeStyle=rgba(Z.accent2,.3);c.lineWidth=2;c.beginPath();
  for(let i=0;i<=40;i++){const a=i/40*Math.PI*2.2;const px=W*.62+Math.cos(a)*(W*.22)*(i/40+0.3),py=H*.28+Math.sin(a*1.6)*(H*.08)+i*H*.004;c.lineTo(px,py);}c.stroke();c.restore();}
 // 지면
 const gg=c.createLinearGradient(0,H*.86,0,H);gg.addColorStop(0,Z.ground[0]);gg.addColorStop(1,Z.ground[1]);
 c.fillStyle=gg;c.fillRect(0,H*.86,W,H*.14);
 // 등불 석등
 GS.stoneLantern(c,W*.08,H*.92,.55,t,Z.lanternGlow);GS.stoneLantern(c,W*.93,H*.92,.5,t,Z.lanternGlow);
 // 반딧불/꽃잎
 for(let i=0;i<16;i++){const bx=rnd()*W,by=H*(.3+rnd()*.6),ph=rnd()*6.28,sp=.3+rnd()*.6;
  const px=((bx+Math.sin(t*sp+ph)*26)%W+W)%W,py=by+Math.cos(t*sp*.7+ph*1.3)*16;
  drawGlow(c,px,py,5+1.5*Math.sin(t*2+ph),Z.firefly,.3+.4*Math.abs(Math.sin(t*1.5+ph)));}
 for(let i=0;i<10;i++){const bx=((rnd()*W+t*(12+rnd()*20))%(W+30)+W+30)%(W+30)-15,by=(rnd()*H*.8+t*8)%(H*.85);
  c.save();c.translate(bx,by);c.rotate(t+i);c.fillStyle=rgba(Z.petal,.5);c.beginPath();c.ellipse(0,0,4,2,0,0,TAU);c.fill();c.restore();}
 // 빛줄기
 if(zi===3||zi===4||special){c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<3;i++){const bx=W*(.25+i*.25)+Math.sin(t*.3+i)*14;
   const g=c.createLinearGradient(bx,0,bx-30,H*.85);g.addColorStop(0,rgba(Z.accent2,.13));g.addColorStop(1,rgba(Z.accent2,0));
   c.fillStyle=g;c.beginPath();c.moveTo(bx-8,0);c.lineTo(bx+12,0);c.lineTo(bx+70,H*.85);c.lineTo(bx-8,H*.85);c.closePath();c.fill();}
  c.restore();}
 // 한지 섬유
 const pr=seeded(777+zi);
 for(let i=0;i<60;i++){const sx=pr()*W,sy=pr()*H,len=8+pr()*24,an=pr()*TAU;
  c.strokeStyle=`rgba(255,240,215,${.02+pr()*.03})`;c.lineWidth=.7;c.beginPath();c.moveTo(sx,sy);c.lineTo(sx+Math.cos(an)*len,sy+Math.sin(an)*len);c.stroke();}
}

/* ---------- 초상화 ---------- */
function pFace(c,emo,o){
 o=o||{};const ink='rgba(14,8,26,.92)';const EX=o.ex||27,EY=o.ey||4,iris=o.iris||'#a86a2a',MY=o.my||44;
 c.save();c.lineCap='round';c.lineJoin='round';
 // 볼터치
 if(o.blush!==false){c.fillStyle='rgba(255,120,150,.42)';c.beginPath();c.ellipse(-(o.bx||46),(o.by||22),15,9,0,0,TAU);c.fill();c.beginPath();c.ellipse((o.bx||46),(o.by||22),15,9,0,0,TAU);c.fill();}
 // 눈
 const closed=(emo==='smile'||emo==='happy'||emo==='cry');
 if(closed){
  c.strokeStyle=ink;c.lineWidth=5.5;
  for(const s of[-1,1]){c.beginPath();c.arc(s*EX,EY+(emo==='cry'?-4:7),13,emo==='cry'?Math.PI*0.15:Math.PI*1.12,emo==='cry'?Math.PI*0.85:Math.PI*1.88);c.stroke();}
  if(emo==='cry'){c.fillStyle='rgba(150,215,255,.85)';
   for(const s of[-1,1]){c.beginPath();c.moveTo(s*EX-5,EY+2);c.quadraticCurveTo(s*EX-7,EY+34,s*EX-(s>0?2:-2),EY+58);c.quadraticCurveTo(s*EX+7,EY+34,s*EX+5,EY+2);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.7)';c.beginPath();c.arc(s*EX+2,EY+40,2.4,0,TAU);c.fill();c.fillStyle='rgba(150,215,255,.85)';}}
 }else{
  const wide=emo==='shock'?1.3:1, sharp=(emo==='resolve'||emo==='angry');
  for(const s of[-1,1]){
   c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=3.4;
   c.beginPath();c.ellipse(s*EX,EY,14*wide,17*wide,0,0,TAU);c.fill();c.stroke();
   c.fillStyle=emo==='angry'?'#c82a3a':iris;
   const lx=s>0?1.5:-1.5,ly=emo==='sad'?4:0;
   c.beginPath();c.arc(s*EX+lx,EY+ly,7.4*wide,0,TAU);c.fill();
   c.fillStyle=ink;c.beginPath();c.arc(s*EX+lx,EY+ly,3.5*wide,0,TAU);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(s*EX+lx-2,EY+ly-4,2.3,0,TAU);c.fill();
   if(sharp){c.strokeStyle=ink;c.lineWidth=4.5;c.beginPath();c.moveTo(s*EX-s*16,EY-16);c.lineTo(s*EX+s*14,EY-23);c.stroke();}
  }
 }
 // 눈썹
 c.strokeStyle=ink;c.lineWidth=4.6;
 for(const s of[-1,1]){
  let inner=-30,outer=-30;
  if(emo==='sad'||emo==='cry'){inner=-35;outer=-24;}
  else if(emo==='resolve'||emo==='angry'){inner=-23;outer=-36;}
  else if(emo==='shock'){inner=-41;outer=-41;}
  c.beginPath();c.moveTo(s*EX-s*15,EY+inner);c.lineTo(s*EX+s*15,EY+outer);c.stroke();
 }
 // 입
 c.strokeStyle=ink;c.lineWidth=4.2;
 if(emo==='happy'){c.fillStyle='#7a2233';c.beginPath();c.moveTo(-16,MY-4);c.quadraticCurveTo(0,MY+22,16,MY-4);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ff8a9a';c.beginPath();c.ellipse(0,MY+7,8,5,0,0,TAU);c.fill();}
 else if(emo==='smile'){c.beginPath();c.arc(0,MY-4,14,.12*Math.PI,.88*Math.PI);c.stroke();}
 else if(emo==='cry'){c.beginPath();c.moveTo(-13,MY+2);c.quadraticCurveTo(-6,MY-4,0,MY+2);c.quadraticCurveTo(6,MY+8,13,MY+2);c.stroke();}
 else if(emo==='shock'){c.fillStyle='#7a2233';c.beginPath();c.ellipse(0,MY+4,8,11,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='sad'){c.beginPath();c.arc(0,MY+10,11,Math.PI*1.15,Math.PI*1.85);c.stroke();}
 else if(emo==='resolve'){c.beginPath();c.moveTo(-11,MY+2);c.lineTo(11,MY+2);c.stroke();}
 else if(emo==='angry'){c.beginPath();c.moveTo(-13,MY+5);c.lineTo(0,MY-1);c.lineTo(13,MY+5);c.stroke();}
 else if(emo!==null){c.beginPath();c.arc(0,MY-5,11,.15*Math.PI,.85*Math.PI);c.stroke();}
 c.restore();
}
function pBeastEyes(c,emo,EX,EY,ink,iris,angry){
 // 짐승/정령의 기하학 눈
 if(emo==='cry'){for(const s of[-1,1]){c.strokeStyle=ink;c.lineWidth=5;c.beginPath();c.arc(s*EX,EY+4,13,Math.PI*0.15,Math.PI*0.85);c.stroke();
   c.fillStyle='rgba(150,215,255,.85)';c.beginPath();c.moveTo(s*EX-5,EY+10);c.quadraticCurveTo(s*EX-6,EY+40,s*EX,EY+60);c.quadraticCurveTo(s*EX+6,EY+40,s*EX+5,EY+10);c.closePath();c.fill();}
  return;}
 if(emo==='smile'||emo==='happy'){for(const s of[-1,1]){c.strokeStyle=ink;c.lineWidth=5.5;c.beginPath();c.arc(s*EX,EY+6,13,Math.PI*1.12,Math.PI*1.88);c.stroke();}return;}
 const wide=emo==='shock'?1.28:1, slit=(emo==='mischief');
 for(const s of[-1,1]){
  c.fillStyle=emo==='corrupt'?'#ff4a4a':'#fff';c.strokeStyle=ink;c.lineWidth=3.6;
  c.beginPath();c.ellipse(s*EX,EY,15*wide,17*wide,0,0,TAU);c.fill();c.stroke();
  if(slit){c.fillStyle=ink;c.beginPath();c.ellipse(s*EX,EY,4.5,12,0,0,TAU);c.fill();}
  else{c.fillStyle=iris;c.beginPath();c.arc(s*EX,EY+1,7.6*wide,0,TAU);c.fill();
   c.fillStyle=ink;c.beginPath();c.arc(s*EX,EY+1,3.8*wide,0,TAU);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(s*EX-2.5,EY-4,2.4,0,TAU);c.fill();}
  if(angry||emo==='corrupt'||emo==='resolve'){c.strokeStyle=ink;c.lineWidth=4.5;c.beginPath();c.moveTo(s*EX-s*17,EY-15);c.lineTo(s*EX+s*14,EY-24);c.stroke();}
 }
 // 눈썹
 c.strokeStyle=ink;c.lineWidth=4.6;
 for(const s of[-1,1]){let inner=-31,outer=-31;
  if(emo==='sad'){inner=-37;outer=-25;}else if(emo==='resolve'||emo==='corrupt'||angry){inner=-25;outer=-38;}
  c.beginPath();c.moveTo(s*EX-s*16,EY+inner);c.lineTo(s*EX+s*15,EY+outer);c.stroke();}
}
function drawPortrait(c,who,emo,x,y,s,t){
 c.save();c.translate(x,y);c.scale(s,s);
 if(who==='yunseul')pYunseul(c,emo,t);
 else if(who==='horyong')pHoryong(c,emo,t);
 else if(who==='yeoul')pYeoul(c,emo,t);
 else if(who==='mukrye')pMukrye(c,emo,t);
 else if(who==='mulan')pMulan(c,emo,t);
 else if(who==='honggat')pHonggat(c,emo,t);
 else if(who==='tao')pTao(c,emo,t);
 else if(who==='muji')pMuji(c,emo,t);
 else pNarrator(c,t);
 c.restore();
}
const INK='rgba(14,8,26,.92)';
function pYunseul(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 뒤 머리
 c.fillStyle='#2a2350';c.strokeStyle=INK;c.lineWidth=3.4;
 c.beginPath();c.ellipse(0,-8,86,92,0,0,TAU);c.fill();c.stroke();
 // 리본 꼬리
 GameSprites.ribbon(c,-56,-36,Math.PI*.74+Math.sin(t*1.4)*.04,112,20,t*2.4,'#e85d75','#ffd9a8',15);
 GameSprites.ribbon(c,56,-36,Math.PI*.27,104,18,t*2.4+1.2,'#e85d75','#ffd9a8',14);
 // 어깨/하오리
 const g=c.createLinearGradient(0,64,0,230);g.addColorStop(0,'#fffaf0');g.addColorStop(1,'#d6c5ae');
 c.fillStyle=g;c.beginPath();c.moveTo(-122,230);c.quadraticCurveTo(-114,108,-50,82);c.lineTo(50,82);c.quadraticCurveTo(114,108,122,230);c.closePath();c.fill();c.stroke();
 // 붉은 옷깃
 c.strokeStyle='#e85d75';c.lineWidth=15;c.beginPath();c.moveTo(-42,84);c.lineTo(0,166);c.lineTo(42,84);c.stroke();
 c.strokeStyle='rgba(255,217,168,.55)';c.lineWidth=4;c.beginPath();c.moveTo(-42,84);c.lineTo(0,166);c.lineTo(42,84);c.stroke();
 // 목
 c.fillStyle='#f4cba8';c.beginPath();c.roundRect(-17,56,34,34,10);c.fill();c.stroke();
 // 얼굴
 c.fillStyle='#ffe0c2';c.beginPath();c.arc(0,0,62,0,TAU);c.fill();c.stroke();
 pFace(c,emo,{ex:26,ey:4,my:40,iris:'#c27a2a',bx:44,by:22});
 // 앞머리
 c.fillStyle='#2a2350';c.beginPath();
 c.arc(0,-10,66,Math.PI*1.02,Math.PI*2.02);
 c.quadraticCurveTo(66,-18,56,28);c.quadraticCurveTo(48,-12,34,-22);
 c.quadraticCurveTo(30,2,8,-8);c.quadraticCurveTo(2,-30,-14,-20);
 c.quadraticCurveTo(-32,-2,-38,-22);c.quadraticCurveTo(-52,-8,-56,28);
 c.quadraticCurveTo(-66,-18,-66,-10);c.closePath();c.fill();c.stroke();
 // 리본 (나비)
 c.fillStyle='#e85d75';
 for(const sd of[-1,1]){c.beginPath();c.ellipse(sd*24,-72,19,12,sd*.45,0,TAU);c.fill();c.stroke();}
 c.beginPath();c.arc(0,-70,9,0,TAU);c.fill();c.stroke();
 // 등불 지팡이 (오른쪽)
 c.save();c.translate(96,40);c.rotate(.16);
 c.strokeStyle='#5a3a2a';c.lineWidth=10;c.beginPath();c.moveTo(0,120);c.lineTo(0,-96);c.stroke();
 c.strokeStyle='rgba(200,154,106,.7)';c.lineWidth=3;c.beginPath();c.moveTo(-3,118);c.lineTo(-3,-92);c.stroke();
 c.strokeStyle='#ffd166';c.lineWidth=3;c.beginPath();c.moveTo(0,-96);c.lineTo(24,-96);c.lineTo(24,-78);c.stroke();
 c.fillStyle='#2a1a2e';c.beginPath();c.roundRect(6,-80,36,10,4);c.fill();
 c.fillStyle='rgba(255,179,71,.95)';c.beginPath();c.roundRect(10,-70,28,34,9);c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
 c.fillStyle='rgba(255,243,196,.95)';c.beginPath();c.ellipse(24,-52,7,12,0,0,TAU);c.fill();
 c.restore();
 drawGlow(c,120,-16,72,'#ffb347',.6+.08*Math.sin(t*4));
 drawGlow(c,120,-16,28,'#fff3dc',.55);
}
function pHoryong(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 꼬리 3개
 for(let i=0;i<3;i++){const a=Math.PI*(1.04+i*.1)+Math.sin(t*2+i)*.05;
  GameSprites.ribbon(c,-52+i*12,6+i*10,a,128+i*16,30,t*2.6+i*1.3,'#e07b39','#ffd9a8',22);
  const ex=-52+i*12+Math.cos(a)*(128+i*16),ey=6+i*10+Math.sin(a)*(128+i*16);
  drawGlow(c,ex,ey,34,'#ffb347',.7+.1*Math.sin(t*5+i));
  drawGlow(c,ex,ey,16,'#fff3c4',.55);}
 // 몸/가슴
 const g=c.createLinearGradient(0,-60,0,160);g.addColorStop(0,'#ffb56b');g.addColorStop(.55,'#e07b39');g.addColorStop(1,'#a84a22');
 c.fillStyle=g;c.strokeStyle=INK;c.lineWidth=4;
 c.beginPath();c.moveTo(-70,178);c.quadraticCurveTo(-82,66,-42,36);c.lineTo(42,36);c.quadraticCurveTo(82,66,70,178);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ffe7c8';c.beginPath();c.ellipse(0,110,44,52,0,0,TAU);c.fill();
 // 목덜미 털
 c.fillStyle='#fff3e0';
 for(const [px,py,r] of [[-34,58,20],[0,66,24],[34,58,20]]){c.beginPath();c.arc(px,py,r,0,TAU);c.fill();}
 // 귀
 c.fillStyle=g;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*66,-66);c.lineTo(s*92,-168);c.lineTo(s*20,-92);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffd9c0';c.beginPath();c.moveTo(s*66,-78);c.lineTo(s*82,-140);c.lineTo(s*38,-92);c.closePath();c.fill();c.fillStyle=g;}
 // 머리
 c.beginPath();c.ellipse(0,-6,84,72,0,0,TAU);c.fill();c.stroke();
 // 주둥이
 c.fillStyle='#ffe7c8';c.beginPath();c.moveTo(-46,14);c.quadraticCurveTo(0,18,46,14);c.quadraticCurveTo(34,84,0,86);c.quadraticCurveTo(-34,84,-46,14);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(0,30,13,9,0,0,TAU);c.fill();
 c.fillStyle='#fff';c.beginPath();c.ellipse(-3,27,5,2.6,0,0,TAU);c.fill();
 // 이마 등불 무늬
 drawGlow(c,0,-46,40,'#ffd166',.75);
 c.fillStyle='#fff3c4';c.beginPath();c.moveTo(0,-72);c.quadraticCurveTo(15,-46,0,-32);c.quadraticCurveTo(-15,-46,0,-72);c.closePath();c.fill();
 // 눈썹 점
 c.fillStyle='#ffe08a';c.beginPath();c.arc(-60,-52,7,0,TAU);c.fill();c.beginPath();c.arc(60,-52,7,0,TAU);c.fill();
 pBeastEyes(c,emo,34,-14,INK,'#ffb347',false);
 // 입
 c.strokeStyle=INK;c.lineWidth=4.2;c.beginPath();
 if(emo==='mischief'){c.moveTo(-24,62);c.quadraticCurveTo(10,84,34,58);}
 else if(emo==='smile'){c.arc(0,56,22,.12*Math.PI,.88*Math.PI);}
 else if(emo==='cry'){c.moveTo(-18,66);c.quadraticCurveTo(-6,58,0,66);c.quadraticCurveTo(8,74,18,64);}
 else if(emo==='shock'){c.ellipse(0,66,9,11,0,0,TAU);}
 else if(emo==='sad'){c.arc(0,74,16,Math.PI*1.15,Math.PI*1.85);}
 else if(emo==='resolve'){c.moveTo(-18,64);c.lineTo(18,64);}
 else{c.arc(0,54,16,.15*Math.PI,.85*Math.PI);}
 c.stroke();
 // 수염
 c.strokeStyle=rgba('#ffe7c8',.85);c.lineWidth=3;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*36,32);c.quadraticCurveTo(s*74,38,s*92,26);c.stroke();
  c.beginPath();c.moveTo(s*34,40);c.quadraticCurveTo(s*66,54,s*86,48);c.stroke();}
}
function pYeoul(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 c.save();c.globalAlpha=.94;
 // 영체 오라
 drawGlow(c,0,20,170,'#ffd9a8',.4+.06*Math.sin(t*2));
 // 뒤 머리 + 긴 땋은머리
 c.fillStyle='#b9acd8';c.strokeStyle=INK;c.lineWidth=3.2;
 c.beginPath();c.ellipse(0,-8,78,86,0,0,TAU);c.fill();c.stroke();
 // 땋은머리 (왼쪽 어깨)
 for(let i=0;i<5;i++){c.beginPath();c.ellipse(-58-i*3,58+i*30,17,15,0,0,TAU);c.fill();c.stroke();}
 // 어깨 (하얀 법의)
 const g=c.createLinearGradient(0,60,0,230);g.addColorStop(0,rgba('#fffaf0',.95));g.addColorStop(1,rgba('#d8c8e0',.9));
 c.fillStyle=g;c.beginPath();c.moveTo(-116,230);c.quadraticCurveTo(-108,106,-48,82);c.lineTo(48,82);c.quadraticCurveTo(108,106,116,230);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#b9a8ff';c.lineWidth=12;c.beginPath();c.moveTo(-40,84);c.lineTo(0,160);c.lineTo(40,84);c.stroke();
 // 목/얼굴
 c.fillStyle='#ffe6cc';c.beginPath();c.roundRect(-15,56,30,32,9);c.fill();c.stroke();
 c.fillStyle='#ffe6cc';c.beginPath();c.arc(0,0,58,0,TAU);c.fill();c.stroke();
 pFace(c,emo,{ex:24,ey:4,my:38,iris:'#7a5aa8',bx:40,by:20});
 // 눈가 잔주름
 c.strokeStyle=rgba('#7a5a4a',.45);c.lineWidth=2.2;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*44,10);c.lineTo(s*52,13);c.stroke();}
 // 앞머리 (가르마)
 c.fillStyle='#d8cfe8';c.beginPath();c.arc(0,-8,62,Math.PI*1.02,Math.PI*2.02);
 c.quadraticCurveTo(56,-10,46,30);c.quadraticCurveTo(40,-16,4,-34);c.quadraticCurveTo(-36,-14,-44,30);c.quadraticCurveTo(-56,-10,-62,-8);c.closePath();c.fill();c.stroke();
 // 비녀
 c.strokeStyle='#ffd166';c.lineWidth=6;c.beginPath();c.moveTo(-64,-44);c.lineTo(64,-60);c.stroke();
 c.fillStyle='#ffd166';c.beginPath();c.arc(64,-60,8,0,TAU);c.fill();
 // 등불 (손 위)
 drawGlow(c,86,96,60,'#ffb347',.55);
 c.fillStyle='rgba(255,179,71,.95)';c.beginPath();c.roundRect(70,72,32,44,12);c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
 c.fillStyle='#fff3c4';c.beginPath();c.ellipse(86,94,7,13,0,0,TAU);c.fill();
 c.restore();
}
function pMukrye(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 줄기/어깨
 const g=c.createLinearGradient(0,20,0,230);g.addColorStop(0,'#6f9a5f');g.addColorStop(1,'#22381f');
 c.fillStyle=g;c.strokeStyle=INK;c.lineWidth=4;
 c.beginPath();c.moveTo(-126,230);c.quadraticCurveTo(-112,84,-70,42);c.lineTo(70,42);c.quadraticCurveTo(112,84,126,230);c.closePath();c.fill();c.stroke();
 // 나무결
 c.strokeStyle=rgba('#1c2e18',.55);c.lineWidth=4;
 for(const [px,d] of [[-66,-10],[-30,8],[6,-6],[44,10],[76,-8]]){c.beginPath();c.moveTo(px,-20);c.quadraticCurveTo(px+d,70,px+d*.5,180);c.stroke();}
 // 가지 뿔
 c.strokeStyle='#4a3a2a';c.lineWidth=13;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*58,-52);c.quadraticCurveTo(s*112,-108,s*96,-164);c.stroke();
  c.lineWidth=8;c.beginPath();c.moveTo(s*84,-104);c.lineTo(s*128,-128);c.stroke();
  c.beginPath();c.moveTo(s*98,-140);c.lineTo(s*64,-170);c.stroke();c.lineWidth=13;}
 // 얼굴 (나무판)
 const fg=c.createLinearGradient(0,-70,0,70);fg.addColorStop(0,'#b08a5a');fg.addColorStop(1,'#6e4e30');
 c.fillStyle=fg;c.beginPath();c.ellipse(0,-4,82,74,0,0,TAU);c.fill();c.stroke();
 // 이끼 수염
 c.fillStyle='#5fae5f';
 for(const [px,py,r] of [[-52,44,26],[-20,58,30],[18,58,28],[50,44,24],[0,74,24]]){c.beginPath();c.arc(px,py,r,0,TAU);c.fill();c.stroke();}
 c.fillStyle='rgba(183,228,168,.6)';
 for(const [px,py] of [[-52,40],[0,60],[42,44]]){c.beginPath();c.arc(px,py,9,0,TAU);c.fill();}
 // 이끼 눈썹
 c.fillStyle='#4f9a54';
 for(const s of[-1,1]){c.beginPath();c.ellipse(s*34,-44,24,10,s*.2,0,TAU);c.fill();}
 // 눈: 붉은 타락 / 호박빛
 const ec=emo==='corrupt'?'#ff4a4a':'#ffb347';
 for(const s of[-1,1]){drawGlow(c,s*34,-16,30,ec,.55);c.fillStyle=emo==='corrupt'?'#3a0a0a':'#2a1a0a';c.beginPath();c.ellipse(s*34,-16,15,17,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
  c.fillStyle=ec;c.beginPath();c.arc(s*34,-16,emo==='corrupt'?7:8,0,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(s*31,-20,2.6,0,TAU);c.fill();}
 // 입 (나무 틈)
 c.fillStyle='#1a1208';c.beginPath();c.moveTo(-30,26);c.quadraticCurveTo(0,emo==='smile'||emo==='cry'?48:36,30,26);c.quadraticCurveTo(0,20,-30,26);c.closePath();c.fill();c.stroke();
 if(emo==='cry'){c.fillStyle='rgba(255,220,150,.8)';c.beginPath();c.moveTo(-30,-2);c.quadraticCurveTo(-24,18,-30,30);c.quadraticCurveTo(-36,18,-30,-2);c.closePath();c.fill();}
 // 반딧불 포자
 for(let i=0;i<5;i++){const a=t*.6+i*1.3;drawGlow(c,Math.cos(a)*104,Math.sin(a)*70,12,'#b7e4a8',.5);}
}
function pMulan(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 연꽃 왕관
 c.fillStyle='#ffd1e3';c.strokeStyle=INK;c.lineWidth=3;
 for(const [px,a] of [[-56,-.45],[-20,-.12],[20,.12],[56,.45]]){c.save();c.translate(px,-128);c.rotate(a+.3);
  c.beginPath();c.moveTo(0,26);c.quadraticCurveTo(-22,-14,0,-42);c.quadraticCurveTo(22,-14,0,26);c.closePath();c.fill();c.stroke();c.restore();}
 c.fillStyle='#ffe08a';c.beginPath();c.arc(0,-132,12,0,TAU);c.fill();c.stroke();
 // 몸통 (둥근 개구리)
 const g=c.createLinearGradient(0,-80,0,220);g.addColorStop(0,'#66c2b8');g.addColorStop(.6,'#3f9a9a');g.addColorStop(1,'#1e5e66');
 c.fillStyle=g;c.strokeStyle=INK;c.lineWidth=4;
 c.beginPath();c.moveTo(-150,230);c.quadraticCurveTo(-156,40,-92,-24);c.lineTo(92,-24);c.quadraticCurveTo(156,40,150,230);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(0,120,80,66,0,0,TAU);c.fill();
 // 눈두덩
 for(const s of[-1,1]){c.fillStyle=g;c.beginPath();c.arc(s*62,-66,44,0,TAU);c.fill();c.stroke();}
 // 눈
 for(const s of[-1,1]){
  drawGlow(c,s*62,-66,emo==='corrupt'?54:40,emo==='corrupt'?'#ff6a6a':'#ffe08a',.5);
  c.fillStyle=emo==='corrupt'?'#ffe0e0':'#fff';c.beginPath();c.arc(s*62,-66,30,0,TAU);c.fill();c.stroke();
  c.fillStyle=emo==='corrupt'?'#d81e3a':'#1a1438';c.beginPath();c.arc(s*62+(s>0?-4:4),-62,emo==='shock'?9:14,0,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(s*62-8,-72,4.4,0,TAU);c.fill();
  c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(s*62-s*30,-92);c.lineTo(s*62+s*24,-104);c.stroke();}
 // 입 (넓은 개구리 입)
 c.fillStyle='#1c3a3a';c.beginPath();c.moveTo(-110,40);c.quadraticCurveTo(0,emo==='shock'?127:106,110,40);c.quadraticCurveTo(0,66,-110,40);c.closePath();c.fill();c.stroke();
 c.fillStyle='#ff8a9a';c.beginPath();c.ellipse(0,emo==='shock'?86:76,26,12,0,0,TAU);c.fill();
 // 볼 주머니
 c.fillStyle=rgba('#a8e6e0',.4);c.beginPath();c.ellipse(-96,46,34,30,0,0,TAU);c.fill();c.beginPath();c.ellipse(96,46,34,30,0,0,TAU);c.fill();
 // 안개
 for(let i=0;i<4;i++){const mx=-120+i*80+Math.sin(t*.8+i)*18;drawGlow(c,mx,150+Math.cos(t+i)*10,52,'#a8e6e0',.22);}
}
function pHonggat(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 갓 (왕관)
 const g=c.createLinearGradient(0,-190,0,-20);g.addColorStop(0,'#f0708b');g.addColorStop(.6,'#c65b8f');g.addColorStop(1,'#7a2e60');
 c.fillStyle=g;c.strokeStyle=INK;c.lineWidth=4;
 c.beginPath();c.moveTo(-150,-15);c.quadraticCurveTo(-120,-180,0,-196);c.quadraticCurveTo(120,-180,150,-15);c.quadraticCurveTo(0,-54,-150,-15);c.closePath();c.fill();c.stroke();
 // 왕관 뾰족
 c.fillStyle='#ffd166';
 for(const [px,h] of [[-70,20],[-26,34],[22,34],[68,20]]){c.beginPath();c.moveTo(px-14,-186+Math.abs(px)*.22);c.lineTo(px,-206-h);c.lineTo(px+14,-186+Math.abs(px)*.22);c.closePath();c.fill();c.stroke();}
 // 무늬
 c.fillStyle='rgba(255,255,255,.88)';
 for(const [px,py,rr] of [[-94,-62,17],[-44,-116,22],[26,-146,24],[92,-92,18],[60,-46,13],[-8,-70,14],[-120,-34,10]]){c.beginPath();c.arc(px,py,rr,0,TAU);c.fill();}
 // 베일
 c.fillStyle=rgba('#ffd1e3',.5);c.beginPath();c.moveTo(-118,-22);c.quadraticCurveTo(-140,70,-110,150);c.quadraticCurveTo(-70,96,-76,20);c.closePath();c.fill();
 c.beginPath();c.moveTo(118,-22);c.quadraticCurveTo(140,70,110,150);c.quadraticCurveTo(70,96,76,20);c.closePath();c.fill();
 // 얼굴 (창백)
 c.fillStyle='#f6e6e0';c.strokeStyle=INK;c.lineWidth=3.4;c.beginPath();c.ellipse(0,44,56,66,0,0,TAU);c.fill();c.stroke();
 // 얼굴 위 갓 그림자
 c.fillStyle=rgba('#5a1a44',.22);c.beginPath();c.ellipse(0,0,62,26,0,0,TAU);c.fill();
 pFace(c,emo,{ex:23,ey:44,my:84,iris:'#b04a8a',bx:38,by:60,blush:false});
 // 속눈썹
 c.strokeStyle=INK;c.lineWidth=3;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*40,34);c.lineTo(s*48,28);c.stroke();c.beginPath();c.moveTo(s*42,40);c.lineTo(s*52,38);c.stroke();}
 // 포자
 for(let i=0;i<7;i++){const a=t*.5+i*0.9;drawGlow(c,Math.cos(a)*(110+i*8),-40+Math.sin(a*1.3)*(70+i*6),10,'#ffe08a',.45+.2*Math.sin(t*2+i));}
}
function pTao(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 불꽃 갈기 (뒤)
 const fl=Math.sin(t*7)*6;
 const fg=c.createLinearGradient(0,-170,0,120);fg.addColorStop(0,'#ffe08a');fg.addColorStop(.5,'#ff7a3a');fg.addColorStop(1,'#c83a2a');
 c.fillStyle=fg;c.strokeStyle=INK;c.lineWidth=3.6;
 c.beginPath();c.moveTo(-112,60);c.quadraticCurveTo(-150,-30,-92+fl,-110);c.quadraticCurveTo(-100,-50,-52,-72);
 c.quadraticCurveTo(-40,-150,10+fl,-178);c.quadraticCurveTo(20,-110,58,-84);c.quadraticCurveTo(100,-140,120+fl,-86);
 c.quadraticCurveTo(120,-30,112,60);c.quadraticCurveTo(0,120,-112,60);c.closePath();c.fill();c.stroke();
 // 어깨/가슴
 const bg=c.createLinearGradient(0,30,0,230);bg.addColorStop(0,'#ff9a4a');bg.addColorStop(1,'#7a2418');
 c.fillStyle=bg;c.beginPath();c.moveTo(-120,230);c.quadraticCurveTo(-108,80,-58,48);c.lineTo(58,48);c.quadraticCurveTo(108,80,120,230);c.closePath();c.fill();c.stroke();
 // 가슴 심장 불씨
 drawGlow(c,0,140,54,'#ffd166',.75+.1*Math.sin(t*5));
 c.fillStyle='#fff3c4';c.beginPath();c.moveTo(0,112);c.quadraticCurveTo(26,140,18,164);c.quadraticCurveTo(8,178,0,166);c.quadraticCurveTo(-8,178,-18,164);c.quadraticCurveTo(-26,140,0,112);c.closePath();c.fill();
 // 얼굴 (사자/여우)
 const g2=c.createLinearGradient(0,-70,0,60);g2.addColorStop(0,'#ffc27a');g2.addColorStop(1,'#e0743a');
 c.fillStyle=g2;c.beginPath();c.ellipse(0,0,78,68,0,0,TAU);c.fill();c.stroke();
 // 귀
 for(const s of[-1,1]){c.fillStyle=g2;c.beginPath();c.moveTo(s*52,-50);c.lineTo(s*76,-112);c.lineTo(s*20,-66);c.closePath();c.fill();c.stroke();}
 // 주둥이
 c.fillStyle='#ffe7c8';c.beginPath();c.moveTo(-42,12);c.quadraticCurveTo(0,18,42,12);c.quadraticCurveTo(30,74,0,76);c.quadraticCurveTo(-30,74,-42,12);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(0,26,12,8,0,0,TAU);c.fill();
 // 뿔
 c.fillStyle='#ffe08a';
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*46,-58);c.quadraticCurveTo(s*92,-108,s*66,-140);c.quadraticCurveTo(s*54,-96,s*24,-72);c.closePath();c.fill();c.stroke();}
 pBeastEyes(c,emo,32,-12,INK,'#ffd166',true);
 c.strokeStyle=INK;c.lineWidth=4.2;c.beginPath();
 if(emo==='corrupt'||emo==='angry'){c.moveTo(-24,54);c.lineTo(-8,48);c.lineTo(0,56);c.lineTo(8,48);c.lineTo(24,54);}
 else if(emo==='smile'||emo==='cry'){c.arc(0,46,20,.12*Math.PI,.88*Math.PI);}
 else if(emo==='sad'){c.arc(0,64,14,Math.PI*1.15,Math.PI*1.85);}
 else{c.arc(0,46,14,.15*Math.PI,.85*Math.PI);}
 c.stroke();
 // 불티
 for(let i=0;i<6;i++){const a=t*1.2+i;drawGlow(c,Math.sin(a)*100,-60+Math.cos(a*1.3)*70,12,'#ffb347',.6);}
}
function pMuji(c,emo,t){
 c.lineJoin='round';c.lineCap='round';
 // 무지개 갈기
 const mane=['#ff8fab','#ffd166','#8ff0c0','#7de3ff','#b9a8ff'];
 for(let i=0;i<mane.length;i++){c.strokeStyle=mane[i];c.lineWidth=13;
  c.beginPath();c.moveTo(-30,-30-i*6);c.quadraticCurveTo(-130,-70-i*10+Math.sin(t*2+i)*10,-190,-20+i*4);c.stroke();}
 // 목/몸 갈기
 const g=c.createLinearGradient(0,-70,0,220);g.addColorStop(0,'#7aa8f0');g.addColorStop(.55,'#4a7ad8');g.addColorStop(1,'#22387a');
 c.fillStyle=g;c.strokeStyle=INK;c.lineWidth=4;
 c.beginPath();c.moveTo(-122,230);c.quadraticCurveTo(-112,70,-52,34);c.lineTo(52,34);c.quadraticCurveTo(112,70,122,230);c.closePath();c.fill();c.stroke();
 c.fillStyle=rgba('#ffe7c8',.9);c.beginPath();c.moveTo(-40,44);c.quadraticCurveTo(0,140,40,44);c.closePath();c.fill();
 // 비늘
 c.fillStyle=rgba('#b9e8ff',.4);for(const [px,py] of [[-64,120],[-30,150],[10,118],[46,150],[-46,176],[30,186],[70,110]]){c.beginPath();c.arc(px,py,11,0,TAU);c.fill();}
 // 머리
 c.beginPath();c.ellipse(8,-16,84,68,0,0,TAU);c.fill();c.stroke();
 // 주둥이
 c.beginPath();c.moveTo(60,-36);c.quadraticCurveTo(140,-26,150,10);c.quadraticCurveTo(100,34,52,22);c.closePath();c.fill();c.stroke();
 c.fillStyle=INK;c.beginPath();c.ellipse(126,-2,6,4,0,0,TAU);c.fill();
 // 콧구멍 점
 // 초승달 뿔
 c.fillStyle='#ffe08a';
 for(const [bx,by,r] of [[-8,-84,26],[48,-78,20]]){c.beginPath();c.arc(bx,by,r,0,TAU);c.fill();c.stroke();
  c.fillStyle=g;c.beginPath();c.arc(bx+6,by-4,r*.78,0,TAU);c.fill();c.fillStyle='#ffe08a';}
 // 수염
 c.strokeStyle='#fff3c4';c.lineWidth=5;
 for(const s of[-1,1]){c.beginPath();c.moveTo(96,8);c.quadraticCurveTo(150,18+Math.sin(t*3)*6,196,4);c.stroke();
  c.beginPath();c.moveTo(92,20);c.quadraticCurveTo(140,44,180,44);c.stroke();}
 // 눈
 c.save();c.translate(20,-28);
 if(emo==='cry'){c.strokeStyle=INK;c.lineWidth=6;c.beginPath();c.arc(0,4,20,Math.PI*.15,Math.PI*.85);c.stroke();
  c.fillStyle='rgba(150,215,255,.85)';c.beginPath();c.moveTo(-8,14);c.quadraticCurveTo(-10,54,0,78);c.quadraticCurveTo(10,54,8,14);c.closePath();c.fill();}
 else{c.fillStyle=emo==='corrupt'?'#ff4a4a':'#fff';c.strokeStyle=INK;c.lineWidth=4;c.beginPath();c.ellipse(0,0,24,26,0,0,TAU);c.fill();c.stroke();
  c.fillStyle=emo==='corrupt'?'#3a0a0a':'#7de3ff';c.beginPath();c.arc(0,2,11,0,TAU);c.fill();
  c.fillStyle=INK;c.beginPath();c.ellipse(0,2,4.6,11,0,0,TAU);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(-5,-6,3.6,0,TAU);c.fill();
  c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.moveTo(-24,-24);c.lineTo(20,-32);c.stroke();
  if(emo==='sad'){c.lineWidth=4;c.beginPath();c.arc(0,42,16,Math.PI*1.15,Math.PI*1.85);c.stroke();}}
 c.restore();
 // 입
 c.strokeStyle=INK;c.lineWidth=4;c.beginPath();
 c.moveTo(96,18);c.quadraticCurveTo(122,34,148,16);c.stroke();
}
function pNarrator(c,t){
 drawGlow(c,0,0,150,'#ffb347',.4+.07*Math.sin(t*2.4));
 // 부유 등불
 c.save();c.translate(0,-6);c.rotate(Math.sin(t*.8)*.05);
 c.fillStyle='#2a1a2e';c.strokeStyle=INK;c.lineWidth=3.4;
 c.beginPath();c.roundRect(-30,-76,60,16,6);c.fill();c.stroke();
 const g=c.createLinearGradient(0,-58,0,58);g.addColorStop(0,'#ffe08a');g.addColorStop(.5,'#ffb347');g.addColorStop(1,'#e0603a');
 c.fillStyle=g;c.beginPath();c.roundRect(-42,-58,84,112,26);c.fill();c.stroke();
 c.beginPath();c.roundRect(-32,54,64,10,4);c.fill();
 // 한지 줄무늬
 c.strokeStyle=rgba('#7a3a1a',.4);c.lineWidth=2;
 for(const y of[-30,0,30]){c.beginPath();c.moveTo(-40,y);c.quadraticCurveTo(0,y+8,40,y);c.stroke();}
 // 속 불꽃
 c.fillStyle='#fff7d6';c.beginPath();c.moveTo(0,-30);c.quadraticCurveTo(22,-2,0,34);c.quadraticCurveTo(-22,-2,0,-30);c.closePath();c.fill();
 // 여우 실루엣 무늬
 c.fillStyle=rgba('#7a2a1a',.7);c.beginPath();c.ellipse(0,6,14,10,0,0,TAU);c.fill();
 c.beginPath();c.moveTo(-12,-2);c.lineTo(-20,-16);c.lineTo(-4,-8);c.closePath();c.fill();c.beginPath();c.moveTo(12,-2);c.lineTo(20,-16);c.lineTo(4,-8);c.closePath();c.fill();
 c.restore();
 // 끈
 c.strokeStyle='rgba(255,220,170,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,-82);c.lineTo(0,-140);c.stroke();
}

/* ============================================================================
 * 모듈 API
 * ========================================================================== */
function _resetCaches() {
  GlowCache.clear(); BlotCache.clear();
  GameSprites.invalidate();
}
PaletteFX.onChange(_resetCaches);
function _syncMenu() { P_MENU.x = W * .34; P_MENU.y = H * .66; P_MENU.foxX = W * .55; P_MENU.foxY = H * .665; P_MENU.shrineX = W * .78; P_MENU.toriiX = W * .13; }
_syncMenu();

const _CTX_METHODS = ['ribbon', 'eyes', 'torii', 'stoneLantern', 'sacredTree', 'shrine', 'ridge', 'treeLine', 'constellation',
  'background', 'finish', 'shadow', 'hero', 'spirit', 'runeCircle', 'boss', 'menuScene', 'fox', 'bigMushroom'];
const GSApi = {};
for (const k of Object.keys(GameSprites)) {
  const v = GameSprites[k];
  if (typeof v === 'function') {
    if (_CTX_METHODS.indexOf(k) >= 0) GSApi[k] = function (ctx) { if (ctx && ctx.canvas) PaletteFX.attach(ctx); return v.apply(GameSprites, arguments); };
    else GSApi[k] = v.bind(GameSprites);
  } else GSApi[k] = v;
}
const GFXApi = { draw(c) { PaletteFX.attach(c); return GameFX.draw(c); } };
for (const k of Object.keys(GameFX)) { if (k === 'draw') continue; const v = GameFX[k]; GFXApi[k] = (typeof v === 'function') ? v.bind(GameFX) : v; }

const PORTRAIT_LIST = ['yunseul', 'horyong', 'yeoul', 'mukrye', 'mulan', 'honggat', 'tao', 'muji', 'narrator'];
const EMOS = ['calm', 'smile', 'happy', 'sad', 'cry', 'shock', 'resolve', 'mischief', 'corrupt', 'angry'];
const EMO_LABELS = { calm: '평온', smile: '미소', happy: '기쁨', sad: '슬픔', cry: '오열', shock: '경악', resolve: '결의', mischief: '장난', corrupt: '타락', angry: '격노', normal: '보통' };
const STORY_BGS = [
  { id: 'shrine', name: '사당 · 서막', zone: 0 },
  { id: 'ch0', name: '제1장 · 이끼 둥지', zone: 0 },
  { id: 'ch1', name: '제2장 · 안개 연못', zone: 1 },
  { id: 'ch2', name: '제3장 · 버섯 회랑', zone: 2 },
  { id: 'ch3', name: '제4장 · 고목 심장', zone: 3 },
  { id: 'ch4', name: '제5장 · 달빛 둥지', zone: 4 },
  { id: 'ending', name: '종장 · 열두 등불의 노래', zone: 0 },
  { id: 'epilogue', name: '후일담 · 다시 황혼이 내리면', zone: 0 }
];

const api = {
  VERSION: 'v2.0', NUM: '076', SLUG: 'spirit-keeper', TITLE: '정령 사육사 ULTRA v2.0',
  FILTERS: FILTER_ORDER, FILTER_META: FILTER_META, PaletteFX: PaletteFX,
  setFilter(name) { return PaletteFX.set(name); },
  getFilter() { return PaletteFX.get(); },
  setSize(w, h, dpr) { W = w | 0 || 390; H = h | 0 || 600; DPR = dpr || 1; _syncMenu(); _resetCaches(); return api; },
  setTime(t) { animT = t; return api; },
  setStoryTime(t) { _storyT = t; return api; },
  CFG: CFG, WHO: WHO, STORY: STORY, STORY_META: STORY_META, STORY_BGS: STORY_BGS,
  EMOS: EMOS, EMO_LABELS: EMO_LABELS, PORTRAIT_LIST: PORTRAIT_LIST, ZONES: GameSprites.ZONES,
  SPIRITS: CFG.collect, BOSSES: CFG.chapters,
  Portraits: {
    draw(c, who, emo, x, y, s, t) { PaletteFX.attach(c); return drawPortrait(c, who, emo || 'calm', x, y, s == null ? 1 : s, t || 0); },
    list: PORTRAIT_LIST.slice(), EMOS: EMOS.slice(), LABELS: EMO_LABELS, WHO: WHO
  },
  drawStoryBG(c, w, h, bg, t) { PaletteFX.attach(c); return drawStoryBG(c, w, h, bg, t || 0); },
  drawStoryFrame(c, w, h, cut, t) { PaletteFX.attach(c); return drawStoryFrame(c, w, h, cut, t || 0); },
  GameSprites: GSApi,
  GameFX: GFXApi,
  _internal: { GameSprites, GameFX, drawPortrait, drawStoryBG, drawStoryFrame, GlowCache, BlotCache, glowSprite, blotSprite }
};

return api;
});
