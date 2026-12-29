/* ============================================================================
 * 077-rhythm-orchestra-sprites.v2.js — [077] 음악 악단 ULTRA v2.0 코드 아트 모듈
 * 「침묵의 교향곡 — 잃어버린 6악장」 (v1.0 assets/code/077-rhythm-orchestra-sprites.js 보존 · 덮어쓰기 금지)
 * ----------------------------------------------------------------------------
 * 원본: games/077-rhythm-orchestra-v2.html (단독 HTML · 외부 요청 0) 의 인라인 코드 아트를 그대로 추출
 * 포함: 공연장 6곳 아키텍처(0 지하 재즈 바 · 1 버려진 오페라 · 2 유리 온실 홀 · 3 옥상 브라스 클럽 · 4 대성당 파이프 · 5 달빛 원형극장)
 *       + 공연장별 동적 FX · 하프톤/글로우 스프라이트 · 오케스트라 16정령 + 지휘자 세아(drawOrchestra) · 악기 정령 16종 심볼(spiritGlyph)
 *       초상화 8인(세아·바스·디튠·프리마·글라스·뮤트·레퀴·제로) × 감정 10종(calm·resolve·smile·happy·shock·sad·cry·angry·corrupt·smug)
 *       스토리 컷신 배경(prologue·ending·true·epilogue + v0~v5) · 스토리 프레임(drawStoryFrame) · 스토리 대본 STORY(111컷)
 *       PaletteFX 팔레트/필터 스위처 — filter: 'none' | 'neon' | 'sepia' | 'mono' | 'ink' | 'sunset'
 * 사용: <script src="../code/077-rhythm-orchestra-sprites.v2.js"></script>
 *       → window.RhythmOrchestraArtV2
 *       예) api.setSize(390, 600, dpr); api.setFilter('neon');
 *           api.GameArt.drawVenue(ctx, 0, t, beat); api.GameArt.drawOrchestra(ctx, t, beat, 16, 0);
 *           api.GameArt.drawStoryBG(ctx, 390, 600, 'v2', t);
 *           api.Portraits.draw(ctx, 'sea', 'resolve', 195, 300, 1.0, t);
 * 데모: assets/demos/077-rhythm-orchestra-v2-demo.html
 * ========================================================================== */
(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RhythmOrchestraArtV2 = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
'use strict';
let W = 390, H = 600, DPR = 1;
const G = { shake: 0, hitstop: 0, slowmo: 0, slowScale: 0.25, flash: 0, flashCol: '#fff' };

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

/* ===== 공연장 6곳 (악장) ===== */
const VENUES=[
 {id:'jazz',name:'지하 재즈 바',sub:'삐걱이는 왈츠',eng:'CELLAR JAZZ BAR',rank:'제1악장 · 스윙',
  boss:{id:'detune',name:'디튠',title:'삐걱이는 왈츠의 지휘자'},
  bpm:98,root:58,scale:[0,3,5,7,10,12],wave:'sawtooth',drum:'jazz',
  prog:[[0,[0,3,7,10]],[5,[0,4,7,11]],[10,[0,3,7,10]],[3,[0,4,7,10]]],
  bassPat:[0,null,null,10,null,null,7,null,null,3,null,null,10,null,7,null],
  leadPat:[[12,null,null,15,null,17,null,null,19,null,17,15,null,null,null,null],[null,null,22,null,19,null,17,null,15,null,null,12,null,null,15,null],[17,null,19,null,22,null,null,19,17,null,15,null,12,null,null,null],[24,null,null,22,19,null,17,null,null,15,17,null,19,null,null,null]],
  palette:{sky:['#120a1c','#2a1636','#4a1f3a'],accent:'#f4b942',accent2:'#e5483f',glow:'#ffcf6a',lane:['#f4b942','#e5483f','#2ec4b6','#b892ff'],tone:'#1a0d24'},
  spirits:[0,1]},
 {id:'opera',name:'버려진 오페라',sub:'막 내린 아리아',eng:'ABANDONED OPERA',rank:'제2악장 · 아리아',
  boss:{id:'prima',name:'프리마',title:'막 내린 아리아의 프리마돈나'},
  bpm:106,root:62,scale:[0,2,3,5,7,8,11],wave:'triangle',drum:'opera',
  prog:[[0,[0,3,7,10]],[8,[0,4,7,11]],[3,[0,3,7,10]],[10,[0,3,6,10]]],
  bassPat:[0,null,null,null,null,null,7,null,0,null,null,null,3,null,7,null],
  leadPat:[[12,null,15,null,19,null,null,17,15,null,12,null,null,10,12,null],[19,null,17,null,15,null,null,12,10,null,12,null,15,null,19,null],[24,null,null,22,19,null,17,null,15,null,null,17,19,null,null,null],[17,null,null,19,22,null,null,19,17,15,null,null,12,null,null,null]],
  palette:{sky:['#1a0a14','#3a1022','#6b1a2c'],accent:'#e8b94a',accent2:'#c2283c',glow:'#ffd98a',lane:['#e8b94a','#c2283c','#e86a8a','#9b5de5'],tone:'#220b16'},
  spirits:[6,7]},
 {id:'glass',name:'유리 온실 홀',sub:'얼어붙은 화음',eng:'GLASS GREENHOUSE HALL',rank:'제3악장 · 화음',
  boss:{id:'glass',name:'글라스',title:'얼어붙은 화음의 조율사'},
  bpm:112,root:57,scale:[0,2,4,7,9,12],wave:'sine',drum:'glass',
  prog:[[0,[0,4,7,11]],[7,[0,3,7,10]],[9,[0,4,7,11]],[2,[0,4,9,12]]],
  bassPat:[0,null,null,null,0,null,7,null,9,null,null,null,7,null,4,null],
  leadPat:[[12,16,19,23,21,19,16,12,null,14,16,19,16,14,12,null],[19,null,23,null,21,19,null,16,14,null,16,19,null,21,23,null],[24,23,21,19,16,19,21,23,24,21,19,16,14,16,19,null],[16,null,19,null,21,null,24,null,21,null,19,null,16,null,14,null]],
  palette:{sky:['#07161a','#0f3a3c','#1d6a5c'],accent:'#7fe3c4',accent2:'#f4b942',glow:'#b9fff0',lane:['#7fe3c4','#ffd166','#5ab8ff','#e86aa8'],tone:'#08201f'},
  spirits:[4,10]},
 {id:'rooftop',name:'옥상 브라스 클럽',sub:'금관의 뮤트',eng:'ROOFTOP BRASS CLUB',rank:'제4악장 · 금관',
  boss:{id:'mute',name:'뮤트',title:'금관의 뮤트'},
  bpm:120,root:65,scale:[0,2,4,5,7,9,10],wave:'square',drum:'brass',
  prog:[[0,[0,4,7,10]],[5,[0,4,7,10]],[7,[0,4,7,11]],[2,[0,4,7,10]]],
  bassPat:[0,0,null,0,7,null,0,null,10,10,null,7,0,null,5,7],
  leadPat:[[12,null,12,15,17,null,15,12,17,19,null,17,15,null,12,null],[19,null,17,15,17,19,null,22,19,null,17,15,12,null,null,null],[24,null,22,19,17,19,22,null,24,22,19,17,15,null,12,null],[12,15,17,19,17,15,12,15,17,19,22,19,17,15,12,null]],
  palette:{sky:['#1c0c26','#3d1740','#7a2a4a'],accent:'#ff9f43',accent2:'#f4b942',glow:'#ffd08a',lane:['#ff9f43','#ffd166','#2ec4b6','#f0705a'],tone:'#22102c'},
  spirits:[9,14]},
 {id:'cathedral',name:'대성당 파이프',sub:'파이프의 레퀴엠',eng:'CATHEDRAL PIPES',rank:'제5악장 · 레퀴엠',
  boss:{id:'requie',name:'레퀴',title:'파이프의 레퀴엠'},
  bpm:126,root:60,scale:[0,2,3,5,7,8,10,12],wave:'sawtooth',drum:'organ',
  prog:[[0,[0,3,7,10]],[8,[0,3,7,10]],[5,[0,3,8,12]],[10,[0,3,6,10]]],
  bassPat:[0,null,0,null,7,null,0,null,8,null,7,null,3,null,10,null],
  leadPat:[[12,null,15,19,18,15,null,12,15,null,19,22,19,15,null,null],[24,null,22,19,18,19,null,22,24,null,22,19,15,null,12,null],[15,18,19,22,19,18,15,12,15,18,19,22,24,null,null,null],[19,null,15,null,12,null,15,19,22,null,19,null,15,null,12,null]],
  palette:{sky:['#0b0820','#221446','#42206e'],accent:'#c9a4ff',accent2:'#f4b942',glow:'#e6d6ff',lane:['#c9a4ff','#ffd166','#5ab8ff','#f0705a'],tone:'#100a26'},
  spirits:[12,3]},
 {id:'amphitheater',name:'달빛 원형극장',sub:'침묵의 마에스트로',eng:'MOONLIT AMPHITHEATER',rank:'제6악장 · 피날레',
  boss:{id:'zero',name:'제로',title:'침묵의 마에스트로'},
  bpm:136,root:64,scale:[0,2,3,5,7,8,10,12],wave:'sawtooth',drum:'finale',
  prog:[[0,[0,3,7,10]],[8,[0,5,8,12]],[3,[0,3,7,10]],[10,[0,4,7,11]]],
  bassPat:[0,0,null,7,0,0,10,null,8,8,null,7,3,3,null,10],
  leadPat:[[12,15,19,24,22,19,15,12,15,19,22,24,19,15,12,null],[24,22,19,17,19,22,24,27,24,22,19,17,15,17,19,null],[12,null,12,15,19,null,19,22,24,null,22,19,15,null,12,15],[19,19,17,15,17,19,22,19,24,24,22,19,17,15,12,null]],
  palette:{sky:['#040a1e','#0f1d46','#24356e'],accent:'#dfe8ff',accent2:'#f4b942',glow:'#bcd2ff',lane:['#dfe8ff','#f4b942','#8fb8ff','#c9a4ff'],tone:'#08102a'},
  spirits:[5,15]}
];
/* 보너스 정령(제1~4악장에서 콤보 20 돌파 또는 A등급 이상 클리어 시 각성) */
const BONUS_SPIRITS=[2,8,11,13];

/* ===== 악기 정령 16종 + CFG ===== */
/* ===== 악기 정령 16종 ===== */
const SPIRITS=[
 {name:'트럼펫령',icon:'🎺',desc:'합주의 꽃, 첫 음으로 모두를 깨운다',lore:'지하 재즈 바의 스탠드 위에서 아직도 반짝이는 황동. 트럼펫령이 첫 음을 울리면 잠든 악기들이 눈을 뜬다.',col:'#f4b942',col2:'#ffe7b0'},
 {name:'색소폰령',icon:'🎷',desc:'스윙의 심장, 어긋난 박자도 춤추게 한다',lore:'디튠이 놓쳐 버린 박자를 주워 모은 정령. 꾸불꾸불한 몸으로 오늘 밤의 스윙을 이끈다.',col:'#e5483f',col2:'#ffc2b5'},
 {name:'콘트라베이스령',icon:'🎻',desc:'바스의 오랜 친구, 낮게 깊게 무대를 받친다',lore:'바스와 백 년을 같은 무대에서 연주한 콘트라베이스 정령. 둘이 함께 울리면 바닥이 울린다.',col:'#8a5a33',col2:'#e8c9a8'},
 {name:'드럼령',icon:'🥁',desc:'콤보가 쌓일수록 신이 난다',lore:'지하실의 먼지 쌓인 심벌에서 태어난 정령. 박자는 심장의 소리라고 믿는다.',col:'#a8dadc',col2:'#f1faee'},
 {name:'피아노령',icon:'🎹',desc:'온실의 빗방울, 화음을 풍성하게 채운다',lore:'유리 돔에 맺힌 물방울이 건반을 두드리며 깨어났다. 온실의 모든 화음은 이 정령의 손끝에서 시작된다.',col:'#457b9d',col2:'#cfe6ff'},
 {name:'바이올린령',icon:'🎻',desc:'달빛의 활, 관객의 심장을 한 줄로 잇는다',lore:'원형극장의 달빛을 활로 그어 보는 정령. 한 줄의 선율로 천 명의 심장을 한 박자에 묶는다.',col:'#9b5de5',col2:'#e0c8ff'},
 {name:'첼로령',icon:'🎼',desc:'오페라의 눈물, 낮은 노래로 막을 다시 올린다',lore:'막이 내린 극장에서 홀로 남아 프리마의 아리아를 받아 주던 첼로 정령.',col:'#2ec4b6',col2:'#c8fff5'},
 {name:'플루트령',icon:'🪈',desc:'공기의 노래, 얼어붙은 틈을 바람처럼 지난다',lore:'오페라 극장의 막 사이로 스며든 바람이 숨을 불어넣어 깨어났다. 맑은 숨결로 얼음을 녹인다.',col:'#ff6ec7',col2:'#ffd6f2'},
 {name:'클라리넷령',icon:'🎵',desc:'재즈의 목소리, 밤의 골목을 부드럽게 감싼다',lore:'골목 재즈 바의 낮은 천장에 매달려 있던 선율. 밤이 깊을수록 목소리가 곱다.',col:'#f4b942',col2:'#ffe7b0'},
 {name:'트롬본령',icon:'🎺',desc:'옥상의 포효, 금관의 무게를 견딘다',lore:'옥상 브라스 클럽의 간판을 지탱하던 황동 기둥이 정령이 되었다. 슬라이드를 밀면 도시가 울린다.',col:'#ff9f43',col2:'#ffe0b8'},
 {name:'하프령',icon:'🪉',desc:'온실의 이슬, 하늘의 오선을 손끝으로 뜯는다',lore:'유리 돔의 빗줄기를 줄로 바꾼 정령. 얼어붙은 화음을 물방울로 풀어 놓았다.',col:'#8a5a33',col2:'#e8c9a8'},
 {name:'기타령',icon:'🎸',desc:'달빛의 잔향, 열여섯 정령의 맨 앞에 선다',lore:'고대 원형극장의 돌계단에 기대어 달빛을 기다리던 정령. 앙코르의 첫 화음을 뜯는다.',col:'#a8dadc',col2:'#f1faee'},
 {name:'오르간령',icon:'🎹',desc:'대성당의 폐, 도시의 숨을 다시 불어넣는다',lore:'대성당의 파이프가 전부 숨을 쉬게 되면, 이 정령의 몸에서 도시의 새 숨소리가 울린다.',col:'#c9a4ff',col2:'#efe2ff'},
 {name:'마림바령',icon:'🎶',desc:'온실의 방울, 모든 악장을 맑게 조율한다',lore:'유리 온실의 얼음 기둥이 녹으며 나무 건반이 되었다. 톡— 톡— 여섯 악장의 음정을 맞춘다.',col:'#9b5de5',col2:'#e0c8ff'},
 {name:'호른령',icon:'📯',desc:'황혼의 울림, 옥상 너머 도시를 부른다',lore:'옥상의 노을 속에서 태어난 원형 뿔 정령. 멀리까지 퍼지는 울림으로 잠든 도시를 깨운다.',col:'#2ec4b6',col2:'#c8fff5'},
 {name:'지휘봉령',icon:'🪄',desc:'스승이 남긴 마지막 정령, 앙코르의 시작',lore:'세아의 스승이 남기고 간 지휘봉에 깃든 정령. 열여섯 정령이 모두 깨어날 때 마지막 앙코르 악장을 울린다.',col:'#ff6ec7',col2:'#ffd6f2'}
];

const CFG={num:'077',slug:'rhythm-orchestra',v:2,title:'음악 악단 ULTRA v2.0',
 palette:{bg1:'#1d3557',bg2:'#457b9d',ground:'#14213d',accent:'#fca311',accent2:'#e63946',ink:'#ffffff',hero:'#fca311',hero2:'#e63946',enemy:'#a8dadc',enemy2:'#f1faee'},
 actions:['D','F','J','K'],keymap:{d:0,f:1,j:2,k:3},noJoy:true,
 chapters:VENUES.map(v=>({name:v.name,sub:v.sub})),collect:SPIRITS,halftone:true,
 scale:[0,3,5,7,10,12],root:58,bpm:98};
/* ===== 유틸 ===== */
const TAU=Math.PI*2;
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a), irand=(a,b)=>Math.floor(rand(a,b+1));
const choice=a=>a[Math.floor(Math.random()*a.length)];
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeBack=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
const easeOutBack=t=>{const c=1.9;return 1+c*Math.pow(t-1,3)+c*1.3*Math.pow(t-1,2);};
function hexRGB(h){if(h[0]!=='#')h='#888888';h=h.slice(1);if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[(n>>16)&255,(n>>8)&255,n&255];}
function mix(c1,c2,t){const a=hexRGB(c1),b=hexRGB(c2);return 'rgb('+a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')+')';}
function rgba(c,a){const v=hexRGB(c);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function seeded(s){let x=(s*9301+49297)%233280;return()=>{x=(x*9301+49297)%233280;return x/233280;};}
const fmt=n=>Math.floor(n).toLocaleString('ko-KR');
function escH(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');}
/* ================= GameFX v2 ================= */
/* ================= GameFX v2: 파티클·금가루·음표 파편·링·플로터·셰이크·히트스톱 ================= */
const GameFX={
 parts:[],floats:[],rings:[],ghosts:[],waves:[],
 get fxAccent(){return (window.__fxAccent||'#ffd166');},
 burst(x,y,col,n,spd,life,size,grav){for(let i=0;i<(n||12);i++){const a=rand(0,Math.PI*2),s=rand(.3,1)*(spd||160);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,t:0,life:rand(.5,1)*(life||.55),
   col,size:rand(.5,1.2)*(size||4),grav:grav===undefined?260:grav,shape:Math.random()<.32?'star':'dot',spin:rand(0,6)});}},
 goldDust(x,y,col,n){for(let i=0;i<(n||18);i++){const a=rand(-Math.PI,0),s=rand(40,240);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-30,t:0,life:rand(.55,1.15),
   col:col||'#ffd166',size:rand(1.5,3.8),grav:140,shape:i%3===0?'note':'dust',spin:rand(0,6)});}},
 noteBurst(x,y,col,n,spd){for(let i=0;i<(n||8);i++){const a=rand(-Math.PI*0.9,-Math.PI*0.1),s=rand(.5,1)*(spd||210);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,life:rand(.5,.85),col,size:rand(3,5.5),grav:80,shape:'note',spin:rand(-2,2)});}},
 sparks(x,y,ang,col,n){for(let i=0;i<(n||10);i++){const a=ang+rand(-.7,.7),s=rand(120,340);
  this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,t:0,life:rand(.15,.35),col,size:rand(2,4),grav:0,shape:'line',spin:0});}},
 ring(x,y,col,maxR,life,lw){this.rings.push({x,y,col,t:0,life:life||.45,maxR:maxR||70,lw:lw||3.5});},
 floater(x,y,text,col,size){this.floats.push({x:x+rand(-6,6),y,text,col:col||'#fff',size:size||15,t:0,life:.95});},
 wave(x,y,col,maxR,life){this.waves.push({x,y,col,t:0,life:life||.55,maxR:maxR||160});},
 ghost(x,y,draw){this.ghosts.push({x,y,draw,t:0,life:.28});},
 shake(n){G.shake=Math.max(G.shake,n);},
 hitstop(sec){G.hitstop=Math.max(G.hitstop,sec);},
 slowmo(sec,scale){G.slowmo=Math.max(G.slowmo,sec);G.slowScale=scale||0.25;},
 flash(col,a){G.flash=Math.max(G.flash,a||.5);G.flashCol=col||'#fff';},
 update(dt){for(const p of this.parts){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=p.grav*dt;p.vx*=.985;p.spin+=dt*3;}
  this.parts=this.parts.filter(p=>p.t<p.life);
  for(const f of this.floats){f.t+=dt;f.y-=46*dt;}
  this.floats=this.floats.filter(f=>f.t<f.life);
  for(const r of this.rings)r.t+=dt;this.rings=this.rings.filter(r=>r.t<r.life);
  for(const w of this.waves)w.t+=dt;this.waves=this.waves.filter(w=>w.t<w.life);
  for(const g of this.ghosts)g.t+=dt;this.ghosts=this.ghosts.filter(g=>g.t<g.life);},
 clear(){this.parts=[];this.floats=[];this.rings=[];this.ghosts=[];this.waves=[];},
 draw(c){
  for(const w of this.waves){const t=Math.max(0,w.t/w.life);c.save();c.globalCompositeOperation='lighter';
   const g=c.createRadialGradient(w.x,w.y,Math.max(1,w.maxR*easeOut(t)*.55),w.x,w.y,w.maxR*easeOut(t));
   g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(.8,rgba(w.col,.22*(1-t)));g.addColorStop(1,'rgba(0,0,0,0)');
   c.fillStyle=g;c.beginPath();c.arc(w.x,w.y,w.maxR*easeOut(t),0,TAU);c.fill();c.restore();}
  for(const r of this.rings){const t=Math.max(0,r.t/r.life);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.85*(1-t);
   c.strokeStyle=r.col;c.lineWidth=r.lw*(1-t)+1;c.beginPath();c.arc(r.x,r.y,r.maxR*easeOut(t),0,TAU);c.stroke();c.restore();}
  for(const p of this.parts){const t=Math.max(0,p.t/p.life);c.save();c.globalAlpha=1-t*t;
   if(p.shape==='line'){c.strokeStyle=p.col;c.lineWidth=2;c.beginPath();c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.03,p.y-p.vy*.03);c.stroke();}
   else if(p.shape==='star'){c.fillStyle=p.col;starPath(c,p.x,p.y,p.size*1.8,p.size*.75,p.spin);c.fill();}
   else if(p.shape==='dust'){c.globalCompositeOperation='lighter';c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1-t*.5),0,TAU);c.fill();}
   else if(p.shape==='note'){c.fillStyle=p.col;c.save();c.translate(p.x,p.y);c.rotate(p.spin*.4);noteGlyph(c,p.size*1.3);c.restore();}
   else{c.fillStyle=p.col;c.beginPath();c.arc(p.x,p.y,p.size*(1-t*.6),0,TAU);c.fill();}
   c.restore();}
  c.textAlign='center';for(const f of this.floats){const t=f.t/f.life;
   c.save();c.globalAlpha=t<.7?1:1-(t-.7)/.3;
   c.font='900 '+f.size+'px system-ui,sans-serif';
   c.lineWidth=3.5;c.strokeStyle='rgba(0,0,0,.65)';c.strokeText(f.text,f.x,f.y);
   c.fillStyle=f.col;c.fillText(f.text,f.x,f.y);c.restore();}
 }
};
function starPath(c,x,y,rO,rI,rot){c.beginPath();for(let i=0;i<10;i++){const r=i%2?rI:rO,a=rot+i*Math.PI/5-Math.PI/2;
 const px=x+Math.cos(a)*r,py=y+Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}
function noteGlyph(c,r){ // ♪ 음표 (원점 기준)
 c.beginPath();c.ellipse(-r*.35,r*.75,r*.55,r*.4,-.4,0,TAU);c.fill();
 c.lineWidth=Math.max(1.5,r*.16);c.strokeStyle=c.fillStyle;c.beginPath();c.moveTo(r*.15,r*.7);c.lineTo(r*.15,-r*.95);c.stroke();
 c.beginPath();c.moveTo(r*.15,-r*.95);c.quadraticCurveTo(r*1.15,-r*.8,r*.8,-r*.1);c.quadraticCurveTo(r*.9,-r*.55,r*.15,-r*.55);c.closePath();c.fill();}
/* ===================================================================== GameArt A ===================================================================== */
/* =====================================================================
   GameArt A — 글로우 스프라이트 · 하프톤 · 공연장 6곳 아키텍처 · 오케스트라/지휘자 · 정령 심볼
   ===================================================================== */
function lg(c,x0,y0,x1,y1,stops){const g=c.createLinearGradient(x0,y0,x1,y1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;}
function rg(c,x0,y0,r0,x1,y1,r1,stops){const g=c.createRadialGradient(x0,y0,r0,x1,y1,r1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;}
function poly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();}
function rrect(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function snowflake(c,x,y,r,rot,col,lw){c.save();c.translate(x,y);c.rotate(rot||0);c.strokeStyle=col;c.lineWidth=lw||1.2;c.lineCap='round';
 for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-r);c.moveTo(0,-r*.55);c.lineTo(r*.28,-r*.78);c.moveTo(0,-r*.55);c.lineTo(-r*.28,-r*.78);c.stroke();}c.restore();}

const GameArt={
 _glow:{},_ht:{},_bg:{},
 glow(col){let g=this._glow[col];if(g)return g;const s=128;g=newCanvasEl();g.width=g.height=s;const x=g.getContext('2d');
  const gr=x.createRadialGradient(s/2,s/2,0,s/2,s/2,s/2);gr.addColorStop(0,rgba(col,1));gr.addColorStop(.32,rgba(col,.6));gr.addColorStop(.68,rgba(col,.16));gr.addColorStop(1,rgba(col,0));
  x.fillStyle=gr;x.fillRect(0,0,s,s);this._glow[col]=g;return g;},
 addGlow(c,x,y,r,col,a){const g=this.glow(col);c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a===undefined?1:a;c.drawImage(g,x-r,y-r,r*2,r*2);c.restore();},
 htTile(col,spacing,dot){const key=col+'|'+spacing+'|'+dot;let t=this._ht[key];if(t)return t;
  const s=Math.max(3,Math.round(spacing)),k=Math.max(2,Math.round(s*dot/2)*2);
  t=newCanvasEl();t.width=t.height=k;const x=t.getContext('2d');x.fillStyle=col;
  const r=Math.max(.55,k*.2);const d=[[0,0],[k/2,0],[0,k/2],[k/2,k/2],[k,0],[0,k],[k,k],[k/2,k],[k,k/2]];
  for(const [px,py] of d){x.beginPath();x.arc(px,py,r,0,TAU);x.fill();}
  this._ht[key]=t;return t;},
 halftone(c,x,y,w,h,col,spacing,dot,alpha){c.save();c.globalAlpha=alpha;c.fillStyle=c.createPattern(this.htTile(col,spacing,dot),'repeat');c.fillRect(x,y,w,h);c.restore();},
 hidpi(w,h){const k=newCanvasEl();k.width=Math.max(1,Math.round(w*DPR));k.height=Math.max(1,Math.round(h*DPR));
  const x=k.getContext('2d');x.scale(DPR,DPR);return {cv:k,c:x};},
 clearCache(){this._bg={};},

 /* ---------- 공연장 정적 배경 캐시 ---------- */
 venueBg(vIdx,w,h){const key='v'+vIdx+'|'+Math.round(w)+'|'+Math.round(h)+'|'+DPR;let it=this._bg[key];if(it)return it;
  const {cv:cvs,c}=this.hidpi(w,h);c.save();this.paintVenue(c,vIdx,w,h);c.restore();this._bg[key]={cv:cvs};return this._bg[key];},
 paintVenue(c,v,W,H){switch(v){case 0:this.pVenueJazz(c,W,H);break;case 1:this.pVenueOpera(c,W,H);break;case 2:this.pVenueGlass(c,W,H);break;
  case 3:this.pVenueRoof(c,W,H);break;case 4:this.pVenueCathedral(c,W,H);break;default:this.pVenueAmphi(c,W,H);}},

 /* ===== 0. 지하 재즈 바 ===== */
 pVenueJazz(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#0a0714'],[.45,'#1c1028'],[1,'#2a1636']]);c.fillRect(0,0,W,H);
  // 벽돌 질감
  const rnd=seeded(11);const bh=Math.max(13,H*.03);
  for(let y=0;y<H*.82;y+=bh){const off=((y/bh)|0)%2?bh*.9:0;
   for(let x=-bh;x<W;x+=bh*1.9){const v0=rnd();c.fillStyle=v0>.85?'rgba(244,185,66,.055)':(v0>.5?'rgba(255,255,255,.022)':'rgba(0,0,0,.16)');
    c.fillRect(x+off+1,y+1,bh*1.9-2,bh-2);}}
  // 무대 뒷벽 패널 (따뜻한 나무)
  const px0=W*.16,px1=W*.84,py0=H*.05,py1=H*.5;
  c.fillStyle=lg(c,0,py0,0,py1,[[0,'#3a1c3c'],[.6,'#5a2a3a'],[1,'#2a1326']]);
  c.beginPath();c.moveTo(px0,py1);c.lineTo(px0,py0+26);c.quadraticCurveTo(W/2,py0-26,px1,py0+26);c.lineTo(px1,py1);c.closePath();c.fill();
  c.strokeStyle='rgba(244,185,66,.5)';c.lineWidth=2.2;c.stroke();
  for(let i=1;i<7;i++){const xx=lerp(px0,px1,i/7);c.strokeStyle='rgba(0,0,0,.25)';c.lineWidth=1.5;c.beginPath();c.moveTo(xx,py0+8);c.lineTo(xx,py1);c.stroke();}
  // 무대 위 아치 조명
  c.fillStyle=rg(c,W/2,H*.3,4,W/2,H*.3,W*.3,[[0,'rgba(255,207,106,.32)'],[1,'rgba(255,207,106,0)']]);c.fillRect(px0,py0,W*.68,py1-py0);
  // 천장 빔 + 배관
  c.fillStyle='#06040c';c.fillRect(0,0,W,H*.03);
  c.fillStyle=lg(c,0,H*.03,0,H*.055,[[0,'#4a3a52'],[.5,'#221828'],[1,'#0c0812']]);c.fillRect(0,H*.03,W,H*.02);
  for(let x=W*.06;x<W;x+=W*.14){c.fillStyle='#120c18';c.beginPath();c.arc(x,H*.04,H*.008,0,TAU);c.fill();}
  // 왼쪽 네온 JAZZ 간판 프레임
  c.save();c.translate(W*.17,H*.19);c.rotate(-.1);
  c.fillStyle='rgba(10,6,16,.85)';c.strokeStyle='#e5483f';c.lineWidth=2.4;rrect(c,-W*.1,-H*.035,W*.2,H*.07,8);c.fill();c.stroke();
  c.restore();
  // 오른쪽 포스터 2장
  for(const [i,x,y] of [[0,W*.84,H*.2],[1,W*.85,H*.33]]){
   c.save();c.translate(x,y);c.rotate(i? .06:-.05);
   const pw=W*.105,ph=H*.1;
   c.fillStyle=i?'#1c2440':'#3c1a24';c.strokeStyle='rgba(247,236,214,.5)';c.lineWidth=1.8;c.fillRect(-pw/2,-ph/2,pw,ph);c.strokeRect(-pw/2,-ph/2,pw,ph);
   c.fillStyle=i?'#f4b942':'#e9d8b8';c.font='900 '+Math.round(H*.022)+'px system-ui';c.textAlign='center';c.fillText(i?'LIVE':'JAZZ',0,-ph*.08);
   c.fillStyle='rgba(247,236,214,.55)';c.fillRect(-pw*.34,ph*.06,pw*.68,2);c.fillRect(-pw*.28,ph*.18,pw*.56,2);
   if(!i){c.strokeStyle='#f4b942';c.lineWidth=2;c.beginPath();c.moveTo(-pw*.3,ph*.28);c.quadraticCurveTo(0,ph*.02,pw*.3,ph*.28);c.stroke();}
   c.restore();}
  // 스피커 스택 좌우
  for(const sx of [W*.06,W*.94]){const sw=W*.13,sh=H*.13;c.fillStyle='#0e0a16';c.strokeStyle='rgba(244,185,66,.3)';c.lineWidth=1.8;
   rrect(c,sx-sw/2,H*.62-sw,sw,sh,6);c.fill();c.stroke();
   for(const [oy,rr] of [[-sw*.45,sw*.3],[-sw*.02,sw*.36]]){c.fillStyle='#1c1426';c.beginPath();c.arc(sx,H*.62+oy,rr,0,TAU);c.fill();c.stroke();
    c.fillStyle='rgba(244,185,66,.55)';c.beginPath();c.arc(sx,H*.62+oy,rr*.34,0,TAU);c.fill();}}
  // 바 카운터 (왼쪽 아래) + 병들
  c.fillStyle='#0a0612';c.fillRect(0,H*.7,W*.22,H*.3);
  c.fillStyle=lg(c,0,H*.7,0,H*.76,[[0,'#6a3f2e'],[1,'#2a160e']]);c.fillRect(0,H*.7,W*.22,H*.05);
  const rb=seeded(23);
  for(let i=0;i<6;i++){const bx=W*.02+i*W*.032,by=H*.7;const colr=['#e5483f','#2ec4b6','#f4b942','#9b5de5','#7fe3c4','#ff9f43'][i];
   c.fillStyle=rgba(colr,.75);c.fillRect(bx,by-H*.045,rb()*3+4,H*.045);
   c.fillRect(bx+1,by-H*.062,3,H*.02);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(bx+2,by-H*.04,1.4,H*.03);}
  // 바닥
  c.fillStyle=lg(c,0,H*.72,0,H,[[0,'#1a0f1e'],[1,'#07040c']]);c.fillRect(0,H*.72,W,H*.28);
  c.fillStyle='rgba(244,185,66,.08)';c.fillRect(0,H*.72,W,2);
  // 정적 하프톤
  this.halftone(c,0,0,W,H,'#05030a',7,.6,.16);
  this.halftone(c,W*.55,0,W*.45,H,'#ffd98a',9,.55,.05);
 },
 pVenueJazzFX(c,W,H,t,beat){
  c.save();c.globalCompositeOperation='lighter';
  // 무대 원형 백라이트
  const pu=.5+.5*Math.sin(t*1.2);
  this.addGlow(c,W/2,H*.3,W*.34,'#ff8a4a',.16+.08*beat);
  // 네온 JAZZ (깜빡임)
  const flick=(Math.sin(t*13)>-.86?1:.25)*(Math.sin(t*3.1)>.2?1:.7);
  c.save();c.translate(W*.17,H*.19);c.rotate(-.1);c.textAlign='center';
  c.font='900 '+Math.round(H*.042)+'px system-ui,sans-serif';
  c.globalAlpha=.35*flick;c.fillStyle='#ff5a4a';c.fillText('JAZZ',0,H*.015);
  c.globalAlpha=flick;c.fillStyle='#ffd2a8';c.fillText('JAZZ',0,H*.015);c.restore();
  this.addGlow(c,W*.17,H*.19,W*.11,'#ff6a4a',.26*flick);
  // 매달린 램프 3개
  for(let i=0;i<3;i++){const lx=W*(.24+.26*i),len=H*(.055+.012*i);const sway=Math.sin(t*1.1+i*1.7)*.06;
   c.strokeStyle='rgba(10,6,14,.9)';c.lineWidth=2;c.beginPath();c.moveTo(lx,H*.03);c.lineTo(lx+sway*40,H*.03+len);c.stroke();
   const lxp=lx+sway*40,lyp=H*.03+len;
   c.fillStyle='#1a1020';c.beginPath();c.moveTo(lxp-11,lyp);c.lineTo(lxp+11,lyp);c.lineTo(lxp+17,lyp+13);c.lineTo(lxp-17,lyp+13);c.closePath();c.fill();
   this.addGlow(c,lxp,lyp+14,30,'#ffca6a',.85);
   c.fillStyle='#fff3c8';c.beginPath();c.arc(lxp,lyp+13,4.5,0,TAU);c.fill();
   // 빛기둥
   const g=lg(c,lxp,lyp,0,H*.62,[[0,'rgba(255,200,110,.16)'],[1,'rgba(255,200,110,0)']]);
   c.fillStyle=g;poly(c,[[lxp-10,lyp+8],[lxp+10,lyp+8],[lxp+W*.16,H*.62],[lxp-W*.16,H*.62]]);c.fill();}
  // 회전 스포트라이트
  for(const s of [-1,1]){const a=Math.sin(t*.5+s)*.35+s*.35;
   c.save();c.translate(W/2,H*.03);c.rotate(a);const g=lg(c,0,0,0,H*.65,[[0,'rgba(255,170,90,.20)'],[1,'rgba(255,170,90,0)']]);
   c.fillStyle=g;poly(c,[[-8,0],[8,0],[W*.14,H*.65],[-W*.14,H*.65]]);c.fill();c.restore();}
  c.restore();
  // 연기
  c.save();for(let i=0;i<5;i++){const sx=((i*83+t*14*(i%2?1:-1))%(W+160)+W+160)%(W+160)-80,sy=H*(.42+.05*i)+Math.sin(t*.6+i)*10;
   c.fillStyle=rgba('#ffd9a8',.035+.02*Math.sin(t+i));c.beginPath();c.ellipse(sx,sy,W*.22,H*.05,0,0,TAU);c.fill();}c.restore();
  // 먼지
  this.dust(c,W,H,t,'#ffd98a',14);
 },
 dust(c,W,H,t,col,n){c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<(n||12);i++){const r=seeded(300+i);const bx=r()*W,by=r()*H;
   const x=(bx+Math.sin(t*.5+i*1.7)*18+W)%W,y=(by+Math.cos(t*.4+i)*14+H)%H;
   const a=.18+.5*Math.abs(Math.sin(t*1.3+i*2.1));c.globalAlpha=a;c.fillStyle=col;c.beginPath();c.arc(x,y,.9+r()*1.6,0,TAU);c.fill();}
  c.restore();},

 /* ===== 1. 버려진 오페라 ===== */
 pVenueOpera(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#0e050c'],[.45,'#2a0a18'],[1,'#3a0d1c']]);c.fillRect(0,0,W,H);
  // 무대 안쪽 어둠
  c.fillStyle=rg(c,W/2,H*.36,10,W/2,H*.36,W*.34,[[0,'#2a0e20'],[.7,'#12060f'],[1,'rgba(8,3,8,0)']]);c.fillRect(0,0,W,H);
  // 스테이지 바닥 판자
  for(let i=0;i<7;i++){const y=H*(.56+i*.035);c.fillStyle=i%2?'rgba(232,185,74,.06)':'rgba(0,0,0,.2)';c.fillRect(W*.26,y,W*.48,H*.03);}
  // 커튼 좌우 (주름)
  for(const side of [0,1]){const x0=side?W*.79:0,x1=side?W:W*.21;const steps=7;
   for(let i=0;i<steps;i++){const xa=lerp(x0,x1,i/steps),xb=lerp(x0,x1,(i+1)/steps);
    c.fillStyle=i%2?'#8a1628':'#6b0f20';if(side)c.fillStyle=i%2?'#6b0f20':'#8a1628';
    c.fillRect(xa,0,xb-xa+1,H*.86);}
   // 주름 음영 곡선
   for(let i=0;i<steps;i++){const xx=lerp(x0,x1,(i+.5)/steps);c.strokeStyle='rgba(0,0,0,.32)';c.lineWidth=2;c.beginPath();
    c.moveTo(xx,0);c.quadraticCurveTo(xx+(side?6:-6)+Math.sin(i)*4,H*.4,xx+(side?2:-2),H*.86);c.stroke();}
   // 커튼 하단 골드 테두리
   c.fillStyle='#e8b94a';c.fillRect(Math.min(x0,x1),H*.855,Math.abs(x1-x0),4);}
  // 상단 발란스 커튼 (스캘럽)
  c.fillStyle='#7a1224';c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,H*.115);
  for(let i=5;i>=0;i--){const xc=W*(i+.5)/6;c.quadraticCurveTo(xc+W*.04,H*.155,xc-W/12,H*.115);}
  c.closePath();c.fill();
  for(let i=0;i<6;i++){const xc=W*(i+.5)/6;c.fillStyle='#e8b94a';c.beginPath();c.arc(xc,H*.142,3.2,0,TAU);c.fill();
   c.fillStyle='rgba(232,185,74,.5)';c.fillRect(xc-1,H*.146,2,H*.028);}
  // 프로시니엄 아치 (금색 기둥+아치)
  c.strokeStyle=lg(c,W*.21,0,W*.21,H,[[0,'#ffe08a'],[.5,'#b8842a'],[1,'#6b4a14']]);c.lineWidth=Math.max(7,W*.02);
  c.beginPath();c.moveTo(W*.215,H*.86);c.lineTo(W*.215,H*.2);c.quadraticCurveTo(W/2,H*-.02,W*.785,H*.2);c.lineTo(W*.785,H*.86);c.stroke();
  c.strokeStyle='rgba(255,240,190,.35)';c.lineWidth=1.6;c.beginPath();c.moveTo(W*.215-Math.max(4,W*.012),H*.2);c.quadraticCurveTo(W/2,H*.03,W*.785,H*.86);c.stroke();
  // 아치 장식
  for(const [ax,ay] of [[W*.5,H*.035],[W*.33,H*.065],[W*.67,H*.065]]){starPath(c,ax,ay,6,2.6,0);c.fillStyle='#ffe08a';c.fill();}
  // 샹들리에
  c.save();c.translate(W/2,H*.075);
  c.strokeStyle='#c89a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(0,-H*.075);c.lineTo(0,-14);c.stroke();
  for(const [rx,ry] of [[W*.085,H*.028],[W*.055,H*.018]]){c.strokeStyle='#e8b94a';c.lineWidth=2;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.stroke();}
  const rc=seeded(31);
  for(let i=0;i<14;i++){const a=i/14*TAU,xx=Math.cos(a)*W*.08,yy=Math.sin(a)*H*.025+4;
   c.fillStyle='rgba(255,246,220,.85)';c.beginPath();c.moveTo(xx,yy);c.lineTo(xx+3,yy+9);c.lineTo(xx,yy+15);c.lineTo(xx-3,yy+9);c.closePath();c.fill();
   if(rc()>.5){c.beginPath();c.moveTo(xx,yy+15);c.lineTo(xx,yy+21);c.strokeStyle='rgba(255,246,220,.6)';c.lineWidth=1.4;c.stroke();}}
  c.fillStyle='#ffe08a';c.beginPath();c.arc(0,0,5,0,TAU);c.fill();c.restore();
  // 좌우 발코니 박스
  for(const side of [0,1]){const bx=side?W*.9:W*.1;
   c.fillStyle='rgba(12,5,10,.85)';rrect(c,bx-W*.085,H*.3,W*.17,H*.075,4);c.fill();
   c.strokeStyle='#c89a3a';c.lineWidth=2.4;c.beginPath();c.moveTo(bx-W*.085,H*.375);c.quadraticCurveTo(bx,H*.4,bx+W*.085,H*.375);c.stroke();
   c.fillStyle='rgba(232,185,74,.6)';c.fillRect(bx-W*.085,H*.3,W*.17,3);}
  // 먼지 낀 바닥
  c.fillStyle=lg(c,0,H*.82,0,H,[[0,'rgba(10,4,10,.4)'],[1,'#08040a']]);c.fillRect(0,H*.82,W,H*.18);
  this.halftone(c,0,0,W,H,'#0a0308',8,.55,.2);
  this.halftone(c,W*.3,H*.1,W*.4,H*.6,'#ffd98a',10,.5,.04);
 },
 pVenueOperaFX(c,W,H,t,beat){
  // 커튼 흔들림
  c.save();c.strokeStyle='rgba(255,200,160,.07)';c.lineWidth=3;
  for(const side of [0,1]){for(let i=0;i<5;i++){const u=(i+.5)/5;const xx=side?lerp(W*.79,W,u):lerp(0,W*.21,u);
   const sw=Math.sin(t*1.4+i*1.1+side*2)*6*(1+beat);
   c.beginPath();c.moveTo(xx,0);c.quadraticCurveTo(xx+sw,H*.45,xx+sw*.4,H*.86);c.stroke();}}
  c.restore();
  c.save();c.globalCompositeOperation='lighter';
  // 샹들리에 트윙클
  this.addGlow(c,W/2,H*.1,W*.2,'#ffcf8a',.14+.1*beat);this.addGlow(c,W/2,H*.085,W*.1,'#fff3d0',.22+.14*beat);
  const rc=seeded(41);for(let i=0;i<10;i++){const a=rc()*TAU,rr=.4+rc()*.55;const gx=W/2+Math.cos(a)*W*.085*rr,gy=H*.085+Math.sin(a)*H*.028*rr;
   const tw=.3+.7*Math.abs(Math.sin(t*2.2+i));c.globalAlpha=tw*.8;c.fillStyle='#fff8e0';c.beginPath();c.arc(gx,gy,1.6,0,TAU);c.fill();}
  c.globalAlpha=1;
  // 중앙 스포트라이트 원뿔
  c.fillStyle=lg(c,W/2,H*.055,0,H*.7,[[0,'rgba(255,190,140,.16)'],[1,'rgba(255,190,140,0)']]);
  poly(c,[[W*.47,H*.06],[W*.53,H*.06],[W*.76,H*.72],[W*.24,H*.72]]);c.fill();
  // 먼지 줄기
  for(let i=0;i<3;i++){const bx=W*(.35+.15*i)+Math.sin(t*.3+i)*10;
   c.fillStyle=lg(c,bx,0,bx-30,H*.8,[[0,'rgba(255,220,170,.11)'],[1,'rgba(255,220,170,0)']]);
   poly(c,[[bx-5,0],[bx+7,0],[bx+52,H*.8],[bx-4,H*.8]]);c.fill();}
  c.restore();
  this.dust(c,W,H,t,'#ffe0b0',12);
 },

 /* ===== 2. 유리 온실 홀 ===== */
 pVenueGlass(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#03121a'],[.5,'#0a2f3a'],[1,'#12564a']]);c.fillRect(0,0,W,H);
  // 달 (유리 돔 너머)
  c.fillStyle=rg(c,W*.72,H*.17,H*.05,W*.72,H*.17,H*.19,[[0,'rgba(220,255,246,.42)'],[.4,'rgba(150,230,220,.14)'],[1,'rgba(150,230,220,0)']]);c.fillRect(0,0,W,H*.6);
  c.fillStyle='#e6fff6';c.beginPath();c.arc(W*.72,H*.17,H*.1,0,TAU);c.fill();
  c.fillStyle='rgba(170,220,212,.5)';c.beginPath();c.arc(W*.72-H*.025,H*.17-H*.02,H*.02,0,TAU);c.fill();
  c.beginPath();c.arc(W*.72+H*.03,H*.17+H*.025,H*.028,0,TAU);c.fill();
  // 돔 유리 패널 + 철제 리브
  const cx=W/2,cy=H*.78,R=W*.72;
  c.save();c.beginPath();c.arc(cx,cy,R,Math.PI,0);c.closePath();c.clip();
  c.fillStyle=lg(c,0,0,0,H*.78,[[0,'rgba(127,227,196,.22)'],[.6,'rgba(70,160,150,.10)'],[1,'rgba(20,70,70,.05)']]);c.fillRect(0,0,W,H*.8);
  // 패널 무늬 (가로 아치 + 세로 리브)
  c.strokeStyle='rgba(190,255,238,.28)';c.lineWidth=1.6;
  for(let i=1;i<=5;i++){const r=R*i/5;c.beginPath();c.arc(cx,cy,r,Math.PI,0);c.stroke();}
  for(let i=1;i<12;i++){const a=Math.PI+i/12*Math.PI;c.beginPath();c.moveTo(cx+Math.cos(a)*R*.2,cy+Math.sin(a)*R*.2);c.lineTo(cx+Math.cos(a)*R*1.02,cy+Math.sin(a)*R*1.02);c.stroke();}
  // 유리 광택 빗금
  for(let i=0;i<8;i++){const a=Math.PI*(.12+i*.1);c.strokeStyle='rgba(255,255,255,.10)';c.lineWidth=4;
   c.beginPath();c.moveTo(cx+Math.cos(a)*R*.5,cy+Math.sin(a)*R*.5);c.lineTo(cx+Math.cos(a+.06)*R*.78,cy+Math.sin(a+.06)*R*.78);c.stroke();}
  c.restore();
  // 돔 프레임 두께
  c.strokeStyle='rgba(200,255,240,.5)';c.lineWidth=4;c.beginPath();c.arc(cx,cy,R,Math.PI,0);c.stroke();
  // 매달린 덩굴 + 잎
  const rv=seeded(53);
  for(const [sx,len] of [[W*.06,H*.32],[W*.14,H*.24],[W*.88,H*.3],[W*.95,H*.22],[W*.3,H*.12]]){
   c.strokeStyle='#2c7a62';c.lineWidth=3;c.beginPath();c.moveTo(sx,0);c.quadraticCurveTo(sx+(rv()-.5)*30,H*len*.5,sx+(rv()-.5)*40,H*len);c.stroke();
   for(let i=0;i<5;i++){const ly=H*len*(i+1)/6,lx=sx+Math.sin(i*1.4+sx)*12;
    c.fillStyle=i%2?'#3a9a7c':'#2a7a64';c.beginPath();c.ellipse(lx+8,ly,9,4,i*.7- .4,0,TAU);c.fill();
    c.beginPath();c.ellipse(lx-8,ly+4,9,4,-i*.7+.5,0,TAU);c.fill();}}
  // 얼음 샹들리에
  c.save();c.translate(W/2,H*.1);
  for(let i=0;i<7;i++){const xx=(i-3)*W*.024,len=H*(.05+ (i%3)*.02);
   c.fillStyle='rgba(210,255,250,.75)';c.beginPath();c.moveTo(xx-4,0);c.lineTo(xx+4,0);c.lineTo(xx+1.5,len);c.lineTo(xx-1.5,len);c.closePath();c.fill();
   c.strokeStyle='rgba(255,255,255,.6)';c.lineWidth=1;c.stroke();}
  c.fillStyle='rgba(230,255,250,.9)';c.beginPath();c.ellipse(0,0,W*.075,4,0,0,TAU);c.fill();c.restore();
  // 화분 + 고사리 실루엣 좌우 하단
  for(const side of [0,1]){const bx=side?W*.9:W*.1,by=H*.78;
   c.fillStyle='#0c3a33';c.beginPath();c.moveTo(bx-W*.07,by+H*.08);c.lineTo(bx-W*.055,by);c.lineTo(bx+W*.055,by);c.lineTo(bx+W*.07,by+H*.08);c.closePath();c.fill();
   c.strokeStyle='#12493f';c.lineWidth=4;c.lineCap='round';
   for(let i=0;i<6;i++){const a=-Math.PI/2+(i-2.5)*.36;c.beginPath();c.moveTo(bx,by);c.quadraticCurveTo(bx+Math.cos(a)*W*.1,by+Math.sin(a)*H*.1,bx+Math.cos(a)*W*.17,by+Math.sin(a)*H*.16);c.stroke();
    c.fillStyle='#1d6a58';c.beginPath();c.ellipse(bx+Math.cos(a)*W*.14,by+Math.sin(a)*H*.13,9,4,a,0,TAU);c.fill();}}
  // 서리 결정
  const rf=seeded(57);for(let i=0;i<16;i++){const fx=rf()*W,fy=rf()*H*.62;if(fy>H*.55&&rf()>.5)continue;
   snowflake(c,fx,fy,4+rf()*7,rf()*3,'rgba(220,255,250,.45)',1.1);}
  // 바닥
  c.fillStyle=lg(c,0,H*.78,0,H,[[0,'#0a2a2a'],[1,'#041414']]);c.fillRect(0,H*.78,W,H*.22);
  this.halftone(c,0,0,W,H,'#020c0c',8,.55,.17);
  this.halftone(c,0,0,W*.55,H*.5,'#b9fff0',10,.5,.05);
 },
 pVenueGlassFX(c,W,H,t,beat){
  c.save();c.globalCompositeOperation='lighter';
  // 달빛 광선
  for(let i=0;i<3;i++){const bx=W*(.62+.09*i)+Math.sin(t*.4+i)*8;
   c.fillStyle=lg(c,bx,H*.2,bx-W*.14,H*.85,[[0,'rgba(180,255,240,.15)'],[1,'rgba(180,255,240,0)']]);
   poly(c,[[bx-10,H*.2],[bx+14,H*.2],[bx-W*.05,H*.85],[bx-W*.22,H*.85]]);c.fill();}
  this.addGlow(c,W*.72,H*.17,H*.24,'#b9fff0',.18+.12*beat);
  this.addGlow(c,W/2,H*.1,W*.14,'#d8fff8',.2+.16*beat);
  // 유리 반짝임
  for(let i=0;i<4;i++){const ph=(t*.35+i*.27)%1;const gx=W*(.1+.2*i+.16*ph),gy=H*(.12+.13*i);
   c.globalAlpha=Math.sin(ph*Math.PI)*.55;c.strokeStyle='#ffffff';c.lineWidth=2;c.beginPath();c.moveTo(gx-8,gy+8);c.lineTo(gx+8,gy-8);c.stroke();
   c.beginPath();c.moveTo(gx+2,gy+6);c.lineTo(gx+10,gy-2);c.stroke();}
  c.restore();
  // 눈결정/서리 입자
  c.save();for(let i=0;i<14;i++){const r=seeded(60+i);const x=((r()*W+t*(6+r()*10))%(W+20))-10,y=((r()*H*.8+t*(10+r()*14))%(H*.82));
   c.globalAlpha=.25+.4*r();c.fillStyle='#e8fffb';c.beginPath();c.arc(x,y,1+r()*1.6,0,TAU);c.fill();}
  c.restore();
 },

 /* ===== 3. 옥상 브라스 클럽 ===== */
 pVenueRoof(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#120a24'],[.35,'#3a1438'],[.62,'#8a2f46'],[.8,'#c8583a'],[1,'#241028']]);c.fillRect(0,0,W,H);
  // 별
  const rs=seeded(71);for(let i=0;i<46;i++){const sx=rs()*W,sy=rs()*H*.38;c.fillStyle='rgba(255,240,220,'+(.25+rs()*.5)+')';c.beginPath();c.arc(sx,sy,.6+rs()*1.3,0,TAU);c.fill();}
  // 달
  c.fillStyle=rg(c,W*.2,H*.16,H*.03,W*.2,H*.16,H*.16,[[0,'rgba(255,200,120,.4)'],[1,'rgba(255,200,120,0)']]);c.fillRect(0,0,W*.5,H*.45);
  c.fillStyle='#ffd98a';c.beginPath();c.arc(W*.2,H*.16,H*.065,0,TAU);c.fill();
  // 원경 스카이라인
  const r1=seeded(73);let x=0;while(x<W){const bw=W*(.05+r1()*.07),bh=H*(.12+r1()*.2);c.fillStyle='rgba(58,22,64,.9)';c.fillRect(x,H*.62-bh,bw,bh+H*.2);
   for(let wy=H*.62-bh+8;wy<H*.62-6;wy+=11)for(let wx=x+4;wx<x+bw-5;wx+=9){if(r1()>.62)c.fillStyle='rgba(255,214,120,.6)';else c.fillStyle='rgba(0,0,0,.25)';c.fillRect(wx,wy,4,5);}
   x+=bw+2;}
  // 근경 스카이라인
  const r2=seeded(79);x=-10;while(x<W){const bw=W*(.08+r2()*.1),bh=H*(.06+r2()*.13);c.fillStyle='#1a0b26';c.fillRect(x,H*.72-bh,bw,bh+H*.1);
   for(let wy=H*.72-bh+7;wy<H*.72-4;wy+=12)for(let wx=x+5;wx<x+bw-6;wx+=11){if(r2()>.7){c.fillStyle=r2()>.5?'rgba(255,196,90,.75)':'rgba(255,120,90,.55)';c.fillRect(wx,wy,5,5);}}
   x+=bw+3;}
  // 급수탑 (오른쪽)
  c.save();c.translate(W*.86,H*.44);
  c.fillStyle='#150a22';c.strokeStyle='rgba(244,185,66,.25)';c.lineWidth=1.5;
  for(const lx of [-18,18]){c.beginPath();c.moveTo(lx-6,H*.14);c.lineTo(lx*.4,0);c.lineTo(lx+6,H*.14);c.stroke();}
  c.fillStyle='#1c0e2c';rrect(c,-20,-H*.075,40,H*.085,4);c.fill();c.stroke();
  poly(c,[[-24,-H*.075],[0,-H*.115],[24,-H*.075]]);c.fill();c.stroke();c.restore();
  // 네온 브라스 간판 (왼쪽)
  c.save();c.translate(W*.22,H*.3);c.rotate(-.045);
  c.fillStyle='rgba(12,6,20,.9)';c.strokeStyle='#f4b942';c.lineWidth=2.6;rrect(c,-W*.135,-H*.06,W*.27,H*.12,10);c.fill();c.stroke();
  // 트럼펫 아이콘
  c.strokeStyle='#ffcf6a';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(-W*.07,H*.012);c.lineTo(W*.015,H*.012);c.stroke();
  c.beginPath();c.moveTo(W*.015,H*.012);c.quadraticCurveTo(W*.04,H*.012,W*.055,-H*.02);c.stroke();
  c.beginPath();c.moveTo(W*.055,-H*.02);c.lineTo(W*.085,-H*.045);c.moveTo(W*.055,-H*.02);c.lineTo(W*.09,-H*.005);c.stroke();
  for(const vx of [-.045,-.03,-.015]){c.beginPath();c.moveTo(W*vx,H*.012);c.lineTo(W*vx,H*.03);c.stroke();}
  c.fillStyle='#ffe7b8';c.font='900 '+Math.round(H*.022)+'px system-ui';c.textAlign='center';c.fillText('BRASS',0,H*.052);
  c.restore();
  // 전구 줄 (2줄 카테나리)
  c.strokeStyle='rgba(20,10,26,.8)';c.lineWidth=1.6;
  for(const [y0,yo] of [[H*.02,H*.05],[H*.06,H*.035]]){c.beginPath();c.moveTo(0,y0);c.quadraticCurveTo(W/2,yo*3,y0<H*.03?W:W*.82,y0);c.stroke();}
  // 옥상 바닥/난간
  c.fillStyle=lg(c,0,H*.72,0,H,[[0,'#2a1234'],[1,'#0d0616']]);c.fillRect(0,H*.72,W,H*.28);
  c.fillStyle='rgba(244,185,66,.14)';c.fillRect(0,H*.72,W,3);
  for(let px=W*.04;px<W;px+=W*.11){c.fillStyle='rgba(10,5,16,.8)';c.fillRect(px,H*.64,W*.012,H*.09);}
  c.fillStyle='rgba(10,5,16,.8)';c.fillRect(0,H*.64,W,H*.012);
  this.halftone(c,0,0,W,H,'#0a0512',8,.55,.16);
  this.halftone(c,W*.5,0,W*.5,H*.5,'#ffd08a',10,.5,.05);
 },
 pVenueRoofFX(c,W,H,t,beat){
  c.save();c.globalCompositeOperation='lighter';
  // 전구 점멸 (체이스)
  const nb=12;for(let i=0;i<nb;i++){const u=(i+.5)/nb;const bx=u*W,by=H*.02+Math.sin(u*Math.PI)*(H*.055)+Math.sin(u*Math.PI)*H*.03;
   const on=.35+.65*Math.abs(Math.sin(t*2.4-i*.55));
   this.addGlow(c,bx,by,11,'#ffd070',on*.8);c.fillStyle='rgba(255,240,200,'+on+')';c.beginPath();c.arc(bx,by,2.1,0,TAU);c.fill();}
  // 네온 깜빡임
  const fl=(Math.sin(t*9)>.1?1:.55);
  this.addGlow(c,W*.22,H*.3,W*.13,'#ffb040',.28*fl);
  c.save();c.translate(W*.22,H*.3);c.rotate(-.045);c.strokeStyle='rgba(255,214,120,'+(.55*fl)+')';c.lineWidth=2.6;
  rrect(c,-W*.135,-H*.06,W*.27,H*.12,10);c.stroke();c.restore();
  // 서치라이트
  for(const s of [0,1]){const a=-Math.PI*.86+Math.sin(t*.45+s*2.1)*.5;
   c.save();c.translate(W*(s?0:W),H*.66);c.rotate(a);c.fillStyle=lg(c,0,0,0,-H*.9,[[0,'rgba(255,220,150,.16)'],[1,'rgba(255,220,150,0)']]);
   poly(c,[[-7,0],[7,0],[W*.13,-H*.9],[-W*.13,-H*.9]]);c.fill();c.restore();}
  this.addGlow(c,W*.2,H*.16,H*.13,'#ffd98a',.15+.08*beat);
  c.restore();
  this.dust(c,W,H,t,'#ffd08a',12);
 },

 /* ===== 4. 대성당 파이프 ===== */
 pVenueCathedral(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#070518'],[.5,'#1a1140'],[1,'#2a1a54']]);c.fillRect(0,0,W,H);
  // 장미 창 (스테인드글라스)
  const rx=W/2,ry=H*.19,R=H*.135;
  c.save();c.translate(rx,ry);
  c.fillStyle='rgba(201,164,255,.10)';c.beginPath();c.arc(0,0,R*1.5,0,TAU);c.fill();
  const cols=['#c9a4ff','#5ab8ff','#f4b942','#f0705a','#7fe3c4','#e86aa8'];
  for(let ring=0;ring<2;ring++){const r1=R*(ring?.52:1),r0=R*(ring?.16:.52);const n=ring?6:12;
   for(let i=0;i<n;i++){const a0=i/n*TAU+(ring?.26:0),a1=a0+TAU/n*.92;
    c.fillStyle=rgba(cols[(i+ring*2)%cols.length],ring?.82:.7);
    c.beginPath();c.arc(0,0,r1,a0,a1);c.arc(0,0,r0,a1,a0,true);c.closePath();c.fill();
    c.strokeStyle='rgba(10,6,26,.9)';c.lineWidth=2;c.stroke();}}
  c.fillStyle='#ffe7a8';c.beginPath();c.arc(0,0,R*.16,0,TAU);c.fill();
  c.strokeStyle='rgba(230,220,255,.65)';c.lineWidth=3;c.beginPath();c.arc(0,0,R,0,TAU);c.stroke();
  c.beginPath();c.arc(0,0,R*.52,0,TAU);c.stroke();c.restore();
  // 고딕 아치 기둥 좌우
  for(const side of [0,1]){const bx=side?W*.93:W*.07;
   c.fillStyle=lg(c,bx-20,0,bx+20,0,[[0,'#2b2054'],[.5,'#4a3a86'],[1,'#1c143c']]);c.fillRect(bx-18,0,36,H*.86);
   c.fillStyle='rgba(255,255,255,.09)';for(let i=0;i<6;i++)c.fillRect(bx-12,H*(.08+i*.13),24,3);
   c.fillStyle='#3a2c6c';c.fillRect(bx-24,H*.06,48,10);c.fillRect(bx-24,H*.8,48,12);}
  // 파이프 오르간 (좌우 두 그룹)
  for(const side of [0,1]){const baseX=side?W*.76:W*.24;
   for(let i=0;i<7;i++){const px=baseX+(side?1:-1)*i*W*.033+ (i%2? -W*.004:0);const ph=H*(.12+.055*Math.abs(3-i))+H*.08;const pw=W*.03;
    c.fillStyle=lg(c,px-pw/2,0,px+pw/2,0,[[0,'#3b2e6e'],[.35,'#cfc2ff'],[.55,'#8e7fd0'],[1,'#2c2158']]);
    c.fillRect(px-pw/2,H*.56-ph,pw,ph);
    c.strokeStyle='rgba(10,6,26,.8)';c.lineWidth=1.6;c.strokeRect(px-pw/2,H*.56-ph,pw,ph);
    c.fillStyle='rgba(8,4,20,.85)';c.beginPath();c.moveTo(px-pw*.3,H*.56-ph*.14);c.quadraticCurveTo(px,H*.56-ph*.2,px+pw*.3,H*.56-ph*.14);c.lineTo(px+pw*.3,H*.56-ph*.08);c.lineTo(px-pw*.3,H*.56-ph*.08);c.closePath();c.fill();
    c.fillStyle='rgba(255,255,255,.30)';c.fillRect(px-pw*.28,H*.56-ph+4,pw*.12,ph-16);}
   c.fillStyle='#1c1440';c.fillRect(side?W*.755:W*.10,H*.56,W*.145,H*.035);}
  // 촛대 (양쪽)
  const rc=seeded(83);
  for(const side of [0,1]){const cx0=side?W*.82:W*.18,cy0=H*.72;
   c.fillStyle='#2a2054';c.fillRect(cx0-W*.05,cy0,W*.1,H*.012);
   for(let i=0;i<5;i++){const cx1=cx0+(i-2)*W*.023,ch=H*(.03+rc()*.03);
    c.fillStyle='#e9e2ff';c.fillRect(cx1-2.5,cy0-ch,5,ch);
    c.fillStyle='#ffcf6a';c.beginPath();c.ellipse(cx1,cy0-ch-4,2.6,4.6,0,0,TAU);c.fill();}}
  // 바닥
  c.fillStyle=lg(c,0,H*.76,0,H,[[0,'#120c30'],[1,'#060414']]);c.fillRect(0,H*.76,W,H*.24);
  this.halftone(c,0,0,W,H,'#06040f',8,.55,.18);
  this.halftone(c,0,0,W,H*.5,'#c9a4ff',11,.5,.04);
 },
 pVenueCathedralFX(c,W,H,t,beat){
  c.save();c.globalCompositeOperation='lighter';
  const rx=W/2,ry=H*.19,R=H*.135;
  this.addGlow(c,rx,ry,R*1.9,'#b18cff',.20+.1*beat);this.addGlow(c,rx,ry,R*1.1,'#ffe0b0',.25+.12*beat);
  // 빛줄기 (장미 창에서 내려오는 광선)
  for(let i=0;i<5;i++){const a=-Math.PI*(.12+i*.19)+Math.sin(t*.3+i)*.015;const bx=rx+Math.cos(-Math.PI/2+(i-2)*.38)*R*.6,by=ry+R*.6;
   const ex=bx+Math.cos(a)*H*.9,ey=by+Math.sin(a)*H*.9;
   c.fillStyle=lg(c,bx,by,ex,ey,[[0,'rgba(200,170,255,.16)'],[1,'rgba(200,170,255,0)']]);
   poly(c,[[bx-5,by],[bx+5,by],[ex+W*.06,ey],[ex-W*.06,ey]]);c.fill();}
  // 촛불 일렁임
  const rc=seeded(83);
  for(const side of [0,1]){const cx0=side?W*.82:W*.18,cy0=H*.72;
   for(let i=0;i<5;i++){const cxx=cx0+(i-2)*W*.023,ch=H*(.03+rc()*.03);
    const fl=.6+.4*Math.abs(Math.sin(t*7+i*2.3+side));this.addGlow(c,cxx,cy0-ch-5,10,'#ffc060',fl*.8);}}
  // 파이프 반짝임
  const sh=(t*.5)%1;c.globalAlpha=.2;c.fillStyle='#ffffff';
  for(const side of [0,1]){const baseX=side?W*.76:W*.24;for(let i=0;i<7;i++){const px=baseX+(side?1:-1)*i*W*.033;c.fillRect(px-W*.012,H*.56-H*.24+((sh*H*.2+i*20)%(H*.2)),W*.024,6);}}
  c.restore();
  this.dust(c,W,H,t,'#d8c8ff',14);
 },

 /* ===== 5. 달빛 원형극장 ===== */
 pVenueAmphi(c,W,H){
  c.fillStyle=lg(c,0,0,0,H,[[0,'#02061a'],[.45,'#0a1842'],[.75,'#1c2f66'],[1,'#0a1430']]);c.fillRect(0,0,W,H);
  // 별
  const rs=seeded(97);for(let i=0;i<90;i++){const sx=rs()*W,sy=rs()*H*.62;c.fillStyle='rgba(220,232,255,'+(.22+rs()*.65)+')';c.beginPath();c.arc(sx,sy,.5+rs()*1.5,0,TAU);c.fill();}
  // 하늘의 거대 오선지 (5줄 물결)
  c.save();for(let l=0;l<5;l++){
   c.strokeStyle='rgba(189,210,255,'+(.14+l*.02)+')';c.lineWidth=1.3;c.beginPath();
   for(let x=0;x<=W;x+=12){const y=H*(.12+l*.016)+Math.sin(x*.018+1.2)*H*.03+Math.sin(x*.007)*H*.02;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
  c.restore();
  // 거대한 달
  c.fillStyle=rg(c,W/2,H*.19,H*.04,W/2,H*.19,H*.26,[[0,'rgba(190,210,255,.5)'],[.45,'rgba(140,170,255,.18)'],[1,'rgba(120,150,255,0)']]);c.fillRect(0,0,W,H*.6);
  c.fillStyle='#e9f0ff';c.beginPath();c.arc(W/2,H*.19,H*.105,0,TAU);c.fill();
  c.fillStyle='rgba(160,180,230,.45)';c.beginPath();c.arc(W*.5-H*.03,H*.19-H*.02,H*.022,0,TAU);c.fill();c.beginPath();c.arc(W*.5+H*.035,H*.19+H*.025,H*.03,0,TAU);c.fill();c.beginPath();c.arc(W*.5+H*.01,H*.19-H*.05,H*.012,0,TAU);c.fill();
  // 깨진 기둥 좌우
  for(const side of [0,1]){const bx=side?W*.9:W*.1,topY=H*(side?.26:.22);
   c.fillStyle=lg(c,bx-16,0,bx+16,0,[[0,'#0e1a3e'],[.45,'#33488a'],[1,'#0a1230']]);
   c.fillRect(bx-16,topY,32,H*.62-topY);
   for(let i=0;i<4;i++){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(bx-11+i*7,topY+6,2,H*.6-topY);}
   c.fillStyle='#2a3c78';c.fillRect(bx-22,topY-10,44,12);c.fillRect(bx-20,H*.62,40,12);
   // 부러진 윗면
   c.fillStyle='#3a5096';c.beginPath();c.moveTo(bx-22,topY-10);c.lineTo(bx-6,topY-22);c.lineTo(bx+6,topY-14);c.lineTo(bx+22,topY-10);c.closePath();c.fill();}
  // 원형극장 계단 (동심 타원 아치)
  for(let i=0;i<5;i++){const ry=H*(.72+i*.055),rx=W*(.42+i*.11),cy=H*1.02;
   c.fillStyle=i%2?'#0c173a':'#132150';c.beginPath();c.ellipse(W/2,cy,rx,ry,0,Math.PI*1.06,Math.PI*1.94);c.lineTo(W/2+rx*.9,cy);c.lineTo(W/2-rx*.9,cy);c.closePath();c.fill();
   c.strokeStyle='rgba(140,170,255,.28)';c.lineWidth=2;c.beginPath();c.ellipse(W/2,cy,rx,ry,0,Math.PI*1.06,Math.PI*1.94);c.stroke();}
  // 아치 입구들
  for(const axx of [W*.2,W*.5,W*.8]){c.fillStyle='rgba(4,8,24,.85)';c.beginPath();c.moveTo(axx-W*.035,H*.8);c.lineTo(axx-W*.035,H*.75);c.quadraticCurveTo(axx,H*.69,axx+W*.035,H*.75);c.lineTo(axx+W*.035,H*.8);c.closePath();c.fill();}
  this.halftone(c,0,0,W,H,'#03061a',8,.55,.17);
  this.halftone(c,0,0,W,H,'#cfe0ff',12,.5,.05);
 },
 pVenueAmphiFX(c,W,H,t,beat){
  c.save();c.globalCompositeOperation='lighter';
  this.addGlow(c,W/2,H*.19,H*.3,'#cfe0ff',.22+.12*beat);this.addGlow(c,W/2,H*.19,H*.14,'#ffffff',.22+.1*beat);
  // 별 반짝임
  const rs=seeded(101);for(let i=0;i<12;i++){const sx=rs()*W,sy=rs()*H*.55;const tw=.25+.75*Math.abs(Math.sin(t*1.6+i*1.9));
   c.globalAlpha=tw;c.fillStyle='#ffffff';c.beginPath();c.arc(sx,sy,1.6,0,TAU);c.fill();}
  c.globalAlpha=1;
  // 흐르는 음표 (오선지 위)
  for(let i=0;i<8;i++){const u=((i/8)+t*.02)%1;const x=u*W;const y=H*(.155+Math.sin(x*.018+1.2)*.03+Math.sin(x*.007)*.02)+Math.sin(t*2+i)*4;
   c.globalAlpha=.5+.35*Math.sin(t*2.4+i);c.fillStyle='#dfe8ff';c.save();c.translate(x,y);noteGlyph(c,4.2);c.restore();}
  c.globalAlpha=1;c.restore();
  // 오로라 리본
  c.save();c.globalCompositeOperation='lighter';
  for(let k=0;k<2;k++){const g=lg(c,0,H*.08,0,H*.4,[[0,'rgba(140,170,255,0)'],[.5,k?'rgba(190,150,255,.10)':'rgba(120,220,230,.10)'],[1,'rgba(140,170,255,0)']]);
   c.fillStyle=g;c.beginPath();c.moveTo(0,H*(.1+k*.06));
   for(let x=0;x<=W;x+=16){c.lineTo(x,H*(.1+k*.06)+Math.sin(x*.014+t*.5+k*2)*H*.045);}
   for(let x=W;x>=0;x-=16){c.lineTo(x,H*(.17+k*.06)+Math.sin(x*.014+t*.5+k*2+1)*H*.045);}
   c.closePath();c.fill();}
  c.restore();
  this.dust(c,W,H,t,'#cfe0ff',14);
 },

 /* ---------- 공연장 배경 (캐시 + 동적 FX) ---------- */
 drawVenue(c,vIdx,t,beat){
  const bg=this.venueBg(vIdx,W,H);
  c.drawImage(bg.cv,0,0,W,H);
  beat=beat||0;
  switch(vIdx){case 0:this.pVenueJazzFX(c,W,H,t,beat);break;case 1:this.pVenueOperaFX(c,W,H,t,beat);break;case 2:this.pVenueGlassFX(c,W,H,t,beat);break;
   case 3:this.pVenueRoofFX(c,W,H,t,beat);break;case 4:this.pVenueCathedralFX(c,W,H,t,beat);break;default:this.pVenueAmphiFX(c,W,H,t,beat);}
  // 비네트
  const vg=rg(c,W/2,H*.45,Math.min(W,H)*.34,W/2,H*.5,Math.max(W,H)*.78,[[0,'rgba(0,0,0,0)'],[1,'rgba(2,2,10,.55)']]);
  c.fillStyle=vg;c.fillRect(0,0,W,H);
 },

 /* ---------- 오케스트라 (16 정령) + 지휘자 세아 ---------- */
 drawOrchestra(c,t,beat,activeN,vIdx){
  const V=VENUES[vIdx];
  for(let i=0;i<16;i++){
   const k=Math.abs(i-7.5)/7.5;
   const x=W*.5+(i-7.5)*W*.054, y=H*.036+k*H*.036+Math.abs(Math.sin(t*3.1+i*1.7))*(i<activeN?4+2*beat:1.2);
   const on=i<activeN;const sp=SPIRITS[i];
   c.save();
   if(on){
    this.addGlow(c,x,y+4,20,sp.col,.5+.3*beat);
    this.spiritGlyph(c,i,x,y,9.5,sp.col,sp.col2);
    // 무대 받침
    c.fillStyle='rgba(6,4,14,.7)';c.beginPath();c.ellipse(x,y+12,9,2.6,0,0,TAU);c.fill();
   }else{
    c.globalAlpha=.34;this.spiritGlyph(c,i,x,y,8.5,'rgba(210,220,240,.55)','rgba(210,220,240,.3)');
   }
   c.restore();
  }
  // 지휘자 세아 (뒤에서 본 실루엣 + 지휘봉)
  const bx=W*.5,by=H*.136+Math.sin(t*2.4)*1.2;
  const dir=Math.sin(t*3.7);
  c.save();c.translate(bx,by);
  // 꼬리자락
  const fl=Math.sin(t*5.2)*(2+beat*2);
  c.fillStyle='#121a3c';
  c.beginPath();c.moveTo(-11,6);c.quadraticCurveTo(-16+fl,26,-10+fl*1.6,34);c.lineTo(10+fl*1.6,34);c.quadraticCurveTo(16+fl,26,11,6);c.closePath();c.fill();
  // 몸통 (연주복)
  c.fillStyle=lg(c,0,-18,0,14,[[0,'#2a3a7e'],[1,'#141c44']]);
  c.beginPath();c.moveTo(-12,14);c.lineTo(-9,-10);c.quadraticCurveTo(0,-16,9,-10);c.lineTo(12,14);c.closePath();c.fill();
  c.strokeStyle='#f4b942';c.lineWidth=1.6;c.beginPath();c.moveTo(0,-12);c.lineTo(0,14);c.stroke();
  c.fillStyle='#f4b942';c.fillRect(-10,-9,20,3);
  // 머리 (뒤통수) + 머리카락
  c.fillStyle='#f0c9a4';c.beginPath();c.arc(0,-19,8.4,0,TAU);c.fill();
  c.fillStyle='#1a2450';c.beginPath();c.arc(0,-21,9.2,Math.PI*.95,Math.PI*2.05);c.quadraticCurveTo(8,-13,2,-12);c.quadraticCurveTo(-5,-15,-9,-19);c.closePath();c.fill();
  c.strokeStyle='#f4b942';c.lineWidth=2.2;c.lineCap='round';c.beginPath();c.moveTo(-3,-26);c.quadraticCurveTo(2,-23,5,-17);c.stroke();
  // 양팔 + 지휘봉
  const armA=-.9+dir*.55, armB=.9-dir*.35;
  for(const [s,a] of [[-1,armA],[1,armB]]){const hx=s*11+Math.cos(a)*15*1, hy=-4+Math.sin(a)*13;
   c.strokeStyle='#1c2a60';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(s*9,-6);c.lineTo(hx,hy);c.stroke();
   c.fillStyle='#f6f0e2';c.beginPath();c.arc(hx,hy,3,0,TAU);c.fill();
   if(s>0){ // 지휘봉
    const a2=a-.5+dir*.4,tx=hx+Math.cos(a2)*20,ty=hy+Math.sin(a2)*20;
    c.strokeStyle='#fff6d8';c.lineWidth=2;c.beginPath();c.moveTo(hx,hy);c.lineTo(tx,ty);c.stroke();
    this.addGlow(c,tx,ty,13,'#ffd166',.9);c.fillStyle='#fff8e0';c.beginPath();c.arc(tx,ty,2,0,TAU);c.fill();
    // 궤적 아크
    c.strokeStyle='rgba(255,220,140,'+(.25+.35*beat)+')';c.lineWidth=1.6;c.beginPath();c.arc(hx,hy,17,dir*1.2-1.2,dir*1.2+.4);c.stroke();}}
  c.restore();
 },

 /* ---------- 악기 정령 16종 고유 벡터 심볼 ---------- */
 spiritGlyph(c,idx,x,y,r,col,col2){
  c.save();c.translate(x,y);c.scale(r/20,r/20); // 기준 반지름 20
  c.lineJoin='round';c.lineCap='round';c.fillStyle=col;c.strokeStyle=col2||'#fff';c.lineWidth=1.6;
  switch(idx){
   case 0:{ // 트럼펫
    c.fillRect(-17,-4,22,7);c.beginPath();c.moveTo(4,-4);c.lineTo(15,-13);c.lineTo(17,3);c.lineTo(4,4);c.closePath();c.fill();
    for(const vx of [-11,-6,-1]){c.fillRect(vx,-9,3,5);}
    c.fillRect(-20,-3,4,5);c.fillStyle='#fff';c.globalAlpha=.6;c.fillRect(-14,-3,14,2);break;}
   case 1:{ // 색소폰
    c.lineWidth=5;c.strokeStyle=col;c.beginPath();c.moveTo(-2,-16);c.lineTo(2,-11);c.quadraticCurveTo(4,-6,4,2);c.lineTo(4,8);c.quadraticCurveTo(4,15,-4,15);c.quadraticCurveTo(-12,15,-12,7);c.stroke();
    c.fillStyle=col;c.beginPath();c.moveTo(-17,7);c.lineTo(-7,7);c.lineTo(-11,1);c.closePath();c.fill();
    c.fillStyle=col2||'#fff';for(const ky of [-4,1,6]){c.beginPath();c.arc(4,ky,1.8,0,TAU);c.fill();}break;}
   case 2:{ // 콘트라베이스
    c.beginPath();c.moveTo(0,-6);c.bezierCurveTo(-13,-6,-13,-18,-6,-15);c.bezierCurveTo(-3,-14,-3,-9,0,-9);c.bezierCurveTo(3,-9,3,-14,6,-15);c.bezierCurveTo(13,-18,13,-6,0,-6);
    c.closePath();c.fill();
    c.beginPath();c.moveTo(0,6);c.bezierCurveTo(-16,6,-16,19,-5,18);c.bezierCurveTo(-2,17,-2,13,0,13);c.bezierCurveTo(2,13,2,17,5,18);c.bezierCurveTo(16,19,16,6,0,6);c.closePath();c.fill();
    c.fillStyle=col;c.fillRect(-2.5,-20,5,26);c.beginPath();c.arc(0,-20,3.4,0,TAU);c.fill();c.fillRect(-1.2,15,2.4,7);
    c.strokeStyle=col2||'#fff';c.lineWidth=1.2;for(const sx of [-3,0,3]){c.beginPath();c.moveTo(sx,-13);c.lineTo(sx,13);c.stroke();}break;}
   case 3:{ // 드럼
    c.fillStyle=col;rrect(c,-14,-4,24,16,4);c.fill();c.strokeStyle=col2||'#fff';c.lineWidth=1.6;c.stroke();
    c.beginPath();c.moveTo(-13,-1);c.lineTo(9,9);c.moveTo(9,-1);c.lineTo(-13,9);c.stroke();
    c.strokeStyle=col2||'#fff';c.lineWidth=2.6;c.beginPath();c.moveTo(-7,-17);c.lineTo(4,-7);c.moveTo(9,-18);c.lineTo(-2,-6);c.stroke();
    c.fillStyle=col;c.globalAlpha=.8;c.beginPath();c.ellipse(12,-11,7,2.6,-.3,0,TAU);c.fill();break;}
   case 4:{ // 피아노
    c.fillStyle=col;rrect(c,-18,-9,36,20,3);c.fill();c.fillStyle=col2||'#fff';for(let i=0;i<6;i++){c.fillRect(-15+i*5.4,-3.5,4.4,11.5);}
    c.fillStyle='#141020';for(let i=0;i<5;i++){c.fillRect(-12.4+i*5.4,-3.5,2.6,6.4);}c.fillStyle=col;c.fillRect(-18,-11,36,4);break;}
   case 5:{ // 바이올린 + 활
    c.beginPath();c.moveTo(0,-3);c.bezierCurveTo(-10,-3,-10,-13,-4,-12);c.bezierCurveTo(0,-11,0,-7,0,-7);c.bezierCurveTo(0,-7,0,-11,4,-12);c.bezierCurveTo(10,-13,10,-3,0,-3);c.closePath();c.fill();
    c.beginPath();c.moveTo(0,7);c.bezierCurveTo(-12,7,-12,17,-4,16);c.bezierCurveTo(0,15,0,12,0,12);c.bezierCurveTo(0,12,0,15,4,16);c.bezierCurveTo(12,17,12,7,0,7);c.closePath();c.fill();
    c.fillRect(-2,-18,4,20);c.fillStyle=col;c.beginPath();c.arc(0,-18,2.8,0,TAU);c.fill();
    c.strokeStyle=col2||'#fff';c.lineWidth=1.8;c.beginPath();c.moveTo(-18,14);c.lineTo(16,-16);c.stroke();break;}
   case 6:{ // 첼로
    c.beginPath();c.moveTo(0,-8);c.bezierCurveTo(-14,-8,-14,-17,-6,-16);c.lineTo(0,-16);c.lineTo(6,-16);c.bezierCurveTo(14,-17,14,-8,0,-8);c.closePath();c.fill();
    c.beginPath();c.moveTo(0,5);c.bezierCurveTo(-15,5,-15,19,-5,17);c.lineTo(0,17);c.lineTo(5,17);c.bezierCurveTo(15,19,15,5,0,5);c.closePath();c.fill();
    c.fillRect(-2.2,-20,4.4,26);c.fillRect(-1,17,2,5);
    c.strokeStyle=col2||'#fff';c.lineWidth=1.1;c.beginPath();c.moveTo(-5,-13);c.lineTo(-5,13);c.moveTo(5,-13);c.lineTo(5,13);c.stroke();break;}
   case 7:{ // 플루트
    c.save();c.rotate(-.32);c.fillStyle=col;rrect(c,-19,-3,38,6,3);c.fill();
    c.fillStyle=col2||'#fff';for(let i=0;i<5;i++){c.beginPath();c.arc(-9+i*6,-4,2.2,0,TAU);c.fill();}c.fillStyle='#fff';c.beginPath();c.arc(-15,0,1.6,0,TAU);c.fill();c.restore();break;}
   case 8:{ // 클라리넷
    c.fillStyle=col;rrect(c,-3,-19,6,31,2);c.fill();c.beginPath();c.moveTo(-3,11);c.lineTo(3,11);c.lineTo(7,19);c.lineTo(-7,19);c.closePath();c.fill();
    c.fillStyle=col2||'#fff';for(const ky of [-12,-6,0,6]){c.beginPath();c.arc(3.4,ky,1.7,0,TAU);c.fill();}c.fillRect(-1.6,-21,3.2,3);break;}
   case 9:{ // 트롬본
    c.fillStyle=col;c.fillRect(-19,-9,34,3.4);c.fillRect(-19,4,34,3.4);c.fillRect(-17,-9,3.4,17);c.fillRect(11,-9,3.4,17);
    c.beginPath();c.moveTo(15,-6);c.lineTo(22,-12);c.lineTo(22,10);c.lineTo(15,7);c.closePath();c.fill();
    c.fillRect(-2,-5,3.4,10);break;}
   case 10:{ // 하프
    c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.moveTo(-11,17);c.lineTo(-11,-11);c.quadraticCurveTo(-9,-18,4,-17);c.stroke();
    c.lineWidth=3.4;c.beginPath();c.moveTo(12,17);c.lineTo(12,-10);c.stroke();
    c.lineWidth=3.6;c.beginPath();c.moveTo(-11,-10);c.quadraticCurveTo(0,-20,12,-10);c.stroke();
    c.strokeStyle=col2||'#fff';c.lineWidth=1.1;for(let i=0;i<5;i++){c.beginPath();c.moveTo(-8+i*4,17);c.lineTo(-7+i*4,-11+i*.6);c.stroke();}
    c.fillStyle=col;c.fillRect(-14,16,30,4);break;}
   case 11:{ // 기타
    c.fillStyle=col;c.beginPath();c.arc(0,6,9.5,0,TAU);c.fill();c.beginPath();c.arc(0,-4,7.2,0,TAU);c.fill();
    c.fillRect(-2.2,-19,4.4,16);c.fillStyle=col;rrect(c,-4,-21,8,5,1.5);c.fill();
    c.fillStyle=col2||'#fff';c.beginPath();c.arc(0,3,2.8,0,TAU);c.fill();c.strokeStyle=col2||'#fff';c.lineWidth=1;c.beginPath();c.moveTo(-1.5,-14);c.lineTo(-1.5,13);c.moveTo(1.5,-14);c.lineTo(1.5,13);c.stroke();break;}
   case 12:{ // 오르간
    c.fillStyle=col;for(const [px,ph] of [[-13,15],[-7,22],[-1,18],[5,25],[11,14]]){c.fillRect(px,-12+ (22-ph),5.4,ph);}
    c.fillRect(-15,12,30,4);c.fillStyle=col2||'#fff';c.globalAlpha=.5;c.fillRect(-11.6,-4,1.6,14);c.fillRect(5.9,-9,1.4,19);break;}
   case 13:{ // 마림바
    c.fillStyle=col;for(const [bx,by,bh] of [[-15,-6,4],[-9,-4,4],[-3,-6,4],[3,-8,4],[9,-6,4],[15,-4,4]]){c.fillRect(bx,by,4.6,17+bh);}
    c.strokeStyle=col2||'#fff';c.lineWidth=2.2;c.beginPath();c.moveTo(-12,14);c.lineTo(2,-15);c.moveTo(12,14);c.lineTo(-2,-15);c.stroke();break;}
   case 14:{ // 호른
    c.strokeStyle=col;c.lineWidth=4.4;c.beginPath();c.arc(-2,0,10,Math.PI*.2,Math.PI*1.85);c.stroke();
    c.fillStyle=col;c.beginPath();c.arc(-2,0,4.2,0,TAU);c.fill();
    c.beginPath();c.moveTo(6,-9);c.lineTo(17,-14);c.lineTo(15,-1);c.lineTo(7,3);c.closePath();c.fill();
    c.fillStyle=col2||'#fff';c.fillRect(-17,-2,5,4);break;}
   default:{ // 지휘봉
    c.strokeStyle=col;c.lineWidth=3.4;c.beginPath();c.moveTo(-14,15);c.lineTo(9,-10);c.stroke();
    starPath(c,11,-13,6.5,2.8,.4);c.fillStyle=col2||'#fff';c.fill();
    c.strokeStyle=col2||'#fff';c.lineWidth=1.2;c.beginPath();c.arc(-4,10,12,-1.3,.2);c.stroke();break;}
  }
  c.restore();
 }
};
/* ===================================================================== GameArt B ===================================================================== */
/* =====================================================================
   GameArt B — 초상화 8인 × 감정 표정 · 스토리 컷신 배경/연출
   ===================================================================== */
const INK='rgba(18,10,24,.92)';

function drawHeadShape(c,F,rx,ry){
 rx=rx||44;ry=ry||50;
 c.fillStyle=F.skin;c.strokeStyle=INK;c.lineWidth=2.8;
 for(const s of[-1,1]){c.beginPath();c.ellipse(s*(rx+1),6,7,10,0,0,TAU);c.fill();c.stroke();}
 const g=c.createRadialGradient(-rx*.3,-ry*.34,6,-4,0,rx*1.5);
 g.addColorStop(0,mix(F.skin,'#ffffff',.4));g.addColorStop(.5,F.skin);g.addColorStop(1,F.skinSh||mix(F.skin,'#000000',.18));
 c.fillStyle=g;c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.fill();c.stroke();
 c.fillStyle='rgba(0,0,0,.07)';c.beginPath();c.ellipse(0,ry*.7,rx*.55,ry*.22,0,0,TAU);c.fill();
}

/* 공용 얼굴: 감정 10종(calm resolve smile happy shock sad cry angry corrupt smug) */
function drawFaceV2(c,F,emo,t,opt){
 opt=opt||{};const EX=opt.ex||19,EY=opt.ey||-2,MY=opt.my||34;
 const ink=INK;
 c.save();c.lineCap='round';c.lineJoin='round';
 // 볼터치
 if(F.blush&&emo!=='angry'&&emo!=='corrupt'&&emo!=='shock'){
  c.fillStyle='rgba(255,120,150,.34)';c.beginPath();c.ellipse(-32,18,13,8,0,0,TAU);c.fill();c.beginPath();c.ellipse(32,18,13,8,0,0,TAU);c.fill();}
 // ---- 눈 ----
 const closedUp=(emo==='happy'||emo==='cry'||emo==='smile2');
 if(closedUp){
  c.strokeStyle=ink;c.lineWidth=5;
  for(const s of[-1,1]){c.beginPath();c.arc(s*EX,EY+7,12,Math.PI*1.12,Math.PI*1.88);c.stroke();}
  if(emo==='cry'){for(const s of[-1,1]){drawTears(c,s*EX,EY+6);}}
 }else{
  const wide=emo==='shock'?1.22:1, narrow=(emo==='angry'||emo==='corrupt'||emo==='smug'||emo==='resolve');
  const ry=13*(wide>1?1.22:(narrow?.64:1)),rx=11.5*wide;
  for(const s of[-1,1]){
   c.fillStyle=F.eyeWhite||'#fff';c.strokeStyle=ink;c.lineWidth=3;
   c.beginPath();c.ellipse(s*EX,EY,rx,ry,0,0,TAU);c.fill();c.stroke();
   const lx=emo==='sad'?s*1.6:(emo==='resolve'?s*.8:0), ly=emo==='sad'?3:0;
   const ic=(emo==='corrupt'||emo==='angry')?(F.irisRage||'#ff4d6d'):(emo==='shock'?'#ffffff':F.iris);
   c.fillStyle=ic;c.beginPath();c.arc(s*EX+lx,EY+ly,6.4*(wide>1?1.05:1),0,TAU);c.fill();
   c.fillStyle=emo==='shock'?'#333344':'#17101f';c.beginPath();c.arc(s*EX+lx,EY+ly,emo==='shock'?2:3.1,0,TAU);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(s*EX+lx-2.4,EY+ly-3.4,2.1,0,TAU);c.fill();
   if(emo==='smug'||emo==='corrupt'){c.fillStyle=F.skin;c.fillRect(s*EX-14,EY-16,28,12);c.strokeStyle=ink;c.lineWidth=3.2;
    c.beginPath();c.moveTo(s*EX-11,EY-3.4);c.lineTo(s*EX+11,EY-3.4);c.stroke();}
   // 속눈썹 라인
   if(emo!=='smug'&&emo!=='corrupt'){c.strokeStyle=ink;c.lineWidth=3.4;c.beginPath();c.moveTo(s*EX-rx,EY-ry+2);c.quadraticCurveTo(s*EX,EY-ry-4,s*EX+rx,EY-ry+2);c.stroke();}
  }
 }
 // ---- 눈썹 ----
 c.strokeStyle=F.brow||ink;c.lineWidth=4.8;
 for(const s of[-1,1]){
  let iy=-30,oy=-30;
  if(emo==='resolve'){iy=-21;oy=-32;}
  else if(emo==='angry'||emo==='corrupt'){iy=-18;oy=-34;}
  else if(emo==='sad'||emo==='cry'){iy=-34;oy=-25;}
  else if(emo==='shock'){iy=-42;oy=-41;}
  else if(emo==='smug'){iy=s>0?-38:-29;oy=s>0?-36:-30;}
  else if(emo==='happy'||emo==='smile'){iy=-34;oy=-33;}
  c.beginPath();c.moveTo(s*(EX-12),iy);c.quadraticCurveTo(s*EX,Math.min(iy,oy)-4,s*(EX+12),oy);c.stroke();
 }
 // ---- 입 ----
 c.strokeStyle=ink;c.lineWidth=3.4;
 if(emo==='happy'){c.fillStyle='#7a2233';c.beginPath();c.moveTo(-14,MY-4);c.quadraticCurveTo(0,MY+2,14,MY-4);c.quadraticCurveTo(8,MY+20,0,MY+20);c.quadraticCurveTo(-8,MY+20,-14,MY-4);c.closePath();c.fill();c.stroke();}
 else if(emo==='smile'){c.beginPath();c.arc(0,MY-10,14,.14*Math.PI,.86*Math.PI);c.stroke();}
 else if(emo==='shock'){c.fillStyle='#4a1626';c.beginPath();c.ellipse(0,MY+4,7.5,10,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='sad'){c.beginPath();c.arc(0,MY+10,10,1.16*Math.PI,1.84*Math.PI);c.stroke();}
 else if(emo==='cry'){c.fillStyle='#6a1a2c';c.beginPath();c.ellipse(0,MY+5,8,8.5,0,0,TAU);c.fill();c.stroke();
  c.fillStyle='rgba(150,215,255,.85)';c.beginPath();c.ellipse(-20,MY+18,2.4,3.6,0,0,TAU);c.fill();}
 else if(emo==='resolve'){c.beginPath();c.moveTo(-10,MY+2);c.lineTo(0,MY);c.lineTo(10,MY+2);c.stroke();}
 else if(emo==='angry'){c.fillStyle='#fff';rrect(c,-12,MY-2,24,9,3);c.fill();c.stroke();c.lineWidth=2;
  for(const tx of[-6,0,6]){c.beginPath();c.moveTo(tx,MY-2);c.lineTo(tx,MY+7);c.stroke();}}
 else if(emo==='corrupt'){c.fillStyle='#2a0814';c.beginPath();c.moveTo(-20,MY-4);c.quadraticCurveTo(0,MY+2,20,MY-4);c.quadraticCurveTo(8,MY+20,0,MY+20);c.quadraticCurveTo(-8,MY+20,-20,MY-4);c.closePath();c.fill();c.stroke();
  c.fillStyle='#fff6e0';c.beginPath();c.moveTo(-14,MY+2);c.lineTo(14,MY+2);c.lineTo(10,MY+7);c.lineTo(-10,MY+7);c.closePath();c.fill();c.lineWidth=1.4;
  for(const tx of[-6,0,6]){c.beginPath();c.moveTo(tx,MY+2);c.lineTo(tx,MY+7);c.stroke();}}
 else if(emo==='smug'){c.beginPath();c.moveTo(-4,MY+3);c.quadraticCurveTo(9,MY+5,14,MY-4);c.stroke();}
 else{c.beginPath();c.arc(0,MY-6,9,.16*Math.PI,.84*Math.PI);c.stroke();}
 c.restore();
}
function drawTears(c,x,y){
 c.save();c.fillStyle='rgba(150,215,255,.88)';c.strokeStyle='rgba(90,150,220,.6)';c.lineWidth=1.5;
 c.beginPath();c.moveTo(x-5,y+4);c.quadraticCurveTo(x-8,y+30,x-2,y+58);c.quadraticCurveTo(x+5,y+30,x+5,y+4);c.closePath();c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(x+1,y+38,2.2,0,TAU);c.fill();
 c.fillStyle='rgba(150,215,255,.85)';c.beginPath();c.ellipse(x-1,y+64,2.6,4,0,0,TAU);c.fill();c.restore();
}

/* ===== 카스트 ===== */
function pSea(c,emo,t){
 const F={skin:'#ffd9b8',skinSh:'#e7b28c',iris:'#e8a22c',irisRage:'#ff6a3d',brow:'#1b2550',blush:true};
 // 뒷머리
 c.fillStyle='#18214a';
 c.beginPath();c.moveTo(-52,-18);c.quadraticCurveTo(-68,26,-54,78);c.quadraticCurveTo(-36,88,-24,66);c.lineTo(-18,-16);c.closePath();c.fill();
 c.beginPath();c.moveTo(52,-18);c.quadraticCurveTo(68,26,54,78);c.quadraticCurveTo(36,88,24,66);c.lineTo(18,-16);c.closePath();c.fill();
 // 셔츠
 c.fillStyle='#f6f0e2';poly(c,[[-26,76],[26,76],[10,152],[-10,152]]);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();
 // 연주복(테일코트)
 c.fillStyle=lg(c,0,70,0,262,[[0,'#31469c'],[.5,'#1e2d68'],[1,'#0f183c']]);
 c.beginPath();c.moveTo(-108,262);c.quadraticCurveTo(-110,122,-70,88);c.lineTo(-26,76);c.lineTo(-10,152);c.lineTo(0,192);c.lineTo(10,152);c.lineTo(26,76);c.lineTo(70,88);c.quadraticCurveTo(110,122,108,262);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 // 금장 라펠
 c.fillStyle='#f4b942';poly(c,[[-26,76],[-10,152],[-48,128],[-64,92]]);c.fill();c.stroke();
 poly(c,[[26,76],[10,152],[48,128],[64,92]]);c.fill();c.stroke();
 // 견장
 for(const s of[-1,1]){c.fillStyle='#f4b942';c.beginPath();c.ellipse(s*76,92,22,9,s*.22,0,TAU);c.fill();c.stroke();
  c.strokeStyle='#e0a030';c.lineWidth=2.4;for(let i=-1;i<2;i++){c.beginPath();c.moveTo(s*(70+i*9),96);c.lineTo(s*(72+i*9),112);c.stroke();}}
 // 크라바트
 c.fillStyle='#f4b942';poly(c,[[-12,80],[12,80],[6,104],[-6,104]]);c.fill();c.stroke();
 c.beginPath();c.arc(0,92,5,0,TAU);c.fill();c.stroke();
 c.fillStyle='#f4b942';for(const by of [168,194,220]){c.beginPath();c.arc(-22,by,3.4,0,TAU);c.fill();}
 // 목 + 머리
 c.fillStyle=F.skinSh;c.fillRect(-14,40,28,42);
 drawHeadShape(c,F);
 drawFaceV2(c,F,emo,t);
 // 앞머리 + 금발 한 줌
 c.save();c.beginPath();c.ellipse(0,-2,45,51,0,0,TAU);c.clip();
 c.fillStyle='#1d2857';c.beginPath();c.moveTo(-52,-16);c.quadraticCurveTo(-48,-58,0,-56);c.quadraticCurveTo(48,-60,54,-12);
 c.quadraticCurveTo(40,-28,26,-40);c.quadraticCurveTo(22,-16,8,-34);c.quadraticCurveTo(-4,-8,-18,-32);c.quadraticCurveTo(-30,-18,-38,-34);c.quadraticCurveTo(-46,-24,-52,-16);c.closePath();c.fill();
 c.fillStyle='#f4b942';c.beginPath();c.moveTo(12,-54);c.quadraticCurveTo(36,-42,44,-12);c.quadraticCurveTo(30,-20,20,-34);c.quadraticCurveTo(28,-44,12,-54);c.closePath();c.fill();
 c.restore();
 c.strokeStyle='rgba(120,150,230,.5)';c.lineWidth=2.4;c.beginPath();c.arc(-4,-28,37,Math.PI*1.12,Math.PI*1.42);c.stroke();
 // 지휘봉
 const wv=Math.sin(t*2.2)*.08;
 c.save();c.translate(84,176);c.rotate(-.55+wv);
 c.strokeStyle='#fff6d8';c.lineWidth=3.6;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(66,-42);c.stroke();
 GameArt.addGlow(c,68,-43,15,'#ffd166',.95);c.fillStyle='#fff3c0';starPath(c,68,-43,5,2.2,t);c.fill();
 c.fillStyle='#f6f0e2';c.beginPath();c.arc(0,0,10,0,TAU);c.fill();c.strokeStyle='rgba(18,10,24,.75)';c.lineWidth=2;c.stroke();
 c.restore();
}

function pBass(c,emo,t){
 const wood='#a8663a',wood2='#6e3c1e',woodHi='#e6ab70',ink=INK;
 const bounce=Math.sin(t*2.1)*2;
 c.save();c.translate(0,bounce);
 // 스크롤 머리
 c.save();c.translate(0,-112);
 c.strokeStyle=wood2;c.lineWidth=11;c.lineCap='round';c.beginPath();c.arc(0,0,15,Math.PI*.3,Math.PI*2.0);c.stroke();
 c.strokeStyle=woodHi;c.lineWidth=4.5;c.beginPath();c.arc(0,0,11,Math.PI*.6,Math.PI*1.6);c.stroke();
 c.fillStyle='#cfd8e6';for(const s of[-1,1])for(const yy of [-10,6]){c.beginPath();c.arc(s*24,yy,5.4,0,TAU);c.fill();c.strokeStyle='#2a2030';c.lineWidth=2;c.stroke();}
 c.restore();
 // 넥
 c.fillStyle=wood2;c.fillRect(-11,-102,22,54);c.strokeStyle=ink;c.lineWidth=2.4;c.strokeRect(-11,-102,22,54);
 // 상부 몸통 (얼굴이 있는 곳)
 c.fillStyle=lg(c,-64,0,64,0,[[0,wood2],[.32,woodHi],[.56,wood],[1,'#4a2412']]);
 c.beginPath();c.moveTo(0,-52);c.bezierCurveTo(-62,-52,-64,-96,-30,-86);c.bezierCurveTo(-14,-80,-14,-52,0,-52);c.bezierCurveTo(14,-52,14,-80,30,-86);c.bezierCurveTo(64,-96,62,-52,0,-52);c.closePath();c.fill();c.strokeStyle=ink;c.lineWidth=3;c.stroke();
 // 하부 몸통
 c.beginPath();c.moveTo(0,66);c.bezierCurveTo(-92,66,-92,196,-34,186);c.bezierCurveTo(-14,182,-12,134,0,134);c.bezierCurveTo(12,134,14,182,34,186);c.bezierCurveTo(92,196,92,66,0,66);c.closePath();c.fill();
 c.beginPath();c.moveTo(0,-52);c.bezierCurveTo(-40,-52,-66,-42,-64,-10);c.bezierCurveTo(-62,24,-46,52,-30,66);c.lineTo(30,66);c.bezierCurveTo(46,52,62,24,64,-10);c.bezierCurveTo(66,-42,40,-52,0,-52);c.closePath();c.fill();c.stroke();
 // f-홀
 c.strokeStyle='rgba(30,14,8,.55)';c.lineWidth=3.2;
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*42,104);c.quadraticCurveTo(s*30,118,s*44,134);c.stroke();c.beginPath();c.arc(s*42,102,3,0,TAU);c.fill();c.beginPath();c.arc(s*44,136,3,0,TAU);c.fill();}
 // 브리지 + 현 + 테일피스
 c.fillStyle='#e8cfa8';c.fillRect(-22,88,44,7);c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(-22,88,44,7);
 c.fillStyle='#2a1710';poly(c,[[-12,118],[12,118],[8,168],[-8,168]]);c.fill();
 c.strokeStyle='rgba(240,246,255,.8)';c.lineWidth=1.5;for(const sx of[-8,-2.6,2.6,8]){c.beginPath();c.moveTo(sx,-92);c.lineTo(sx,88);c.stroke();}
 c.beginPath();c.moveTo(-1.4,150);c.lineTo(1.4,236);c.strokeStyle='#9aa4b8';c.lineWidth=4;c.stroke();
 // ---- 얼굴 (나무 결 위의 표정) ----
 const EX=23,EY=10;
 const closed=(emo==='happy');const cry=(emo==='cry');
 if(closed||cry){c.strokeStyle='#2a140a';c.lineWidth=5.4;
  for(const s of[-1,1]){c.beginPath();c.arc(s*EX,EY+4,11,Math.PI*1.12,Math.PI*1.88);c.stroke();}
  if(cry)for(const s of[-1,1])drawTears(c,s*EX,EY+2);}
 else{
  const wide=emo==='shock'?1.25:1,narrow=(emo==='angry'||emo==='resolve'||emo==='corrupt'||emo==='smug');
  for(const s of[-1,1]){
   c.fillStyle='#fff';c.strokeStyle=ink;c.lineWidth=2.8;c.beginPath();c.ellipse(s*EX,EY,11*wide,12.5*(wide>1?1.15:(narrow?.66:1)),0,0,TAU);c.fill();c.stroke();
   c.fillStyle=(emo==='angry'||emo==='corrupt')?'#c8401f':'#4a2a16';c.beginPath();c.arc(s*EX+(emo==='sad'?s*1.5:0),EY+(emo==='sad'?2:0),6,0,TAU);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(s*EX-2,EY-3,2.1,0,TAU);c.fill();}
 }
 // 은발 눈썹 (부시시)
 c.strokeStyle='#e4e8f2';c.lineWidth=6.5;
 for(const s of[-1,1]){let iy=EY-22,oy=EY-22;
  if(emo==='resolve'){iy=EY-15;oy=EY-25;}else if(emo==='angry'||emo==='corrupt'){iy=EY-12;oy=EY-27;}
  else if(emo==='sad'||emo==='cry'){iy=EY-26;oy=EY-17;}else if(emo==='shock'){iy=EY-31;oy=EY-30;}
  c.beginPath();c.moveTo(s*(EX-13),iy);c.quadraticCurveTo(s*EX,Math.min(iy,oy)-6,s*(EX+14),oy+4);c.stroke();}
 // 코 (작은 나무 혹)
 c.fillStyle='#8a4a26';c.beginPath();c.ellipse(0,EY+14,5.5,4.2,0,0,TAU);c.fill();c.strokeStyle=ink;c.lineWidth=1.8;c.stroke();
 // 콧수염
 const droop=(emo==='sad'||emo==='cry')?7:(emo==='happy'||emo==='smile')?-4:(emo==='angry'||emo==='corrupt')?5:0;
 c.strokeStyle='#eef1f8';c.lineWidth=7;c.lineCap='round';
 for(const s of[-1,1]){c.beginPath();c.moveTo(s*2,EY+26);c.quadraticCurveTo(s*20,EY+24+droop,s*36,EY+34+droop);c.stroke();}
 // 입
 c.strokeStyle=ink;c.lineWidth=3;
 if(emo==='happy'){c.fillStyle='#5a1a1a';c.beginPath();c.moveTo(-10,EY+36);c.quadraticCurveTo(0,EY+52,10,EY+36);c.closePath();c.fill();c.stroke();}
 else if(emo==='shock'){c.fillStyle='#4a1626';c.beginPath();c.ellipse(0,EY+42,7,8.5,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='sad'||emo==='cry'){c.beginPath();c.arc(0,EY+48,8,1.15*Math.PI,1.85*Math.PI);c.stroke();}
 else if(emo==='resolve'||emo==='angry'||emo==='corrupt'){c.beginPath();c.moveTo(-9,EY+41);c.lineTo(9,EY+41);c.stroke();}
 else{c.beginPath();c.arc(0,EY+36,7,.15*Math.PI,.85*Math.PI);c.stroke();}
 // 활 (오른쪽)
 const bw=Math.sin(t*1.6)*.05;
 c.save();c.translate(72,40);c.rotate(.42+bw);
 c.strokeStyle='#5a3520';c.lineWidth=5;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(6,118);c.stroke();
 c.strokeStyle='#f6f0dc';c.lineWidth=2;c.beginPath();c.moveTo(-4,4);c.lineTo(2,116);c.stroke();c.restore();
 c.restore();
}

function pDetune(c,emo,t){
 const F={skin:'#d9c2f0',skinSh:'#b593d8',iris:'#a24bff',irisRage:'#ff2d8a',brow:'#3a1a5e',lip:'#7a2a6e',blush:false};
 // 색소폰 (뒤 어깨)
 c.save();c.translate(92,150);c.rotate(-.25);
 c.strokeStyle='#c9922e';c.lineWidth=15;c.lineCap='round';c.beginPath();c.moveTo(-4,-40);c.quadraticCurveTo(10,-10,4,20);c.quadraticCurveTo(-2,52,-24,40);c.stroke();
 c.strokeStyle='#ffd98a';c.lineWidth=4;c.beginPath();c.moveTo(-2,-38);c.quadraticCurveTo(8,-10,2,20);c.stroke();
 c.fillStyle='#e8b94a';c.beginPath();c.moveTo(-52,26);c.lineTo(-16,38);c.lineTo(-34,66);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
 c.restore();
 // 인디고 정장 + 골드 줄무늬 라펠
 c.fillStyle=lg(c,0,70,0,260,[[0,'#3a1a6a'],[.5,'#261250'],[1,'#12082c']]);
 c.beginPath();c.moveTo(-104,260);c.quadraticCurveTo(-106,122,-68,88);c.lineTo(-24,76);c.lineTo(0,138);c.lineTo(24,76);c.lineTo(68,88);c.quadraticCurveTo(106,122,104,260);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 c.fillStyle='#f4b942';poly(c,[[-24,76],[0,138],[-40,120],[-58,90]]);c.fill();c.stroke();poly(c,[[24,76],[0,138],[40,120],[58,90]]);c.fill();c.stroke();
 // 셔츠 + 나비넥타이
 c.fillStyle='#f4e9c8';poly(c,[[-18,76],[18,76],[4,118],[-4,118]]);c.fill();c.stroke();
 c.fillStyle='#9b5de5';poly(c,[[-30,94],[0,104],[0,124],[-28,116]]);c.fill();c.stroke();poly(c,[[30,94],[0,104],[0,124],[28,116]]);c.fill();c.stroke();
 c.beginPath();c.arc(0,112,7,0,TAU);c.fill();c.stroke();
 // 목 + 머리
 c.fillStyle=F.skinSh;c.fillRect(-12,40,24,40);
 drawHeadShape(c,F,42,52);
 // 앞머리 (보라)
 c.fillStyle='#4b1f7a';
 c.beginPath();c.moveTo(-44,-24);c.quadraticCurveTo(-30,-52,4,-54);c.quadraticCurveTo(40,-54,44,-20);c.quadraticCurveTo(30,-34,14,-42);c.quadraticCurveTo(2,-24,-16,-38);c.quadraticCurveTo(-30,-28,-44,-24);c.closePath();c.fill();
 drawFaceV2(c,F,emo,t,{ex:19,ey:0,my:36});
 // 페도라
 c.save();c.translate(-4,-48);c.rotate(-.1);
 c.fillStyle='#3b1e6e';c.beginPath();c.moveTo(-44,-2);c.quadraticCurveTo(-36,-52,0,-54);c.quadraticCurveTo(36,-54,44,-2);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 c.fillStyle='#f4b942';c.fillRect(-44,-16,88,10);
 c.fillStyle='#26104a';c.beginPath();c.ellipse(0,0,72,12,0,0,TAU);c.fill();c.stroke();
 c.fillStyle='#e5483f';c.beginPath();c.moveTo(40,-16);c.quadraticCurveTo(72,-42,80,-10);c.quadraticCurveTo(60,-8,42,-6);c.closePath();c.fill();c.stroke();
 c.restore();
 // 모노클 (음표 렌즈)
 c.save();c.translate(-21,1);
 c.strokeStyle='#f4b942';c.lineWidth=4;c.beginPath();c.arc(0,0,16,0,TAU);c.stroke();
 if(emo==='corrupt'||emo==='angry'){c.fillStyle='rgba(255,45,138,.28)';c.beginPath();c.arc(0,0,14,0,TAU);c.fill();
  c.strokeStyle='rgba(255,120,200,.7)';c.lineWidth=1.6;c.beginPath();c.arc(0,0,11,0.4,t*2+2);c.stroke();}
 else{c.fillStyle='rgba(200,230,255,.16)';c.beginPath();c.arc(0,0,14,0,TAU);c.fill();}
 c.fillStyle='#ffe7a8';c.save();c.translate(-2,0);c.rotate(-.2);noteGlyph(c,5);c.restore();
 c.strokeStyle='#f4b942';c.lineWidth=1.6;c.beginPath();c.moveTo(14,10);c.quadraticCurveTo(26,40,8,74);c.stroke();
 c.restore();
 // 불협 음표
 if(emo==='corrupt'||emo==='angry'){
  for(let i=0;i<3;i++){const a=t*1.4+i*2.1;c.save();c.globalAlpha=.6+.3*Math.sin(a*2);c.fillStyle='#ff4d9a';c.translate(60+Math.cos(a)*30,110+Math.sin(a)*20);c.rotate(Math.sin(a)*.4);noteGlyph(c,6);c.restore();}}
}

function pPrima(c,emo,t){
 const F={skin:'#ffe0cc',skinSh:'#e8b8a4',iris:'#c0243c',irisRage:'#ff1e4a',brow:'#7a2030',lip:'#c0243c',blush:true};
 // 긴 웨이브 머리 (뒤)
 c.fillStyle=lg(c,0,-40,0,240,[[0,'#a3242e'],[.6,'#7a1420'],[1,'#4a0a14']]);
 for(const s of[-1,1]){
  c.beginPath();c.moveTo(s*30,-46);c.quadraticCurveTo(s*86,-30,s*92,40);c.quadraticCurveTo(s*104,110,s*76,150);c.quadraticCurveTo(s*96,180,s*84,230);
  c.quadraticCurveTo(s*58,208,s*56,160);c.quadraticCurveTo(s*72,100,s*58,44);c.quadraticCurveTo(s*50,0,s*28,-14);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();}
 // 어깨 (오프숄더) + 드레스
 c.fillStyle=F.skin;c.beginPath();c.moveTo(-104,130);c.quadraticCurveTo(-70,92,-18,88);c.lineTo(18,88);c.quadraticCurveTo(70,92,104,130);c.lineTo(104,190);c.lineTo(-104,190);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.6;c.stroke();
 c.fillStyle=lg(c,0,100,0,262,[[0,'#b0182e'],[.55,'#7a0f1f'],[1,'#3c0812']]);
 c.beginPath();c.moveTo(-112,262);c.quadraticCurveTo(-112,150,-86,128);c.quadraticCurveTo(-52,152,-26,124);c.quadraticCurveTo(0,104,26,124);c.quadraticCurveTo(52,152,86,128);c.quadraticCurveTo(112,150,112,262);c.closePath();c.fill();c.stroke();
 c.strokeStyle='#f4b942';c.lineWidth=4;c.beginPath();c.moveTo(-108,168);c.quadraticCurveTo(0,206,108,168);c.stroke();
 // 퍼프 소매
 for(const s of[-1,1]){c.fillStyle='#c22038';c.beginPath();c.ellipse(s*94,146,26,20,s*.3,0,TAU);c.fill();c.stroke();c.fillStyle='#f4b942';c.beginPath();c.arc(s*94,150,4,0,TAU);c.fill();}
 // 목 + 진주 목걸이
 c.fillStyle=F.skinSh;c.fillRect(-13,40,26,46);
 for(let i=0;i<9;i++){const u=i/8,px=lerp(-30,30,u),py=90+Math.sin(u*Math.PI)*14;c.fillStyle='#fbf3e0';c.beginPath();c.arc(px,py,4.2,0,TAU);c.fill();c.strokeStyle='rgba(120,90,60,.5)';c.lineWidth=1;c.stroke();}
 drawHeadShape(c,F,43,50);
 // 깨진 하얀 가면 (상안부) — 얼굴 특징보다 먼저 그려 눈이 가면 위에 뜨도록
 c.fillStyle='#f6f0e6';c.strokeStyle=INK;c.lineWidth=2.8;
 c.beginPath();c.moveTo(-44,-8);c.quadraticCurveTo(-46,-42,-8,-46);c.quadraticCurveTo(0,-36,8,-46);c.quadraticCurveTo(46,-42,44,-8);
 c.quadraticCurveTo(38,4,28,2);c.quadraticCurveTo(20,12,10,4);c.quadraticCurveTo(0,12,-10,4);c.quadraticCurveTo(-20,12,-28,2);c.quadraticCurveTo(-38,4,-44,-8);c.closePath();c.fill();c.stroke();
 // 가면 금테두리
 c.strokeStyle='#e8b94a';c.lineWidth=2;c.beginPath();c.moveTo(-40,-14);c.quadraticCurveTo(0,-6,40,-14);c.stroke();
 drawFaceV2(c,F,emo,t,{ex:19,ey:2,my:34});
 // 가면 균열
 c.strokeStyle=(emo==='corrupt'||emo==='angry')?'#ff4d6a':'rgba(60,30,30,.75)';c.lineWidth=(emo==='corrupt'||emo==='angry')?3:2.2;
 c.beginPath();c.moveTo(20,-44);c.lineTo(28,-26);c.lineTo(22,-14);c.lineTo(32,-2);c.stroke();
 c.beginPath();c.moveTo(-32,-34);c.lineTo(-24,-20);c.stroke();
 // 앞머리 (웨이브 뱅)
 c.fillStyle='#9a1e2a';
 c.beginPath();c.moveTo(-46,-30);c.quadraticCurveTo(-40,-58,0,-56);c.quadraticCurveTo(44,-58,48,-24);c.quadraticCurveTo(30,-36,16,-44);c.quadraticCurveTo(4,-26,-10,-40);c.quadraticCurveTo(-26,-30,-46,-30);c.closePath();c.fill();
 // 티아라 + 깃털
 c.strokeStyle='#f4b942';c.lineWidth=5;c.beginPath();c.moveTo(-34,-50);c.quadraticCurveTo(0,-66,34,-50);c.stroke();
 c.fillStyle='#e5483f';c.beginPath();c.arc(0,-60,6,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=2;c.stroke();
 c.save();c.translate(28,-58);c.rotate(.35);
 c.fillStyle='#f6ead8';c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(16,-30,44,-54);c.quadraticCurveTo(40,-20,14,8);c.closePath();c.fill();c.stroke();c.restore();
 // 찢긴 악보 (떠다니는 종이)
 for(let i=0;i<3;i++){const a=t*.5+i*2.4;c.save();c.translate(-84+Math.cos(a)*16,70+Math.sin(a*.8)*16+i*22);c.rotate(Math.sin(a)*.25-.1);
  c.fillStyle='rgba(247,236,214,.85)';c.fillRect(-16,-11,32,22);c.strokeStyle='rgba(60,40,20,.5)';c.lineWidth=1;
  for(let l=0;l<4;l++){c.beginPath();c.moveTo(-12,-7+l*4.4);c.lineTo(12,-7+l*4.4);c.stroke();}c.restore();}
}

function pGlass(c,emo,t){
 const F={skin:'#e2f7f4',skinSh:'#b8e0dc',iris:'#3fd6c0',irisRage:'#e8ffff',brow:'#7fc8c0',lip:'#6abcb8',blush:false};
 // 유리 망토 깃 (뒤)
 c.fillStyle='rgba(127,227,196,.22)';c.strokeStyle='rgba(220,255,248,.7)';c.lineWidth=2.4;
 for(const s of[-1,1]){
  c.beginPath();c.moveTo(s*22,72);c.lineTo(s*96,-6);c.lineTo(s*124,94);c.lineTo(s*88,236);c.lineTo(s*38,212);c.lineTo(s*30,110);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(s*96,-6);c.lineTo(s*84,100);c.lineTo(s*124,94);c.stroke();}
 // 몸 (유리 드레스)
 c.fillStyle=lg(c,0,80,0,260,[[0,'#1c6a62'],[.5,'#0f4340'],[1,'#082424']]);
 c.beginPath();c.moveTo(-100,262);c.quadraticCurveTo(-96,124,-58,90);c.lineTo(0,110);c.lineTo(58,90);c.quadraticCurveTo(96,124,100,262);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=2.8;c.stroke();
 c.strokeStyle='rgba(200,255,245,.55)';c.lineWidth=2;c.beginPath();c.moveTo(-30,104);c.lineTo(-44,250);c.moveTo(16,106);c.lineTo(30,250);c.stroke();
 // 목 + 머리
 c.fillStyle=F.skinSh;c.fillRect(-12,40,24,42);
 drawHeadShape(c,F,42,50);
 // 얼굴 각인 (유리 면)
 c.strokeStyle='rgba(120,200,195,.4)';c.lineWidth=1.4;c.beginPath();c.moveTo(-28,-30);c.lineTo(-36,-10);c.lineTo(-28,8);c.stroke();c.beginPath();c.moveTo(30,-24);c.lineTo(38,-2);c.stroke();
 drawFaceV2(c,F,emo,t,{ex:19,ey:0,my:34});
 if(emo==='corrupt'||emo==='angry'){c.strokeStyle='rgba(230,255,255,.85)';c.lineWidth=2;c.beginPath();c.moveTo(-36,-30);c.lineTo(-24,-10);c.lineTo(-32,6);c.lineTo(-20,22);c.stroke();
  c.beginPath();c.moveTo(34,-28);c.lineTo(24,-6);c.lineTo(32,12);c.stroke();}
 // 수정 머리카락
 c.fillStyle='#d6fbf5';c.strokeStyle=INK;c.lineWidth=2.2;
 const hair=[[-44,-14],[-36,-44],[-18,-54],[0,-60],[20,-54],[38,-40],[46,-12],[30,-30],[20,-42],[6,-34],[-8,-44],[-22,-32],[-36,-32]];
 poly(c,hair);c.fill();c.stroke();
 c.fillStyle='rgba(255,255,255,.65)';poly(c,[[-30,-40],[-20,-52],[-16,-34]]);c.fill();
 // 얼음 수정 왕관
 for(const [cx,ch,rot] of [[-24,34,-.25],[0,46,0],[24,34,.25],[38,22,.5],[-38,22,-.5]]){
  c.save();c.translate(cx,-40);c.rotate(rot);
  c.fillStyle='rgba(127,227,196,.78)';c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;
  c.beginPath();c.moveTo(-7,0);c.lineTo(0,-ch);c.lineTo(7,0);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.moveTo(-3,-2);c.lineTo(0,-ch+4);c.lineTo(1,-2);c.closePath();c.fill();c.restore();}
 // 눈결정
 for(let i=0;i<4;i++){const a=t*.6+i*1.6;snowflake(c,60+Math.cos(a)*26,90+Math.sin(a*1.3)*30,6+3*Math.sin(a),t+i,'rgba(210,255,250,.75)',1.4);}
}

function pMute(c,emo,t){
 // 어깨 황동 갑옷
 c.fillStyle=lg(c,0,80,0,260,[[0,'#b8802e'],[.45,'#7a4e1c'],[1,'#3c2410']]);
 c.beginPath();c.moveTo(-112,262);c.quadraticCurveTo(-116,130,-72,94);c.lineTo(0,112);c.lineTo(72,94);c.quadraticCurveTo(116,130,112,262);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 // 가슴 장식
 c.fillStyle='#f4b942';c.beginPath();c.arc(0,168,16,0,TAU);c.fill();c.stroke();
 c.save();c.translate(0,168);noteGlyph(c,7);c.restore();
 c.fillStyle='rgba(255,230,170,.5)';for(const rx of [-70,-44,44,70]){c.beginPath();c.arc(rx,120,3.4,0,TAU);c.fill();}
 // 거대한 견갑 (폴드론)
 for(const s of[-1,1]){
  c.fillStyle=lg(c,0,s*94,0,s*150,[[0,'#f0c060'],[.5,'#b07a28'],[1,'#5a3a14']]);
  c.beginPath();c.ellipse(s*96,116,46,36,s*.3,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
  c.strokeStyle='rgba(60,30,10,.55)';c.lineWidth=2.4;for(let i=0;i<2;i++){c.beginPath();c.ellipse(s*96,116,40-i*14,30-i*10,s*.3,0,TAU);c.stroke();}
  c.fillStyle='#ffe7a8';for(const a of [-.5,.1,.6]){c.beginPath();c.arc(s*96+Math.cos(a)*30,116+Math.sin(a)*24,2.6,0,TAU);c.fill();}}
 // 목 (짧은 금속)
 c.fillStyle='#5a3c18';c.fillRect(-16,40,32,50);
 // 황동 헬멧
 const g=rg(c,-16,-18,6,0,0,72,[[0,'#ffe7a0'],[.35,'#d49a3a'],[.75,'#7a4c1a'],[1,'#3a2210']]);
 c.fillStyle=g;c.beginPath();c.ellipse(0,4,48,52,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=3.2;c.stroke();
 // 리벳
 c.fillStyle='rgba(255,240,190,.75)';for(let i=0;i<7;i++){const a=-Math.PI*.85+i*.28;c.beginPath();c.arc(Math.cos(a)*42,4+Math.sin(a)*46,2.8,0,TAU);c.fill();}
 // 바이저 슬릿 (감정)
 const hot=(emo==='corrupt'||emo==='angry');
 let vh=11,vy=-8,vw=30,tilt=0;
 if(emo==='shock'){vh=15;vw=26;}else if(emo==='sad'||emo==='cry'){tilt=.12;vh=8;}else if(emo==='smug'){vh=7;}
 c.save();c.translate(0,vy);c.rotate(tilt);
 c.fillStyle='#140a04';rrect(c,-vw,-vh/2,vw*2,vh,5);c.fill();c.strokeStyle='#f4b942';c.lineWidth=2.6;c.stroke();
 const eg=hot?'#ff5a3a':(emo==='sad'||emo==='cry'?'#ffb35a':(emo==='shock'?'#fff2c0':'#ffb347'));
 c.fillStyle=eg;if(emo==='smug'){c.fillRect(-vw+5,-1,18,3);c.fillRect(4,-1,18,3);}else{c.beginPath();c.ellipse(-12,0,5.4,hot?3:vh*.24,0,0,TAU);c.fill();c.beginPath();c.ellipse(12,0,5.4,hot?3:vh*.24,0,0,TAU);c.fill();}
 c.restore();
 if(hot){for(let i=0;i<2;i++){const a=t*1.2+i*3.1;c.save();c.translate(70+Math.cos(a)*16,60+i*10);c.globalAlpha=.55;c.fillStyle='#ff6a4a';noteGlyph(c,5);c.restore();}}
 // 뮤트 (트럼펫 약음기) — 입을 덮음
 c.save();c.translate(0,34);
 c.fillStyle=lg(c,-38,0,38,0,[[0,'#5a3a16'],[.3,'#e0ac4e'],[.6,'#9a6a26'],[1,'#4a2e12']]);
 c.beginPath();c.moveTo(-14,-10);c.lineTo(14,-10);c.lineTo(40,52);c.lineTo(-40,52);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 c.fillStyle='#1a0f06';c.beginPath();c.ellipse(0,52,34,8,0,0,TAU);c.fill();c.strokeStyle='#f4b942';c.lineWidth=2.4;c.stroke();
 c.fillStyle='rgba(30,16,8,.6)';for(const [hx,hy] of [[-16,14],[16,14],[-24,32],[24,32],[0,24]]){c.beginPath();c.arc(hx,hy,4,0,TAU);c.fill();}
 if(emo==='cry'){c.fillStyle='rgba(150,215,255,.85)';c.beginPath();c.ellipse(-34,26,3,9,.2,0,TAU);c.fill();c.beginPath();c.ellipse(34,26,3,9,-.2,0,TAU);c.fill();}
 c.restore();
}

function pRequie(c,emo,t){
 // 후드 + 로브
 c.fillStyle=lg(c,0,-80,0,260,[[0,'#4a2e86'],[.4,'#2c1a58'],[1,'#140c2c']]);
 c.beginPath();c.moveTo(-112,262);c.quadraticCurveTo(-110,80,-70,-10);c.quadraticCurveTo(0,-96,70,-10);c.quadraticCurveTo(110,80,112,262);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 // 스톨 (흰 띠)
 c.fillStyle='#efe8ff';c.fillRect(-22,90,44,170);c.strokeStyle=INK;c.lineWidth=2.4;c.strokeRect(-22,90,44,170);
 c.fillStyle='#6b46c8';for(const sy of [126,176,226]){c.beginPath();c.moveTo(0,sy-12);c.lineTo(9,sy);c.lineTo(0,sy+12);c.lineTo(-9,sy);c.closePath();c.fill();}
 // 오르간 파이프 미트라 (머리 뒤)
 for(let i=0;i<7;i++){const px=(i-3)*13,ph=44+ (3-Math.abs(i-3))*16;
  c.fillStyle=lg(c,px-6,0,px+6,0,[[0,'#3a2c70'],[.4,'#d6c8ff'],[.7,'#8a78c8'],[1,'#2a1e56']]);
  c.fillRect(px-6,-62-ph,12,ph+14);c.strokeStyle=INK;c.lineWidth=1.8;c.strokeRect(px-6,-62-ph,12,ph+14);
  c.fillStyle='rgba(255,255,255,.3)';c.fillRect(px-3,-58-ph,2.6,ph-8);}
 // 후드 테두리
 c.strokeStyle='#9b7ae0';c.lineWidth=5;c.beginPath();c.moveTo(-48,54);c.quadraticCurveTo(-56,-24,0,-34);c.quadraticCurveTo(56,-24,48,54);c.stroke();
 // 얼굴: 스테인드글라스 판
 const glass=lg(c,0,-36,0,44,[[0,'#e8e0ff'],[.5,'#c8bcff'],[1,'#9a8ce0']]);
 c.fillStyle=glass;c.beginPath();c.ellipse(0,4,36,44,0,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 // 납선 (크랙)
 c.strokeStyle='rgba(30,16,60,.7)';c.lineWidth=2.2;
 c.beginPath();c.moveTo(-30,-18);c.lineTo(-14,-6);c.lineTo(-22,12);c.lineTo(-10,26);c.stroke();
 c.beginPath();c.moveTo(28,-22);c.lineTo(16,-4);c.lineTo(26,14);c.lineTo(14,30);c.stroke();
 c.beginPath();c.moveTo(-6,-38);c.lineTo(2,-22);c.lineTo(-4,-4);c.stroke();
 // 유리 색 조각
 c.fillStyle='rgba(127,227,196,.35)';poly(c,[[-26,-24],[-10,-30],[-14,-8],[-28,-8]]);c.fill();
 c.fillStyle='rgba(244,185,66,.35)';poly(c,[[16,-30],[30,-20],[28,2],[16,-2]]);c.fill();
 c.fillStyle='rgba(90,184,255,.3)';poly(c,[[-18,16],[-8,28],[-20,34]]);c.fill();
 // 눈 (발광)
 const hot=(emo==='corrupt'||emo==='angry');const eg=hot?'#ffd166':(emo==='sad'||emo==='cry'?'#b9a4ff':'#e0d0ff');
 c.save();c.globalCompositeOperation='lighter';c.fillStyle=eg;
 for(const s of[-1,1]){
  if(emo==='happy'||emo==='cry'){c.strokeStyle=eg;c.lineWidth=4;c.beginPath();c.arc(s*15,2,8,Math.PI*1.12,Math.PI*1.88);c.stroke();}
  else{const w=emo==='shock'?1.3:1;c.beginPath();c.ellipse(s*15,2,8*w,(hot?4.4:6)*w,s*.12,0,TAU);c.fill();}}
 c.restore();
 // 크랙 발광
 if(hot){c.strokeStyle='rgba(255,220,140,.9)';c.lineWidth=2.4;c.beginPath();c.moveTo(-30,-18);c.lineTo(-14,-6);c.lineTo(-22,12);c.stroke();c.beginPath();c.moveTo(28,-22);c.lineTo(16,-4);c.lineTo(26,14);c.stroke();}
 // 입 (촛불에 비친 듯)
 c.strokeStyle=INK;c.lineWidth=3.2;
 if(emo==='corrupt'){c.fillStyle='#1a0f2e';c.beginPath();c.ellipse(0,26,9,12,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='shock'){c.fillStyle='#2a1a4a';c.beginPath();c.ellipse(0,27,6.5,8.5,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='sad'||emo==='cry'){c.beginPath();c.arc(0,34,8,1.15*Math.PI,1.85*Math.PI);c.stroke();}
 else{c.beginPath();c.arc(0,22,7,.16*Math.PI,.84*Math.PI);c.stroke();}
 // 눈물 (밀랍)
 if(emo==='cry'||emo==='sad'){c.fillStyle='rgba(220,200,255,.8)';for(const s of[-1,1]){c.beginPath();c.moveTo(s*15-3,10);c.quadraticCurveTo(s*15-4,38,s*15,52);c.quadraticCurveTo(s*15+4,38,s*15+3,10);c.closePath();c.fill();}}
 // 가슴 촛불
 const fl=.7+.3*Math.abs(Math.sin(t*6));
 c.fillStyle='#2a1c54';c.fillRect(-5,86,10,22);
 GameArt.addGlow(c,0,76,20,'#ffc870',.8*fl);c.fillStyle='#ffe7a8';c.beginPath();c.ellipse(0,74,4.6,8+2*fl,0,0,TAU);c.fill();
 // 후광
 c.strokeStyle='rgba(244,185,66,.65)';c.lineWidth=3;c.beginPath();c.ellipse(0,-78,44,12,0,0,TAU);c.stroke();
}

function pZero(c,emo,t){
 // 검은 연미복 + 은장식
 c.fillStyle=lg(c,0,70,0,262,[[0,'#20263c'],[.5,'#0e1220'],[1,'#04060c']]);
 c.beginPath();c.moveTo(-108,262);c.quadraticCurveTo(-112,124,-70,88);c.lineTo(-24,76);c.lineTo(0,140);c.lineTo(24,76);c.lineTo(70,88);c.quadraticCurveTo(112,124,108,262);c.closePath();c.fill();c.strokeStyle=INK;c.lineWidth=3;c.stroke();
 c.strokeStyle='#cfd8ee';c.lineWidth=3;c.beginPath();c.moveTo(-24,76);c.lineTo(0,140);c.lineTo(-40,120);c.moveTo(24,76);c.lineTo(0,140);c.lineTo(40,120);c.stroke();
 c.fillStyle='#f2f4fb';poly(c,[[-20,76],[20,76],[4,118],[-4,118]]);c.fill();c.strokeStyle=INK;c.lineWidth=2.4;c.stroke();
 c.fillStyle='#b8c4e0';c.beginPath();c.arc(0,108,5,0,TAU);c.fill();
 // 목 + 머리
 c.fillStyle='#c8cfe0';c.fillRect(-13,40,26,44);
 const F={skin:'#eef1fb',skinSh:'#c2c9dd',iris:'#e8c66a',irisRage:'#ff5a4a',brow:'#c8d2ea',blush:false};
 drawHeadShape(c,F,43,51);
 // 오른쪽 반 얼굴: 밤의 공허 (별이 박힌 void)
 c.save();c.beginPath();c.ellipse(0,0,43,51,0,0,TAU);c.clip();
 c.fillStyle='#070a18';c.beginPath();c.moveTo(8,-54);c.lineTo(50,-54);c.lineTo(50,54);c.lineTo(4,54);c.quadraticCurveTo(16,28,6,10);c.quadraticCurveTo(18,-10,6,-30);c.quadraticCurveTo(12,-44,8,-54);c.closePath();c.fill();
 c.strokeStyle='rgba(223,232,255,.5)';c.lineWidth=1.6;c.beginPath();c.moveTo(8,-54);c.quadraticCurveTo(20,-30,6,-8);c.quadraticCurveTo(20,14,4,54);c.stroke();
 const rs=seeded(131);for(let i=0;i<16;i++){const sx=10+rs()*32,sy=-44+rs()*88;c.fillStyle='rgba(223,232,255,'+(.35+rs()*.6)+')';c.beginPath();c.arc(sx,sy,.6+rs()*1.3,0,TAU);c.fill();}
 // 공허 속의 음표 별
 c.fillStyle='#ffd166';c.save();c.translate(27,-10);c.rotate(-.2);noteGlyph(c,6);c.restore();
 // 공허의 빛 (corrupt)
 if(emo==='corrupt'||emo==='angry'){c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,120,90,.25)';c.beginPath();c.ellipse(26,6,18,30,0,0,TAU);c.fill();}
 c.restore();
 // 보이는 왼쪽 눈 (은금빛)
 c.save();c.translate(-19,0);
 if(emo==='happy'||emo==='cry'){c.strokeStyle=INK;c.lineWidth=5;c.beginPath();c.arc(0,6,11,Math.PI*1.12,Math.PI*1.88);c.stroke();if(emo==='cry')drawTears(c,0,2);}
 else{const w=emo==='shock'?1.2:1,nr=(emo==='smug'||emo==='corrupt'||emo==='resolve')?.68:1;
  c.fillStyle='#fff';c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.ellipse(0,-1,11.5*w,12.5*(emo==='shock'?1.2:nr),0,0,TAU);c.fill();c.stroke();
  c.fillStyle=(emo==='corrupt'||emo==='angry')?'#ff5a4a':'#e8c66a';c.beginPath();c.arc(emo==='sad'?-2:0,emo==='sad'?2:0,6.4,0,TAU);c.fill();
  c.fillStyle='#17101f';c.beginPath();c.arc(0,0,3,0,TAU);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(-2,-3,2,0,TAU);c.fill();
  if(emo==='smug'||emo==='corrupt'){c.fillStyle=F.skin;c.fillRect(-14,-16,28,12);c.strokeStyle=INK;c.lineWidth=3;c.beginPath();c.moveTo(-11,-3.4);c.lineTo(11,-3.4);c.stroke();}}
 // 눈썹 (왼쪽)
 c.strokeStyle=F.brow;c.lineWidth=4.8;let iy=-30,oy=-30;
 if(emo==='resolve'||emo==='corrupt'||emo==='angry'){iy=-20;oy=-33;}else if(emo==='sad'||emo==='cry'){iy=-34;oy=-25;}else if(emo==='shock'){iy=-42;oy=-41;}
 c.beginPath();c.moveTo(-7,iy);c.quadraticCurveTo(-19,Math.min(iy,oy)-4,-31,oy);c.stroke();
 c.restore();
 // 입
 c.strokeStyle=INK;c.lineWidth=3.4;
 if(emo==='corrupt'||emo==='angry'){c.fillStyle='#1a0a10';c.beginPath();c.moveTo(-16,32);c.quadraticCurveTo(0,38,16,32);c.quadraticCurveTo(8,50,0,50);c.quadraticCurveTo(-8,50,-16,32);c.closePath();c.fill();c.stroke();
  c.strokeStyle='rgba(255,220,140,.8)';c.lineWidth=2;c.beginPath();c.moveTo(-10,36);c.lineTo(10,36);c.stroke();}
 else if(emo==='shock'){c.fillStyle='#2a1626';c.beginPath();c.ellipse(0,42,7,9.5,0,0,TAU);c.fill();c.stroke();}
 else if(emo==='happy'){c.fillStyle='#5a2030';c.beginPath();c.moveTo(-13,32);c.quadraticCurveTo(0,36,13,32);c.quadraticCurveTo(8,50,0,50);c.quadraticCurveTo(-8,50,-13,32);c.closePath();c.fill();c.stroke();}
 else if(emo==='smug'){c.beginPath();c.moveTo(-2,40);c.quadraticCurveTo(10,42,15,32);c.stroke();}
 else if(emo==='sad'||emo==='cry'){c.beginPath();c.arc(0,42,9,1.16*Math.PI,1.84*Math.PI);c.stroke();}
 else if(emo==='smile'){c.beginPath();c.arc(0,26,12,.14*Math.PI,.86*Math.PI);c.stroke();}
 else{c.beginPath();c.arc(0,30,8,.16*Math.PI,.84*Math.PI);c.stroke();}
 // 은발 (뒤로 넘긴 머리)
 c.fillStyle='#d8def2';c.strokeStyle=INK;c.lineWidth=2.2;
 c.beginPath();c.moveTo(-46,-14);c.quadraticCurveTo(-52,-58,-6,-60);c.quadraticCurveTo(40,-64,50,-16);c.quadraticCurveTo(36,-40,18,-48);c.quadraticCurveTo(2,-56,-12,-40);c.quadraticCurveTo(-30,-34,-46,-14);c.closePath();c.fill();c.stroke();
 c.fillStyle='#eef2ff';for(let i=0;i<4;i++){c.beginPath();c.moveTo(-44+i*4,-16-i*6);c.quadraticCurveTo(-30,-44,-14,-52);c.quadraticCurveTo(-30,-30,-34,-10);c.closePath();c.fill();}
 // 공중 부유 링 (은빛 후광)
 c.strokeStyle='rgba(223,232,255,.75)';c.lineWidth=2.6;c.beginPath();c.ellipse(0,-64,52,11,0,0,TAU);c.stroke();
 // 떠다니는 악보 페이지
 for(let i=0;i<4;i++){const a=t*.4+i*1.57;c.save();c.translate(Math.cos(a)*104,40+Math.sin(a*1.2)*34+i*20);c.rotate(Math.sin(a)*.5+i);
  c.fillStyle='rgba(230,236,250,.8)';c.fillRect(-13,-17,26,34);c.strokeStyle='rgba(40,50,80,.6)';c.lineWidth=1;
  for(let l=0;l<5;l++){c.beginPath();c.moveTo(-9,-12+l*3);c.lineTo(9,-12+l*3);c.stroke();}
  c.beginPath();c.moveTo(-9,6);c.lineTo(9,6);c.moveTo(-9,11);c.lineTo(5,11);c.stroke();c.restore();}
 // 은 지휘봉
 c.save();c.translate(-84,190);c.rotate(.62+Math.sin(t*1.8)*.08);
 c.strokeStyle='#eef2ff';c.lineWidth=3.4;c.lineCap='round';c.beginPath();c.moveTo(0,0);c.lineTo(58,-70);c.stroke();
 GameArt.addGlow(c,59,-71,14,'#dfe8ff',.95);c.fillStyle='#fff';starPath(c,59,-71,4.8,2,t);c.fill();
 c.restore();
}

/* ---------- 초상화 디스패처 ---------- */
GameArt.PORTRAIT={sea:pSea,bass:pBass,detune:pDetune,prima:pPrima,glass:pGlass,mute:pMute,requie:pRequie,zero:pZero};
GameArt.drawPortrait=function(c,who,emo,x,y,s,t){
 const fn=this.PORTRAIT[who];if(!fn)return;
 c.save();c.translate(x,y);c.scale(s,s);c.lineJoin='round';c.lineCap='round';
 // 발밑 그림자/초점광
 fn(c,emo||'calm',t||0);
 c.restore();
};
GameArt._bossSprite={};
GameArt.bossSprite=function(who,emo){
 const key=who+'|'+emo;if(this._bossSprite[key])return this._bossSprite[key];
 // 260×300 논리 캔버스, 머리 중심 (130,110), scale 1 (좌표 -130..130, -110..190)
 const cvs=newCanvasEl();cvs.width=260;cvs.height=300;const c=cvs.getContext('2d');
 c.translate(130,112);c.scale(1.02,1.02);
 const fn=this.PORTRAIT[who];if(fn)fn(c,emo,0);
 this._bossSprite[key]=cvs;return cvs;
};

/* ---------- 스토리 컷신 배경 ---------- */
GameArt.drawStoryBG=function(c,W,H,bg,t){
 if(bg&&bg[0]==='v'&&bg.length===2){
  const vi=parseInt(bg[1],10)||0;
  const cached=this.venueBg(vi,W,H);c.drawImage(cached.cv,0,0,W,H);
  switch(vi){case 0:this.pVenueJazzFX(c,W,H,t,0);break;case 1:this.pVenueOperaFX(c,W,H,t,0);break;case 2:this.pVenueGlassFX(c,W,H,t,0);break;
   case 3:this.pVenueRoofFX(c,W,H,t,0);break;case 4:this.pVenueCathedralFX(c,W,H,t,0);break;default:this.pVenueAmphiFX(c,W,H,t,0);}
 }else if(bg==='prologue') this.bgPrologue(c,W,H,t);
 else if(bg==='ending') this.bgEnding(c,W,H,t);
 else if(bg==='true') this.bgTrue(c,W,H,t);
 else if(bg==='epilogue') this.bgEpilogue(c,W,H,t);
 else this.bgPrologue(c,W,H,t);
};
GameArt._skyCity=(c,W,H,t,mode)=>{
 const rs=seeded(211);
 // 하늘
 let stops;
 if(mode==='night')stops=[[0,'#070a1c'],[.5,'#151a3a'],[.82,'#2a2450'],[1,'#1a1638']];
 else if(mode==='dawn')stops=[[0,'#1a1244'],[.4,'#5a2a66'],[.7,'#d0685a'],[.9,'#ffb066'],[1,'#ffd08a']];
 else stops=[[0,'#3a78c8'],[.5,'#7ab8e8'],[.82,'#ffd9a0'],[1,'#ffe9c0']];
 c.fillStyle=lg(c,0,0,0,H,stops);c.fillRect(0,0,W,H);
 // 별
 if(mode!=='morning'){for(let i=0;i<60;i++){const sx=rs()*W,sy=rs()*H*.5;const tw=.35+.65*Math.abs(Math.sin(t*1.3+i));c.fillStyle='rgba(255,255,255,'+(.2+.5*tw)+')';c.beginPath();c.arc(sx,sy,.5+rs()*1.4,0,TAU);c.fill();}}
 // 해/달
 if(mode==='night'){c.fillStyle=rg(c,W*.76,H*.2,H*.03,W*.76,H*.2,H*.2,[[0,'rgba(190,210,255,.5)'],[1,'rgba(190,210,255,0)']]);c.fillRect(0,0,W,H*.55);
  c.fillStyle='#e9f0ff';c.beginPath();c.arc(W*.76,H*.2,H*.085,0,TAU);c.fill();}
 else{const sx=W*.5,sy=H*(mode==='dawn'? .62:.56);c.fillStyle=rg(c,sx,sy,H*.02,sx,sy,H*.34,[[0,mode==='dawn'?'rgba(255,220,150,.95)':'rgba(255,250,220,.95)'],[.35,'rgba(255,190,110,.45)'],[1,'rgba(255,190,110,0)']]);c.fillRect(0,0,W,H);
  c.fillStyle=mode==='dawn'?'#ffe2a8':'#fff8dc';c.beginPath();c.arc(sx,sy,H*.075,0,TAU);c.fill();}
 // 원경 빌딩
 const r1=seeded(223);let x=0;while(x<W){const bw=W*(.06+r1()*.08),bh=H*(.16+r1()*.24);
  c.fillStyle=mode==='night'?'rgba(28,26,66,.95)':(mode==='dawn'?'rgba(90,44,90,.9)':'rgba(120,140,180,.8)');
  c.fillRect(x,H*.78-bh,bw,bh+H*.25);
  for(let wy=H*.78-bh+8;wy<H*.78-8;wy+=12)for(let wx=x+4;wx<x+bw-6;wx+=10){const rr=r1();
   if(mode!=='morning'&&rr>.62)c.fillStyle='rgba(255,214,120,.75)';else c.fillStyle='rgba(0,0,0,.18)';c.fillRect(wx,wy,4.5,5.5);}
  x+=bw+3;}
 // 근경 빌딩
 const r2=seeded(227);x=-8;while(x<W){const bw=W*(.09+r2()*.12),bh=H*(.08+r2()*.16);
  c.fillStyle=mode==='night'?'#0c0e22':(mode==='dawn'?'#2a1438':'#24304e');c.fillRect(x,H*.88-bh,bw,bh+H*.14);
  for(let wy=H*.88-bh+7;wy<H*.88-4;wy+=12)for(let wx=x+5;wx<x+bw-6;wx+=11){if(mode!=='morning'&&r2()>.7){c.fillStyle='rgba(255,196,90,.8)';c.fillRect(wx,wy,5,5);}}
  x+=bw+3;}
};
GameArt.bgPrologue=function(c,W,H,t){
 this._skyCity(c,W,H,t,'night');
 // 소음으로 굳은 파형 (회색 지그재그)
 c.save();c.globalCompositeOperation='lighter';c.lineWidth=2;
 for(let l=0;l<5;l++){
  c.strokeStyle='rgba(190,195,215,'+(.16+l*.05)+')';c.beginPath();
  for(let x=0;x<=W;x+=5){const n=Math.sin(x*.13+l*2.1+t*3)*Math.sin(x*.031+l)*H*(.02+l*.008);const y=H*(.28+l*.075);x?c.lineTo(x,y+n):c.moveTo(x,y+n);}c.stroke();}
 c.restore();
 // 유일하게 켜진 창 (골목 재즈바)
 const wx=W*.2,wy=H*.62;
 c.fillStyle='rgba(255,180,90,.85)';c.fillRect(wx,wy,W*.07,H*.06);
 GameArt.addGlow(c,wx+W*.035,wy+H*.03,W*.16,'#ffb060',.55+.15*Math.sin(t*2));
 c.fillStyle='#070a1c';c.fillRect(wx+W*.03,wy,W*.012,H*.06);c.fillRect(wx,wy+H*.028,W*.07,H*.008);
 // 굳은 소음 조각들
 c.save();for(let i=0;i<10;i++){const a=t*.2+i;const px=W*(.12+.8*((i*0.37)%1)),py=H*(.12+.35*((i*.61)%1));
  c.globalAlpha=.25+.2*Math.sin(t+i*2);c.fillStyle='#aab0c8';c.fillRect(px,py,2,10+i%4*4);}
 c.restore();
};
GameArt.bgEnding=function(c,W,H,t){
 this._skyCity(c,W,H,t,'dawn');
 // 되살아나는 음표들
 c.save();for(let i=0;i<14;i++){const u=((i/14)+t*.03)%1;const px=u*W,py=H*(.5)-u*H*.32+Math.sin(t*1.5+i)*10;
  c.globalAlpha=.75*(1-u*.5);c.fillStyle='#ffe7a8';c.save();c.translate(px,py);c.rotate(Math.sin(t+i)*.3);noteGlyph(c,5.5);c.restore();}
 c.restore();
 // 도시 위로 번지는 오선지
 c.save();c.strokeStyle='rgba(255,230,170,.28)';c.lineWidth=1.6;
 for(let l=0;l<5;l++){c.beginPath();for(let x=0;x<=W;x+=14){const y=H*(.36+l*.018)+Math.sin(x*.021+t*.5)*H*.025;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
 c.restore();
};
GameArt.bgTrue=function(c,W,H,t){
 // 달빛 원형극장 위로 황금 오선지와 16정령 별
 const bgc=this.venueBg(5,W,H);c.drawImage(bgc.cv,0,0,W,H);
 this.pVenueAmphiFX(c,W,H,t,1);
 c.save();c.globalCompositeOperation='lighter';
 // 황금 광선
 for(let i=0;i<9;i++){const a=Math.PI+i/8*Math.PI;const gx=W/2,gy=H*.2;
  const g=lg(c,gx,gy,gx+Math.cos(a)*W*.6,gy+Math.sin(a)*W*.6,[[0,'rgba(255,220,140,.35)'],[1,'rgba(255,220,140,0)']]);
  c.fillStyle=g;poly(c,[[gx,gy],[gx+Math.cos(a-.05)*W*.62,gy+Math.sin(a-.05)*W*.62],[gx+Math.cos(a+.05)*W*.62,gy+Math.sin(a+.05)*W*.62]]);c.fill();}
 // 16정령 오브 아치
 for(let i=0;i<16;i++){
  const u=i/15,ang=Math.PI+u*Math.PI;const ox=W/2+Math.cos(ang)*W*.36,oy=H*.34+Math.sin(ang)*H*.19;
  const col=SPIRITS[i].col;const pulse=.6+.4*Math.sin(t*2.5+i*.7);
  this.addGlow(c,ox,oy,18,col,.75*pulse);
  c.fillStyle='#fff7e0';c.beginPath();c.arc(ox,oy,2.6*pulse+1,0,TAU);c.fill();
 }
 c.restore();
 // 황금 오선지
 c.save();c.strokeStyle='rgba(255,224,150,.55)';c.lineWidth=2;
 for(let l=0;l<5;l++){c.beginPath();for(let x=W*.12;x<=W*.88;x+=12){const y=H*(.12+l*.02)+Math.sin(x*.03+t*.6)*H*.02;x===W*.12?c.moveTo(x,y):c.lineTo(x,y);}c.stroke();}
 c.restore();
 this.addGlow(c,W/2,H*.19,H*.3,'#ffe0a0',.28+.08*Math.sin(t*2));
};
GameArt.bgEpilogue=function(c,W,H,t){
 this._skyCity(c,W,H,t,'morning');
 // 아침 구름
 c.fillStyle='rgba(255,255,255,.55)';
 for(let i=0;i<4;i++){const cx=((i*137+t*6)%(W+160))-80,cy=H*(.12+.05*i);for(let j=0;j<4;j++){c.beginPath();c.ellipse(cx+j*22-30,cy+((j%2)*6),26,12,0,0,TAU);c.fill();}}
 // 노래하는 새 (음표)
 for(let i=0;i<6;i++){const px=((i*83+t*20)%(W+50))-25,py=H*(.2+.06*(i%3))+Math.sin(t*2+i)*8;
  c.fillStyle='rgba(60,50,80,.75)';c.save();c.translate(px,py);c.rotate(Math.sin(t*2+i)*.3);noteGlyph(c,4.5);c.restore();}
};

/* ---------- 스토리 프레임 (배경 + 초상화 + 연출) ---------- */
GameArt.drawStoryFrame=function(c,W,H,cut,t,switchT){
 const who=cut.who;
 // 배경
 this.drawStoryBG(c,W,H,cut.bg,t);
 // 에셋 훅: 배경 이미지 오버라이드
 const ah=window.__assetHooks;
 if(ah&&ah.assetBg){try{c.save();c.globalAlpha=.8;c.drawImage(ah.assetBg,0,0,W,H);c.restore();}catch(e){}}
 // 스포트라이트 (초상화 뒤)
 if(who&&who!=='narrator'){
  c.save();c.globalCompositeOperation='lighter';
  const px=W*.5,py=H*.36;
  const sg=rg(c,px,py,10,px,py,Math.max(W,H)*.58,[[0,'rgba(255,214,150,.26)'],[.5,'rgba(255,190,110,.1)'],[1,'rgba(255,190,110,0)']]);
  c.fillStyle=sg;c.fillRect(0,0,W,H);
  // 위에서 내려오는 빛줄기
  c.fillStyle=lg(c,W/2,0,0,H*.75,[[0,'rgba(255,225,170,.18)'],[1,'rgba(255,225,170,0)']]);
  poly(c,[[W*.36,0],[W*.64,0],[W*.9,H*.8],[W*.1,H*.8]]);c.fill();
  c.restore();
 }
 // 초상화
 if(who&&who!=='narrator'){
  const s=Math.min(W/300,H/520)*1.06;
  const bodyBob=Math.sin(t*1.7)*2.2;
  this.drawPortrait(c,who,cut.emo||'calm',W*.5,H*.37+bodyBob,s,t);
 }else{
  // 내레이션: 무대 위 떠도는 음표
  c.save();c.globalCompositeOperation='lighter';
  for(let i=0;i<7;i++){const u=((i/7)+t*.045)%1;const px=W*(.12+.76*u),py=H*(.48-u*.28)+Math.sin(t*1.3+i*1.8)*12;
   c.globalAlpha=.5*(1-u*.6);c.fillStyle='#ffe7b8';c.save();c.translate(px,py);c.rotate(Math.sin(t+i)*.3);noteGlyph(c,6);c.restore();}
  c.restore();
 }
 // 하프톤 + 비네트 + 하단 페이드
 this.halftone(c,0,0,W,H,'#04030a',8,.55,.14);
 this.halftone(c,W*.25,H*.05,W*.5,H*.5,'#ffe0a0',11,.5,.045);
 const vg=rg(c,W/2,H*.42,Math.min(W,H)*.32,W/2,H*.5,Math.max(W,H)*.76,[[0,'rgba(0,0,0,0)'],[1,'rgba(3,2,10,.66)']]);
 c.fillStyle=vg;c.fillRect(0,0,W,H);
 c.fillStyle=lg(c,0,H*.72,0,H,[[0,'rgba(4,3,10,0)'],[1,'rgba(4,3,10,.72)']]);c.fillRect(0,H*.72,W,H*.28);
 // 컷 전환 와이프
 const k=clamp((switchT===undefined?t:switchT)/.42,0,1);
 if(k<1){
  c.save();c.fillStyle='rgba(5,3,12,'+(1-k)+')';c.fillRect(0,0,W,H);
  c.globalCompositeOperation='lighter';c.globalAlpha=(1-k)*.45;c.strokeStyle='#f4b942';c.lineWidth=26;
  c.beginPath();c.moveTo(-W*.3+k*W*1.5,H);c.lineTo(k*W*1.5-W*.3+W*.15,H*.1);c.stroke();c.restore();
 }
};
/* ===== 서사: 「침묵의 교향곡 — 잃어버린 6악장」 ===== */
const WHO={
 narrator:{name:'',narr:true},
 sea:{name:'세아'}, bass:{name:'바스 · 콘트라베이스령'},
 detune:{name:'디튠'}, prima:{name:'프리마'}, glass:{name:'글라스'},
 mute:{name:'뮤트'}, requie:{name:'레퀴'}, zero:{name:'제로'}
};
const STORY_META={
 prologue:{label:'서막 · 소음으로 굳은 밤'},
 ch0_in:{label:'제1악장 · 지하 재즈 바'}, ch0_boss:{label:'제1악장 · 디튠, 삐걱이는 왈츠'}, ch0_clear:{label:'제1악장 · 첫 번째 악장 «스윙»'},
 ch1_in:{label:'제2악장 · 버려진 오페라'}, ch1_boss:{label:'제2악장 · 프리마, 막 내린 아리아'}, ch1_clear:{label:'제2악장 · 두 번째 악장 «아리아»'},
 ch2_in:{label:'제3악장 · 유리 온실 홀'}, ch2_boss:{label:'제3악장 · 글라스, 얼어붙은 화음'}, ch2_clear:{label:'제3악장 · 세 번째 악장 «화음»'},
 ch3_in:{label:'제4악장 · 옥상 브라스 클럽'}, ch3_boss:{label:'제4악장 · 뮤트, 금관의 뮤트'}, ch3_clear:{label:'제4악장 · 네 번째 악장 «금관»'},
 ch4_in:{label:'제5악장 · 대성당 파이프'}, ch4_boss:{label:'제5악장 · 레퀴, 파이프의 레퀴엠'}, ch4_clear:{label:'제5악장 · 다섯 번째 악장 «레퀴엠»'},
 ch5_in:{label:'제6악장 · 달빛 원형극장'}, ch5_boss:{label:'제6악장 · 제로, 침묵의 마에스트로'}, ch5_clear:{label:'제6악장 · 여섯 번째 악장 «피날레»'},
 ending:{label:'종장 · 잠든 악장이 깨어나는 밤'},
 trueEnding:{label:'진엔딩 · 마지막 앙코르 악장'},
 epilogue:{label:'후일담 · 다시 문을 여는 밤'}
};
const L=(bg,who,emo,text)=>({bg,who,emo,text});
const STORY={
 prologue:[
  L('prologue','narrator','calm','그날 밤, 도시의 모든 음악이 소음으로 굳어 버렸다. 피아노는 톱니처럼 갈렸고, 노래는 유리 긁는 소리로 부서졌다.'),
  L('prologue','narrator','calm','라디오에서는 아무도 모르는 잡음만 흘렀고, 사람들은 저마다 귀를 막았다. 이상하게도, 아무도 그 소리가 슬프다고 말하지 않았다.'),
  L('prologue','sea','sad','…정말 끝난 건가요. 역 앞 음악당의 불이 꺼진 지도 백 일째예요.'),
  L('prologue','narrator','calm','폐관한 음악당의 소품실. 이끼 낀 악기 상자들 사이에서, 세아는 낡은 콘트라베이스 하나와 눈이 마주쳤다.'),
  L('prologue','bass','calm','허— 이 좀처럼 소리 없는 밤에, 꼬마 지휘자가 어쩐 일이지?'),
  L('prologue','sea','shock','악기가… 말을 해요? 당신은요? 여기 백 년 넘게 있던 그 베이스…!'),
  L('prologue','bass','resolve','나는 바스. 이 도시의 첫 합주를 지켜본 콘트라베이스 정령이지. — 들어라, 세아. 음악은 죽은 게 아니야. 여섯 악장으로 찢겨, 여섯 공연장에 갇혀 있을 뿐.'),
  L('prologue','bass','resolve','침묵의 지휘자들이 그 악장들을 지키고 있고, 열여섯 악기 정령이 잠들어 있지. 그걸 모두 깨우면— 잃어버린 6악장이 되살아나고, 마지막 앙코르 악장이 울려.'),
  L('prologue','sea','resolve','스승이 남긴 지휘봉이… 아직 반짝이고 있어요. 제가 갈게요. 제가 다시, 지휘할게요.'),
  L('prologue','bass','smile','좋아. 그 지휘봉이 아직 너를 고른 모양이군. 자, 꼬마 지휘자— 첫 번째 무대는 이 골목 아래, 지하 재즈 바다.')
 ],
 ch0_in:[
  L('v0','narrator','calm','계단을 내려갈수록 공기는 축축해지고, 벽돌 사이로 삐걱이는 리듬이 새어 나왔다. 「JAZZ」 네온이 가물거리는 지하 재즈 바.'),
  L('v0','sea','calm','무대 조명이 아직 켜져 있어요.… 손님도, 연주자도 없는데. 잔에 남은 얼음이 언 채로 굳어 있네요.'),
  L('v0','bass','calm','1악장 «스윙»이 여기 잠들어 있다. 그걸 지키는 녀석은 디튠— 한때 이 바에서 제일 박자를 잘 타던 지휘자였지.'),
  L('v0','bass','sad','어느 밤부턴가 박자를 놓치기 시작하더니, 스스로 박자를 부숴 버렸어. 어긋나 버리면… 다시는 소음에 아프지 않을 테니까.'),
  L('v0','sea','resolve','박자를 잃어버린 지휘자라면… 제가 다시 세어 줄게요. 하나, 둘— 그 박자에 맞춰 연주해요, 바스.')
 ],
 ch0_boss:[
  L('v0','narrator','calm','무대 위 스포트라이트가 탁 켜지고, 비틀린 페도라를 눌러쓴 그림자가 색소폰을 밀어 올렸다.'),
  L('v0','detune','corrupt','비켜…! 박자 따위 맞추면 또 소음이 돼! 어긋나 버리면— 아무도 안 들어 줘도 아프지 않아!'),
  L('v0','sea','resolve','어긋나도 괜찮아요, 디튠 님. 하나— 둘— 제가 다시 세면 돼요. 여기, 제 지휘봉이 들리나요?'),
  L('v0','bass','resolve','좋아, 꼬마 지휘자! 이 녀석의 엇박을 전부 받아쳐! 한 박자도 놓치지 마라!')
 ],
 ch0_clear:[
  L('v0','narrator','calm','마지막 박자가 떨어지자, 비틀린 음들이 제자리를 찾으며 부드러운 스윙으로 풀려났다. 먼지 쌓인 무대에 다시 금빛이 돌았다.'),
  L('v0','detune','cry','하, 하나… 둘… 아직 박자가— 들리네. 내가 이걸… 버리려고 했었나.'),
  L('v0','sea','smile','네, 디튠 님. 박자는 잃어버려도 다시 셀 수 있어요. 이제 무대, 다시 열어요.'),
  L('v0','narrator','calm','잠들어 있던 트럼펫령과 색소폰령이 스탠드 위에서 눈을 떴다. 제1악장 «스윙»이 첫 음을 울렸다.')
 ],
 ch1_in:[
  L('v1','narrator','calm','붉은 커튼이 천장까지 쌓인 폐극장. 부서진 샹들리에가 먼지 속에 빛을 삼키고, 객석은 백 개의 빈 의자만 남아 있었다.'),
  L('v1','sea','sad','여기… 제 스승님이 처음 지휘하셨던 극장이에요. 막이 내린 뒤로 한 번도 다시 열리지 못했다고 들었어요.'),
  L('v1','bass','calm','2악장 «아리아»가 이 무대 위에 묶여 있다. 지키는 건 프리마— 마지막 막이 내린 날, 아무도 듣지 않게 되자 스스로 노래를 삼켜 버린 디바지.'),
  L('v1','sea','sad','들어 줄 사람이 없어서… 목소리를 스스로 삼켰다고요?'),
  L('v1','bass','resolve','이번엔 관객이 있다. 너와, 나와— 그리고 이 지휘봉이지. 막을 다시 올려 보자.')
 ],
 ch1_boss:[
  L('v1','narrator','calm','막이 없는 무대 위로 흰 가면 쓴 그림자가 내려앉았다. 부서진 가면 틈으로 붉은 빛이 번쩍였다.'),
  L('v1','prima','corrupt','들어 줄 사람이 없으면… 아무도 듣지 않으면… 노래는 삼켜 버리는 게 나아. 그러면 아무도 상처받지 않아!'),
  L('v1','sea','resolve','들어요, 프리마 님. 저 극장 맨 앞줄에 있어요. 마지막 음까지— 끝까지 들을게요.'),
  L('v1','prima','corrupt','…마지막 음까지? 그 말… 지휘자, 네가 감히 약속할 수 있겠어?')
 ],
 ch1_clear:[
  L('v1','narrator','calm','숨겨 두었던 아리아가 다시 무대를 가로질렀다. 부서진 샹들리에에서 한 줄기 빛이, 오십 년 만에 관객석을 비췄다.'),
  L('v1','prima','cry','아아… 내 목소리가… 아직 여기 있었구나. 들어 주는 귀가 있다는 걸… 잊고 있었어.'),
  L('v1','sea','smile','멋진 아리아였어요. 저, 첫 줄부터 울컥했어요.'),
  L('v1','narrator','calm','첼로령과 플루트령이 무대 양옆에서 고개를 들었다. 제2악장 «아리아»의 긴 숨결이 극장을 채웠다.')
 ],
 ch2_in:[
  L('v2','narrator','calm','유리 돔에 달빛이 부서지며 들어오고, 서리 내린 잎사귀들이 숨을 죽이고 있었다. 얼어붙은 물방울이 공중에 그대로 멈춰 서 있었다.'),
  L('v2','sea','shock','이게… 화음이에요? 공중에 얼음 결정처럼 매달려 있어요. 소리가 여기서 굳어 버린 거네요.'),
  L('v2','bass','calm','3악장 «화음»이다. 지키는 건 글라스— 온실 악단의 조율사. 화음은 얼어야 깨지지 않는다며, 이 홀을 통째로 얼려 버렸지.'),
  L('v2','glass','corrupt','…녹이면 어긋나. 어긋나면 부서져. 아무도 맞춰 주지 않아. 얼음으로 붙들어 두는 수밖에…'),
  L('v2','sea','resolve','어긋나도 다시 맞추면 돼요, 글라스 님. 얼음보다 따뜻한 화음으로— 들려 드릴게요.')
 ],
 ch2_boss:[
  L('v2','narrator','calm','돔 한가운데, 수정 왕관을 인 그림자가 얼음 조각을 흩날리며 내려왔다. 발밑마다 유리 같은 서리가 번졌다.'),
  L('v2','glass','corrupt','발을 들이지 마라…! 이 화음은 내 얼음 안에만 있어야 온전해. 너희가 맞추는 순간, 다시 어긋날 거야.'),
  L('v2','sea','resolve','어긋난 화음도 다시 맞추는 게 연주예요. 이 온실에도 봄은 와야 하니까요.'),
  L('v2','bass','resolve','4박을 못 박고, 얼음장을 전부 쪼개 버려! 꼬마 지휘자, 박자를 넘겨줬다!')
 ],
 ch2_clear:[
  L('v2','narrator','calm','얼음 화음에 금이 가고, 16개의 빗방울이 제 음정을 찾으며 차례로 떨어졌다. 톡— 톡— 온실에 첫 물방울 소리가 울렸다.'),
  L('v2','glass','cry','…따뜻하구나. 어긋나도… 아프지 않은 화음이, 이렇게나 부드러웠구나.'),
  L('v2','sea','smile','들리나요? 얼음이 녹는 소리도 음악이에요.'),
  L('v2','narrator','calm','피아노령과 하프령이 얼어붙은 연못 위에서 눈을 떴다. 제3악장 «화음»이 물결처럼 번졌다.')
 ],
 ch3_in:[
  L('v3','narrator','calm','옥상으로 나서자 도시의 야경이 한눈에 펼쳐졌다. 그런데 아래에서 올라오는 건 리듬도 선율도 아닌, 귀를 찢는 소음의 파도뿐이었다.'),
  L('v3','sea','sad','아래 도시는… 아직도 소음에 삼켜져 있어요. 우리가 연주한다고 해서 저 소리가 멈추지는 않는데.'),
  L('v3','mute','corrupt','당연하지! 저 소리에 묻히는 순간, 네 음악은 아무도 못 들어! 그러니 입을 막는 거야— 나처럼!'),
  L('v3','bass','calm','4악장 «금관»을 지키는 뮤트다. 소음에 묻힐 바에야 스스로 입을 막아 버린 녀석. …허나 스스로 만든 벽은 스스로만 부술 수 있지.'),
  L('v3','sea','resolve','여기서는 다 들려요, 뮤트 님. 옥상 위에서, 제일 크게! 금관 소리 다 들려주세요.')
 ],
 ch3_boss:[
  L('v3','narrator','calm','네온 트럼펫 간판이 깜빡이는 가운데, 황동 갑옷을 걸친 거구가 난간을 짚고 일어섰다. 발밑에서 열기가 몽글몽글 올랐다.'),
  L('v3','mute','corrupt','막아 버리면 아프지 않아…! 아무리 불어도 아무도 안 들어 주는 밤이었으니까…!'),
  L('v3','sea','resolve','지금은 들어요! 제 귀도, 바스 귀도, 저 아래 잠깐 멈춰 선 사람들의 귀도— 다 여기 있어요!'),
  L('v3','bass','resolve','투덜대지 말고 불어라, 금관! 막힌 놈의 뮤트를 네 박자로 밀어 붙여!!')
 ],
 ch3_clear:[
  L('v3','narrator','calm','막혀 있던 종소리가 하늘로 뚫고 나갔다. 청명한 금관 소리가 밤공기를 타고, 아래 도시의 소음 한 줄기를 조용히 밀어냈다.'),
  L('v3','mute','cry','…들리네. 내 소리가… 이렇게 멀리까지. 스스로 막고 있던 건… 내 목소리였구나.'),
  L('v3','sea','smile','네! 아까보다 훨씬 멋져요. 옥상이 다 흔들렸어요!'),
  L('v3','narrator','calm','트롬본령과 호른령이 간판 위에서 환하게 빛났다. 제4악장 «금관»의 포효가 옥상에서 도시로 퍼졌다.')
 ],
 ch4_in:[
  L('v4','narrator','calm','성당의 문이 저절로 열렸다. 장미 창의 빛이 대리석 바닥에 조각조각 떨어지고, 거대한 파이프 오르간만이 숨을 참고 서 있었다.'),
  L('v4','sea','shock','파이프가… 울고 있어요? 아무도 바람을 넣지 않았는데, 저 낮은 소리가 성당 전체에서…'),
  L('v4','bass','sad','5악장 «레퀴엠»이다. 지키는 건 레퀴— 이 대성당의 오르간 연주자. 도시가 죽었다며, 음악을 장송곡으로 굳혀 버린 녀석이지.'),
  L('v4','requie','corrupt','이미 늦었어… 이 도시는 밤이 길고, 소리만 시끄러워. 장송곡만이 걸맞지… 쓸쓸한… 레퀴엠만이…'),
  L('v4','sea','resolve','아직 살아 있어요, 레퀴 님. 우리가 여기서 연주하고 있잖아요. 장송곡이 아니라— 다시 숨 쉬는 노래를요.')
 ],
 ch4_boss:[
  L('v4','narrator','calm','촛불들이 일제히 흔들리며 파이프의 그림자가 무대 위로 길게 늘어났다. 파이프 왕관을 쓴 그림자가 그 안에서 천천히 고개를 들었다.'),
  L('v4','requie','corrupt','노래로는 살아나지 않아… 장송곡 한 곡이면 충분해. 모두 잠들면… 아프지 않으니까…'),
  L('v4','sea','resolve','잠드는 대신, 같이 부를게요. 장송곡의 마지막 마디는 어차피— 다시 사는 노래로 이어지니까요.'),
  L('v4','bass','resolve','파이프가 부르는 저음은 내게 맡겨라! 꼬마 지휘자— 마지막 마디를 장송곡이 아닌 것으로 만들어!')
 ],
 ch4_clear:[
  L('v4','narrator','calm','오르간의 낮은 노래가 끝나지 않고 위로 솟구쳤다. 장송곡의 끝 마디가, 살아 있는 사람의 노래로 풀려났다.'),
  L('v4','requie','cry','…아, 아니구나. 마지막 마디가… 이어지고 있구나. 이 도시의 숨이… 아직 남아 있었구나.'),
  L('v4','sea','smile','네, 아직 한참 남았어요. 들어요, 이제 성당이 노래해요.'),
  L('v4','narrator','calm','오르간령과 드럼령이 제단 위에서 깨어났다. 제5악장 «레퀴엠»이 장미 창의 빛을 타고 하늘로 올라갔다.')
 ],
 ch5_in:[
  L('v5','narrator','calm','도시가 내려다보이는 언덕 위, 고대 원형극장의 돌계단에 달빛이 가득 차올랐다. 하늘에는 거대한 달— 그리고 별들로 그린 거대한 오선지.'),
  L('v5','bass','sad','여기가 마지막이다. 6악장 «피날레»를 삼킨 자— 제로. 이 도시를 침묵으로 덮은 진짜 마에스트로지.'),
  L('v5','sea','calm','…별로 그린 오선지가, 제 지휘봉이랑 똑같이 생겼어요.'),
  L('v5','zero','calm','왔는가, 마지막 지휘자. 나는 이 도시가 음악을 버리는 걸 오래 지켜봤다. 아름다웠던 음악이 소음으로 더러워지는 걸… 차마 볼 수 없어서, 모두 삼켜 두었다.'),
  L('v5','zero','corrupt','여섯 악장은 이제 내 안에 있다. 영원히… 깨끗하게. 소음으로 변하기 전에.'),
  L('v5','sea','resolve','음악은 박물관에 두는 게 아니에요, 제로 님. 지금 누군가의 가슴을 뛰게 해야— 음악이에요. 돌려주세요. 여섯 악장을.'),
  L('v5','bass','resolve','허… 제법인 말이구나, 꼬마 지휘자. 자, 열여섯 정령이 전부 모였든 아니든— 이 무대가 이 도시의 마지막 악장이다!')
 ],
 ch5_boss:[
  L('v5','narrator','calm','제로가 지휘봉을 들어 올리자, 밤하늘의 오선지가 검게 물들었다. 극장의 별빛이 하나둘, 그의 발밑으로 빨려 들어갔다.'),
  L('v5','zero','corrupt','노래하라. 그러나 끝내라. 이 도시가 다시 침묵할 수 있도록— 영원한 피날레를.'),
  L('v5','sea','resolve','끝내지 않아요. 피날레는, 다음 앙코르를 부르기 위해 있는 거예요!'),
  L('v5','bass','resolve','맞다! 꼬마 지휘자가 울리는 박자에 내 저음이 받쳐 준다— 전부, 다 털어 내 버려!'),
  L('v5','narrator','calm','두 지휘봉이 달빛 아래에서 부딪혔다. 여섯 악장의 모든 음이 원형극장 위로 쏟아져 올랐다.')
 ],
 ch5_clear:[
  L('v5','narrator','calm','마지막 박자가 달빛 속에 떨어지자, 제로의 검은 연미복에서 한 점씩 별이 흩어졌다. 삼켜졌던 여섯 악장이 제자리로 돌아왔다.'),
  L('v5','zero','sad','…아아. 소음이 아니었구나. 내가 들었던 건… 이렇게 따뜻한 소리였구나. 차마 잃기 싫어서, 영원히 가둬 두려 했던…'),
  L('v5','sea','smile','이제 돌려드릴게요, 제로 님. 대신— 다음 앙코르 때는, 관객석에서 들어 주세요.'),
  L('v5','zero','smile','…좋다. 그 한 번뿐인 앙코르가… 기대되는군.'),
  L('v5','narrator','calm','별이 되어 흩어지는 제로를 바라보며, 세아는 지휘봉을 높이 들었다. 여섯 악장이 도시의 밤하늘에 울리기 시작했다.')
 ],
 ending:[
  L('ending','narrator','calm','그날 밤, 도시의 소음이 처음으로 멈추었다. 아니— 소음인 줄 알았던 것이, 하나둘 음악으로 풀려나기 시작했다.'),
  L('ending','sea','happy','들리나요, 바스? 불빛 꺼진 골목에서도, 다리 위에서도— 사람들이 따라 부르기 시작했어요.'),
  L('ending','bass','smile','허— 백 년 만에 제일 시끄러운 밤이군. 싫지 않은 시끄러움이다.'),
  L('ending','sea','calm','여섯 악장은 돌아왔어요. 그런데… 뭔가 아직, 한 음이 비어 있는 것 같아요.'),
  L('ending','bass','calm','그건 «앙코르»지. 여섯 악장으로 끝나면 그건 연습이야. 열여섯 정령이 모두 고개를 들었을 때— 진짜 마지막 악장이 울린다.'),
  L('ending','narrator','calm','세아는 지휘봉을 내려다보았다. 지휘봉 끝의 작은 별이, 아직 깨어나지 못한 정령들의 이름을 조용히 불렀다.')
 ],
 trueEnding:[
  L('true','narrator','calm','열여섯 번째 정령이 눈을 뜨자, 달빛 원형극장의 돌계단이 하나씩 빛으로 물들었다. 아니— 도시 전체가 거대한 무대가 되었다.'),
  L('true','narrator','calm','하늘의 오선지 위로 열여섯 빛깔의 별이 올라앉았다. 트럼펫령이 첫 음을 불고, 색소폰령이 그 뒤를 물었다.'),
  L('true','sea','happy','다 왔어요, 바스! 열여섯 전부— 다 여기 있어요!'),
  L('true','bass','cry','허허… 백 년을 기다린 합주가, 이렇게… 이렇게 아름다울 줄이야.'),
  L('true','zero','smile','이것이… 앙코르의 소리인가. 내가 삼켜 버렸던 것은… 이 소리를 빼앗는 것이었구나.'),
  L('true','sea','resolve','지휘봉령— 스승님이 남긴 마지막 정령. 이제, 제 손과 함께 울려 주세요!'),
  L('true','narrator','calm','마지막 앙코르 악장— «침묵의 교향곡»이 도시를 가로질렀다. 굳어 있던 간판이 노래하고, 멈춘 신호등이 박자를 탔고, 잠든 아이의 꿈속에선 오케스트라가 울렸다.'),
  L('true','narrator','calm','그날 이후, 도시는 일 년에 한 번— 이 밤을 기억하는 축제를 열었다. 이름은 «마지막 앙코르 악장».')
 ],
 epilogue:[
  L('epilogue','narrator','calm','이듬해 봄. 지하 재즈 바의 문이 다시 열렸다. 네온 사인이 반짝이고, 무대 위에 디튠이 비틀린 페도라를 고쳐 쓰고 섰다.'),
  L('epilogue','detune','smile','자, 하나— 둘— 셋! 오늘은 아무도 박자를 놓치지 말란 말이야! …허, 어쩐지 탓할 사람도 없네.'),
  L('epilogue','narrator','calm','버려진 오페라의 막이 다시 올랐고, 유리 온실에선 얼음이 녹아 새 물소리가 났고, 옥상에선 금관이 밤을 깨웠고, 대성당은 장송곡 대신 저녁 기도를 올렸다.'),
  L('epilogue','sea','smile','바스, 오늘 밤에는 뭘 연주할까요? 도시가 내일도 듣고 싶어 하는 걸로.'),
  L('epilogue','bass','smile','정해 놓은 게 뭐 있나. 지휘봉을 들면, 그게 오늘의 악장이지. — 자, 꼬마 지휘자. 앙코르, 무한할 텐가?')
 ]
};
const STORY_LOG_LIST=[
 {key:'prologue',icon:'🎼'},
 {key:'ch0_in',icon:'🎷'},{key:'ch0_boss',icon:'🎩'},{key:'ch0_clear',icon:'✨'},
 {key:'ch1_in',icon:'🌹'},{key:'ch1_boss',icon:'🎭'},{key:'ch1_clear',icon:'✨'},
 {key:'ch2_in',icon:'❄️'},{key:'ch2_boss',icon:'💎'},{key:'ch2_clear',icon:'✨'},
 {key:'ch3_in',icon:'🏙️'},{key:'ch3_boss',icon:'🎺'},{key:'ch3_clear',icon:'✨'},
 {key:'ch4_in',icon:'⛪'},{key:'ch4_boss',icon:'🎹'},{key:'ch4_clear',icon:'✨'},
 {key:'ch5_in',icon:'🌙'},{key:'ch5_boss',icon:'🎼'},{key:'ch5_clear',icon:'✨'},
 {key:'ending',icon:'🌆'},{key:'trueEnding',icon:'👑'},{key:'epilogue',icon:'🌅'}
];
const STORY_TOTAL_CUTS=Object.keys(STORY).reduce((a,k)=>a+STORY[k].length,0);
function allCutsOf(keys){const out=[];for(const k of keys){const arr=STORY[k];if(!arr)continue;for(const cut of arr)out.push(Object.assign({key:k},cut));}return out;}

/* ============================================================================
 * 모듈 API
 * ========================================================================== */
function _resetCaches() {
  GameArt._glow = {}; GameArt._ht = {}; GameArt._bg = {}; GameArt._bossSprite = {};
}
PaletteFX.onChange(_resetCaches);

const GameArtApi = {};
for (const k of Object.keys(GameArt)) {
  const v = GameArt[k];
  if (typeof v === 'function') {
    GameArtApi[k] = function () {
      const a0 = arguments[0];
      if (a0 && typeof a0 === 'object' && a0.canvas) PaletteFX.attach(a0);
      return v.apply(GameArt, arguments);
    };
  } else GameArtApi[k] = v;
}
const GFXApi = { draw(c) { PaletteFX.attach(c); return GameFX.draw(c); } };
for (const k of Object.keys(GameFX)) { if (k === 'draw') continue; const v = GameFX[k]; GFXApi[k] = (typeof v === 'function') ? v.bind(GameFX) : v; }

const PORTRAIT_LIST = ['sea', 'bass', 'detune', 'prima', 'glass', 'mute', 'requie', 'zero'];
const EMOS = ['calm', 'resolve', 'smile', 'happy', 'shock', 'sad', 'cry', 'angry', 'corrupt', 'smug'];
const EMO_LABELS = { calm: '평온', resolve: '결의', smile: '미소', happy: '기쁨', shock: '경악', sad: '슬픔', cry: '오열', angry: '격노', corrupt: '타락', smug: '여유' };
const STORY_BGS = [
  { id: 'v0', name: 'v0 · 지하 재즈 바' }, { id: 'v1', name: 'v1 · 버려진 오페라' }, { id: 'v2', name: 'v2 · 유리 온실 홀' },
  { id: 'v3', name: 'v3 · 옥상 브라스 클럽' }, { id: 'v4', name: 'v4 · 대성당 파이프' }, { id: 'v5', name: 'v5 · 달빛 원형극장' },
  { id: 'prologue', name: '서막 · 소음으로 굳은 밤' }, { id: 'ending', name: '종장 · 잠든 악장이 깨어나는 밤' },
  { id: 'true', name: '진엔딩 · 마지막 앙코르 악장' }, { id: 'epilogue', name: '후일담 · 다시 문을 여는 밤' }
];

const api = {
  VERSION: 'v2.0', NUM: '077', SLUG: 'rhythm-orchestra', TITLE: '음악 악단 ULTRA v2.0',
  FILTERS: FILTER_ORDER, FILTER_META: FILTER_META, PaletteFX: PaletteFX,
  setFilter(name) { return PaletteFX.set(name); },
  getFilter() { return PaletteFX.get(); },
  setSize(w, h, dpr) { W = w | 0 || 390; H = h | 0 || 600; DPR = dpr || 1; _resetCaches(); return api; },
  VENUES: VENUES, SPIRITS: SPIRITS, CFG: CFG, WHO: WHO, STORY: STORY, STORY_META: STORY_META, STORY_BGS: STORY_BGS,
  EMOS: EMOS, EMO_LABELS: EMO_LABELS, PORTRAIT_LIST: PORTRAIT_LIST,
  BOSSES: VENUES.map(v => v.boss),
  Portraits: {
    draw(c, who, emo, x, y, s, t) { PaletteFX.attach(c); return GameArt.drawPortrait(c, who, emo || 'calm', x, y, s == null ? 1 : s, t || 0); },
    list: PORTRAIT_LIST.slice(), EMOS: EMOS.slice(), LABELS: EMO_LABELS, WHO: WHO
  },
  GameArt: GameArtApi,
  GameFX: GFXApi,
  _internal: { GameArt, GameFX, drawFaceV2, drawHeadShape, noteGlyph, starPath }
};

return api;
});
