/* 040-beast-guard V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter(none|neon|sepia|mono|halftone|ink) 옵션 지원 */
"use strict";
const V2DATA={"theme": {"kind": "forest", "accent": "#3e9e4f", "accent2": "#f2c14e", "seal": "獸", "style": "동물 우화 포스터"}, "chars": [{"id": "duri", "name": "두리", "role": "너구리 무술가 · 주인공", "species": "raccoon", "skin": "#b8a898", "hair": "#5a4a3a", "hairStyle": "spiky", "cloth": "#2e7d6b", "trim": "#f2c14e", "eye": "#241a12", "bg1": "#7fbf6a", "bg2": "#e6f5b8", "accessory": "scarf", "earCol": "#8a7a68", "muzzle": "#f5e6d0", "weapon": "fist", "pants": "#3a5a4a"}, {"id": "mimi", "name": "미미", "role": "토끼 척후 · 응원단장", "species": "rabbit", "skin": "#f5eef2", "hair": "#e8a7c0", "hairStyle": "none", "cloth": "#e86a92", "trim": "#ffd23f", "eye": "#7a2e4a", "bg1": "#ffb8d0", "bg2": "#fff0f5", "accessory": "flower", "earCol": "#f5eef2", "muzzle": "#fff5f7", "weapon": "fist", "pants": "#a84a6e"}, {"id": "bueong", "name": "부엉", "role": "올빼미 전령 · 해설", "species": "owl", "skin": "#a87e5a", "hair": "#7a5a3a", "hairStyle": "feather", "cloth": "#5a6e8a", "trim": "#e8d8a8", "eye": "#3a2a10", "bg1": "#8ab8d9", "bg2": "#e4f6ff", "accessory": "glasses", "earCol": "#7a5a3a", "weapon": "fist", "pants": "#3e4e66"}, {"id": "kung", "name": "쿵", "role": "멧돼지 대장 · 버섯 숲의 왕", "species": "boar", "skin": "#c98a7a", "hair": "#4a2e22", "hairStyle": "mohawk", "cloth": "#8a3b2e", "trim": "#f2a65a", "eye": "#2b1408", "bg1": "#e89a7a", "bg2": "#f7d49a", "accessory": "chain", "earCol": "#a86a5a", "muzzle": "#e8b8a8", "weapon": "fist", "pants": "#5e2e22"}, {"id": "seollang", "name": "설랑", "role": "얼음 늑대 · 얼음 강의 사냥꾼", "species": "wolf", "skin": "#dfeaf2", "hair": "#a8c8dd", "hairStyle": "spiky", "cloth": "#3a6e9e", "trim": "#cfeeff", "eye": "#14425e", "bg1": "#7ab8d9", "bg2": "#e4f6ff", "accessory": "scarf", "earCol": "#c8dde8", "muzzle": "#ffffff", "weapon": "claw", "pants": "#2e4e6e", "cape": "#2e5a7e"}, {"id": "pungho", "name": "풍호", "role": "바람 호랑이 · 대나무 언덕의 검객", "species": "tiger", "skin": "#f2a65a", "hair": "#d97e2c", "hairStyle": "slick", "cloth": "#2e6e4a", "trim": "#ffd23f", "eye": "#4a2a08", "bg1": "#6fae7a", "bg2": "#f0f7c0", "accessory": "amulet", "earCol": "#e89a4a", "muzzle": "#fff0d8", "weapon": "claw", "pants": "#224e36"}, {"id": "geumik", "name": "금익", "role": "황금 독수리 · 황금 둥지의 군주", "species": "eagle", "skin": "#f7e8c8", "hair": "#f2c14e", "hairStyle": "feather", "cloth": "#8a5a1d", "trim": "#ffd23f", "eye": "#6e3e05", "bg1": "#f3b84a", "bg2": "#fff3c4", "accessory": "crown", "earCol": "#e8b83e", "weapon": "claw", "pants": "#5e3e14", "cape": "#6e4a14"}], "heroLook": {"id": "duri", "name": "두리", "role": "너구리 무술가 · 주인공", "species": "raccoon", "skin": "#b8a898", "hair": "#5a4a3a", "hairStyle": "spiky", "cloth": "#2e7d6b", "trim": "#f2c14e", "eye": "#241a12", "bg1": "#7fbf6a", "bg2": "#e6f5b8", "accessory": "scarf", "earCol": "#8a7a68", "muzzle": "#f5e6d0", "weapon": "fist", "pants": "#3a5a4a"}, "monsters": [{"name": "토끼 척후", "species": "rabbit", "skin": "#f5eef2", "hair": "#e8a7c0", "hairStyle": "none", "cloth": "#e86a92", "trim": "#ffd23f", "eye": "#7a2e4a", "earCol": "#f5eef2", "muzzle": "#fff5f7", "weapon": "fist", "pants": "#a84a6e", "scale": 0.88}, {"name": "올빼미 전령", "species": "owl", "skin": "#a87e5a", "hair": "#7a5a3a", "hairStyle": "feather", "cloth": "#5a6e8a", "trim": "#e8d8a8", "eye": "#3a2a10", "earCol": "#7a5a3a", "weapon": "fist", "pants": "#3e4e66", "scale": 0.92}], "bosses": [{"name": "멧돼지 대장 쿵", "species": "boar", "skin": "#c98a7a", "hair": "#4a2e22", "hairStyle": "mohawk", "cloth": "#8a3b2e", "trim": "#f2a65a", "eye": "#2b1408", "accessory": "chain", "earCol": "#a86a5a", "muzzle": "#e8b8a8", "weapon": "fist", "pants": "#5e2e22", "scale": 1.42}, {"name": "얼음 늑대 설랑", "species": "wolf", "skin": "#dfeaf2", "hair": "#a8c8dd", "hairStyle": "spiky", "cloth": "#3a6e9e", "trim": "#cfeeff", "eye": "#14425e", "earCol": "#c8dde8", "muzzle": "#ffffff", "weapon": "claw", "pants": "#2e4e6e", "cape": "#2e5a7e", "scale": 1.38}, {"name": "바람 호랑이 풍호", "species": "tiger", "skin": "#f2a65a", "hair": "#d97e2c", "hairStyle": "slick", "cloth": "#2e6e4a", "trim": "#ffd23f", "eye": "#4a2a08", "accessory": "amulet", "earCol": "#e89a4a", "muzzle": "#fff0d8", "weapon": "claw", "pants": "#224e36", "scale": 1.42}, {"name": "황금 독수리 금익", "species": "eagle", "skin": "#f7e8c8", "hair": "#f2c14e", "hairStyle": "feather", "cloth": "#8a5a1d", "trim": "#ffd23f", "eye": "#6e3e05", "accessory": "crown", "earCol": "#e8b83e", "weapon": "claw", "pants": "#5e3e14", "cape": "#6e4a14", "scale": 1.45}], "chapters": [{"name": "버섯 숲", "sky": ["#7fbf6a", "#e6f5b8"], "ground": "#6fae57", "accent": "#e63946", "prop": "mushroom"}, {"name": "얼음 강", "sky": ["#7ab8d9", "#e4f6ff"], "ground": "#bfe3f2", "accent": "#3a6e9e", "prop": "ice"}, {"name": "대나무 언덕", "sky": ["#6fae7a", "#f0f7c0"], "ground": "#7fbf6a", "accent": "#2e6e4a", "prop": "bamboo"}, {"name": "황금 둥지", "sky": ["#f3b84a", "#fff3c4"], "ground": "#d9a84e", "accent": "#d98a1d", "prop": "nest"}]};
/* ===== V2 코드 드로잉 아트 엔진 (초상화 감정 7종 · 다층 패럴랙스 · 글로우 캐시) ===== */
const V2_EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const V2_EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
const V2_FILTERS={none:"",neon:"saturate(2.1) contrast(1.15) hue-rotate(-8deg)",sepia:"sepia(.72) contrast(1.05)",mono:"grayscale(1) contrast(1.08)",halftone:"contrast(1.55) saturate(.35) brightness(1.05)",ink:"grayscale(.85) contrast(1.32) brightness(1.08)"};
function v2FilterCss(f){if(!f)return"";return V2_FILTERS.hasOwnProperty(f)?V2_FILTERS[f]:f;}
function v2Shade(hex,f){if(!hex||hex[0]!=="#")return hex||"#888";const n=parseInt(hex.slice(1),16);let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));
 return "rgb("+r+","+g+","+b+")";}
function v2RR(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function v2Ell(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);c.fill();}
function v2Circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,6.2832);c.fill();}
function v2Poly(c,pts,col){c.fillStyle=col;c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();c.fill();}
const _v2GlowCache={};
function v2GlowSprite(col){if(_v2GlowCache[col])return _v2GlowCache[col];
 const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");
 const gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,col);gr.addColorStop(.35,col);
 gr.addColorStop(1,"rgba(0,0,0,0)");g.globalAlpha=.85;g.fillStyle=gr;g.fillRect(0,0,128,128);
 _v2GlowCache[col]=cv;return cv;}
function v2Glow(c,x,y,r,col,alpha){c.save();c.globalAlpha=alpha==null?.5:alpha;c.globalCompositeOperation="lighter";
 c.drawImage(v2GlowSprite(col),x-r,y-r,r*2,r*2);c.restore();}
const _v2VigCache={};
function v2Vignette(c,w,h){const k=w+"x"+h;let cv=_v2VigCache[k];
 if(!cv){cv=document.createElement("canvas");cv.width=Math.max(2,w>>1);cv.height=Math.max(2,h>>1);
  const g=cv.getContext("2d");const gr=g.createRadialGradient(cv.width/2,cv.height/2,Math.min(cv.width,cv.height)*.42,cv.width/2,cv.height/2,Math.max(cv.width,cv.height)*.78);
  gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.42)");g.fillStyle=gr;g.fillRect(0,0,cv.width,cv.height);
  _v2VigCache[k]=cv;}
 c.drawImage(cv,0,0,w,h);}
function v2ApplyOpts(c,x,y,w,h,opts){opts=opts||{};
 if(opts.tint){c.save();c.globalAlpha=.28;c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;c.fillRect(x,y,w,h);c.restore();
  c.save();c.globalAlpha=.12;c.fillStyle=opts.tint;c.fillRect(x,y,w,h);c.restore();}}
/* ---------- 초상화 ---------- */
function drawPortraitV2(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};emo=V2_EMOTIONS.indexOf(emo)>=0?emo:"neutral";
 c.save();v2RR(c,x,y,w,h,Math.min(18,w*.08));c.clip();
 const fc=v2FilterCss(opts.filter);if(fc){try{c.filter=fc;}catch(e){}}
 const bg=c.createLinearGradient(x,y,x,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2,cy=y+h*.45,R=Math.min(w,h)*.42;
 v2Glow(c,cx,cy,R*1.15,"#ffffff",.30);
 c.strokeStyle=ch.trim;c.globalAlpha=.55;c.lineWidth=Math.max(2,w*.012);
 c.beginPath();c.arc(cx,cy,R*1.0,0,6.2832);c.stroke();
 c.beginPath();c.arc(cx,cy,R*.88,0,6.2832);c.stroke();c.globalAlpha=1;
 // 테마 패턴 점/별
 c.fillStyle="rgba(255,255,255,.20)";
 for(let i=0;i<30;i++){const px=x+((i*73+19)%100)/100*w,py=y+((i*41+7)%100)/100*h;
  c.beginPath();c.arc(px,py,1.4+(i%3),0,6.2832);c.fill();}
 const u=w/200,bob=opts.bob?Math.sin(opts.bob)*2.2*u:0;
 const hurtShake=emo==="hurt"?Math.sin((opts.bob||0)*9)*1.6*u:0;
 const fx=cx+hurtShake,fy=y+h*.435+bob,fr=w*.205;
 const sp=ch.species||"human";
 // 몸통
 c.fillStyle=ch.cloth;c.beginPath();
 c.moveTo(cx-w*.47,y+h);c.quadraticCurveTo(cx-w*.45,y+h*.73,cx-w*.20,y+h*.695);
 c.lineTo(cx+w*.20,y+h*.695);c.quadraticCurveTo(cx+w*.45,y+h*.73,cx+w*.47,y+h);c.closePath();c.fill();
 c.fillStyle=v2Shade(ch.cloth,.72);c.beginPath();
 c.moveTo(cx-w*.47,y+h);c.quadraticCurveTo(cx-w*.45,y+h*.73,cx-w*.20,y+h*.695);
 c.lineTo(cx-w*.05,y+h*.695);c.quadraticCurveTo(cx-w*.22,y+h*.82,cx-w*.24,y+h);c.closePath();c.fill();
 // 옷깃/장식선
 c.strokeStyle=ch.trim;c.lineWidth=4*u;c.beginPath();
 c.moveTo(cx-w*.14,y+h*.70);c.lineTo(cx,y+h*.80);c.lineTo(cx+w*.14,y+h*.70);c.stroke();
 c.fillStyle=ch.trim;v2Circ(c,cx,y+h*.815,5*u,ch.trim);
 // 목
 c.fillStyle=v2Shade(ch.skin,.88);c.fillRect(fx-fr*.26,fy+fr*.62,fr*.52,fr*.55);
 // 뒤 머리카락(긴 머리/베일)
 if(ch.hairStyle==="long"||ch.hairStyle==="veil"){
  c.fillStyle=ch.hair;c.beginPath();
  c.moveTo(fx-fr*1.12,fy+fr*1.55);c.quadraticCurveTo(fx-fr*1.25,fy-fr*.7,fx,fy-fr*1.18);
  c.quadraticCurveTo(fx+fr*1.25,fy-fr*.7,fx+fr*1.12,fy+fr*1.55);
  c.quadraticCurveTo(fx+fr*.55,fy+fr*1.25,fx+fr*.62,fy+fr*.2);
  c.lineTo(fx-fr*.62,fy+fr*.2);c.quadraticCurveTo(fx-fr*.55,fy+fr*1.25,fx-fr*1.12,fy+fr*1.55);
  c.closePath();c.fill();}
 // 귀 (종족)
 const earC=ch.earCol||ch.skin,inner="#f2a7b8";
 if(sp==="rabbit"){[-1,1].forEach(s=>{c.save();c.translate(fx+s*fr*.52,fy-fr*.92);c.rotate(s*.16);
   v2Ell(c,0,-fr*.62,fr*.24,fr*.78,earC);v2Ell(c,0,-fr*.58,fr*.12,fr*.56,inner);c.restore();});}
 else if(sp==="wolf"||sp==="tiger"||sp==="raccoon"||sp==="boar"||sp==="sphinx"){
  [-1,1].forEach(s=>{v2Poly(c,[[fx+s*fr*.78,fy-fr*.55],[fx+s*fr*1.02,fy-fr*1.28],[fx+s*fr*.28,fy-fr*.92]],earC);
   v2Poly(c,[[fx+s*fr*.72,fy-fr*.66],[fx+s*fr*.88,fy-fr*1.08],[fx+s*fr*.44,fy-fr*.88]],inner);});}
 else if(sp==="owl"){[-1,1].forEach(s=>{v2Poly(c,[[fx+s*fr*.62,fy-fr*.82],[fx+s*fr*.95,fy-fr*1.35],[fx+s*fr*.20,fy-fr*1.02]],earC);});}
 else if(sp==="eagle"){[-1,1].forEach(s=>{v2Poly(c,[[fx+s*fr*.7,fy-fr*.6],[fx+s*fr*1.15,fy-fr*1.05],[fx+s*fr*.3,fy-fr*.95]],earC);});}
 else{[-1,1].forEach(s=>{v2Ell(c,fx+s*fr*.99,fy+fr*.05,fr*.17,fr*.26,v2Shade(ch.skin,.94));});}
 // 얼굴
 const faceGrad=c.createRadialGradient(fx-fr*.3,fy-fr*.35,fr*.2,fx,fy,fr*1.25);
 faceGrad.addColorStop(0,v2Shade(ch.skin,1.10));faceGrad.addColorStop(1,v2Shade(ch.skin,.90));
 c.fillStyle=faceGrad;c.beginPath();c.ellipse(fx,fy,fr,fr*1.08,0,0,6.2832);c.fill();
 // 주둥이/부리/코
 if(sp==="wolf"||sp==="tiger"||sp==="raccoon"||sp==="boar"){
  v2Ell(c,fx,fy+fr*.52,fr*.52,fr*.36,ch.muzzle||"#f5e6d0");
  if(sp==="boar"){v2Ell(c,fx,fy+fr*.42,fr*.34,fr*.24,"#e88ca0");
   v2Circ(c,fx-fr*.13,fy+fr*.42,fr*.055,"#8a3b4d");v2Circ(c,fx+fr*.13,fy+fr*.42,fr*.055,"#8a3b4d");
   [-1,1].forEach(s=>{v2Poly(c,[[fx+s*fr*.42,fy+fr*.78],[fx+s*fr*.58,fy+fr*.34],[fx+s*fr*.30,fy+fr*.62]],"#fff8e7");});}
  else{v2Ell(c,fx,fy+fr*.34,fr*.17,fr*.12,"#2b2118");}
  if(sp==="tiger"){c.strokeStyle="rgba(43,33,24,.75)";c.lineWidth=4.5*u;c.lineCap="round";
   [-1,1].forEach(s=>{for(let i=0;i<3;i++){c.beginPath();c.moveTo(fx+s*fr*.98,fy-fr*.25+i*fr*.30);
    c.lineTo(fx+s*fr*.68,fy-fr*.16+i*fr*.30);c.stroke();}});
   c.beginPath();c.moveTo(fx,fy-fr*1.02);c.lineTo(fx,fy-fr*.66);c.stroke();}
  if(sp==="raccoon"){c.fillStyle="rgba(43,33,24,.82)";c.beginPath();
   c.ellipse(fx,fy-fr*.08,fr*.92,fr*.34,0,0,6.2832);c.fill();
   c.fillStyle=ch.skin;c.beginPath();c.ellipse(fx,fy+fr*.30,fr*.55,fr*.34,0,0,6.2832);c.fill();}
 }else if(sp==="owl"||sp==="eagle"){
  v2Ell(c,fx-fr*.36,fy-fr*.10,fr*.40,fr*.44,"rgba(255,248,231,.92)");
  v2Ell(c,fx+fr*.36,fy-fr*.10,fr*.40,fr*.44,"rgba(255,248,231,.92)");
  const bk=sp==="eagle"?"#f2a007":"#e07b39";
  v2Poly(c,[[fx-fr*.20,fy+fr*.16],[fx+fr*.20,fy+fr*.16],[fx,fy+fr*.62]],bk);
  v2Poly(c,[[fx-fr*.20,fy+fr*.16],[fx,fy+fr*.62],[fx-fr*.05,fy+fr*.16]],v2Shade(bk,.8));
 }else if(sp==="rabbit"){v2Ell(c,fx,fy+fr*.46,fr*.40,fr*.28,ch.muzzle||"#fff5f7");
  v2Poly(c,[[fx-fr*.09,fy+fr*.30],[fx+fr*.09,fy+fr*.30],[fx,fy+fr*.44]],"#e86a92");
  c.fillStyle="#ffffff";c.fillRect(fx-fr*.11,fy+fr*.62,fr*.22,fr*.20);
  c.strokeStyle="rgba(0,0,0,.25)";c.lineWidth=1.6*u;c.strokeRect(fx-fr*.11,fy+fr*.62,fr*.22,fr*.20);
  c.beginPath();c.moveTo(fx,fy+fr*.62);c.lineTo(fx,fy+fr*.82);c.stroke();}
 else{ // human/zombie/ghost/sphinx 코
  c.strokeStyle=v2Shade(ch.skin,.72);c.lineWidth=3*u;c.lineCap="round";
  c.beginPath();c.moveTo(fx+fr*.03,fy+fr*.12);c.quadraticCurveTo(fx+fr*.13,fy+fr*.34,fx,fy+fr*.42);c.stroke();}
 if(sp==="zombie"||sp==="ghost"){
  c.strokeStyle="rgba(60,40,50,.8)";c.lineWidth=2.6*u;
  c.beginPath();c.moveTo(fx-fr*.72,fy+fr*.30);c.lineTo(fx-fr*.38,fy+fr*.44);c.stroke();
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(fx-fr*.66+i*fr*.09,fy+fr*.28+i*fr*.035);
   c.lineTo(fx-fr*.62+i*fr*.09,fy+fr*.42+i*fr*.035);c.stroke();}
  v2Ell(c,fx+fr*.62,fy-fr*.52,fr*.20,fr*.13,"rgba(120,90,140,.45)");}
 if(ch.scar){c.strokeStyle="rgba(150,60,60,.85)";c.lineWidth=3*u;c.lineCap="round";
  c.beginPath();c.moveTo(fx+fr*.55,fy-fr*.42);c.lineTo(fx+fr*.72,fy+fr*.05);c.stroke();}
 // 머리 스타일
 const hs=ch.hairStyle||"spiky",hc=ch.hair;
 if(hs==="turban"){c.fillStyle=hc;c.beginPath();c.ellipse(fx,fy-fr*.78,fr*1.06,fr*.58,0,Math.PI,0);c.fill();
  c.fillStyle=v2Shade(hc,.82);c.fillRect(fx-fr*1.06,fy-fr*.86,fr*2.12,fr*.30);
  c.strokeStyle=v2Shade(hc,.65);c.lineWidth=3*u;
  for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(fx+i*fr*.38,fy-fr*1.30);c.quadraticCurveTo(fx+i*fr*.44,fy-fr*.95,fx+i*fr*.38,fy-fr*.60);c.stroke();}
  v2Circ(c,fx,fy-fr*.72,fr*.15,ch.trim);v2Glow(c,fx,fy-fr*.72,fr*.4,ch.trim,.5);
  c.fillStyle=hc;c.beginPath();c.moveTo(fx+fr*.95,fy-fr*.8);c.quadraticCurveTo(fx+fr*1.3,fy+fr*.3,fx+fr*1.05,fy+fr*1.1);
  c.lineTo(fx+fr*.78,fy+fr*1.05);c.quadraticCurveTo(fx+fr*.92,fy+fr*.2,fx+fr*.8,fy-fr*.7);c.closePath();c.fill();}
 else if(hs==="hood"||hs==="veil"){c.fillStyle=hc;c.beginPath();
  c.ellipse(fx,fy-fr*.18,fr*1.16,fr*1.22,0,Math.PI*.95,Math.PI*2.05);c.fill();
  c.beginPath();c.moveTo(fx-fr*1.16,fy-fr*.1);c.quadraticCurveTo(fx-fr*1.22,fy+fr*1.2,fx-fr*.7,fy+fr*1.5);
  c.lineTo(fx-fr*.55,fy+fr*.4);c.quadraticCurveTo(fx-fr*.95,fy+fr*.2,fx-fr*1.0,fy-fr*.25);c.closePath();c.fill();
  c.beginPath();c.moveTo(fx+fr*1.16,fy-fr*.1);c.quadraticCurveTo(fx+fr*1.22,fy+fr*1.2,fx+fr*.7,fy+fr*1.5);
  c.lineTo(fx+fr*.55,fy+fr*.4);c.quadraticCurveTo(fx+fr*.95,fy+fr*.2,fx+fr*1.0,fy-fr*.25);c.closePath();c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=4*u;c.beginPath();c.ellipse(fx,fy-fr*.05,fr*1.02,fr*1.08,0,Math.PI*1.02,Math.PI*1.98);c.stroke();}
 else if(hs==="cap"){c.fillStyle=hc;c.beginPath();c.ellipse(fx,fy-fr*.72,fr*1.02,fr*.55,0,Math.PI,0);c.fill();
  v2Ell(c,fx+fr*.55,fy-fr*.66,fr*.72,fr*.16,v2Shade(hc,.8));v2Circ(c,fx,fy-fr*1.24,fr*.11,ch.trim);}
 else if(hs==="hat"){v2Ell(c,fx,fy-fr*.78,fr*1.35,fr*.22,hc);
  c.fillStyle=hc;c.fillRect(fx-fr*.72,fy-fr*1.45,fr*1.44,fr*.72);
  c.fillStyle=ch.trim;c.fillRect(fx-fr*.72,fy-fr*.98,fr*1.44,fr*.20);}
 else if(hs==="mohawk"){c.fillStyle=hc;for(let i=0;i<6;i++){const px=fx-fr*.55+i*fr*.22;
   v2Poly(c,[[px,fy-fr*.92],[px+fr*.13,fy-fr*(1.45+Math.sin(i*1.2)*.18)],[px+fr*.26,fy-fr*.90]],hc);}}
 else if(hs==="bun"){v2Circ(c,fx,fy-fr*1.18,fr*.34,hc);
  c.fillStyle=hc;c.beginPath();c.ellipse(fx,fy-fr*.80,fr*1.0,fr*.52,0,Math.PI,0);c.fill();
  c.fillStyle=ch.trim;c.fillRect(fx-fr*.98,fy-fr*.92,fr*1.96,fr*.13);}
 else if(hs==="slick"){c.fillStyle=hc;c.beginPath();
  c.moveTo(fx-fr,fy-fr*.35);c.quadraticCurveTo(fx-fr*.9,fy-fr*1.25,fx+fr*.15,fy-fr*1.18);
  c.quadraticCurveTo(fx+fr*1.05,fy-fr*1.05,fx+fr,fy-fr*.30);
  c.quadraticCurveTo(fx+fr*.45,fy-fr*.72,fx-fr*.1,fy-fr*.66);
  c.quadraticCurveTo(fx-fr*.7,fy-fr*.62,fx-fr,fy-fr*.35);c.closePath();c.fill();}
 else if(hs==="long"){c.fillStyle=hc;c.beginPath();
  c.moveTo(fx-fr*1.02,fy+fr*.15);c.quadraticCurveTo(fx-fr*1.05,fy-fr*1.15,fx,fy-fr*1.16);
  c.quadraticCurveTo(fx+fr*1.05,fy-fr*1.15,fx+fr*1.02,fy+fr*.15);
  c.quadraticCurveTo(fx+fr*.62,fy-fr*.55,fx+fr*.30,fy-fr*.38);
  c.quadraticCurveTo(fx,fy-fr*.78,fx-fr*.30,fy-fr*.38);
  c.quadraticCurveTo(fx-fr*.62,fy-fr*.55,fx-fr*1.02,fy+fr*.15);c.closePath();c.fill();
  v2Circ(c,fx+fr*.72,fy-fr*.78,fr*.13,ch.trim);}
 else if(hs==="spiky"){c.fillStyle=hc;c.beginPath();
  const spikes=[[-1.0,-.30],[-.92,-1.02],[-.55,-.72],[-.38,-1.28],[-.05,-.82],[.22,-1.34],[.48,-.80],[.78,-1.12],[1.0,-.35],[.62,-.58],[.25,-.70],[-.15,-.62],[-.6,-.58]];
  spikes.forEach((p,i)=>{const px=fx+p[0]*fr,py=fy+p[1]*fr;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);});
  c.closePath();c.fill();}
 else if(hs==="feather"){c.fillStyle=hc;for(let i=0;i<5;i++){const a=-.9+i*.45;
   c.save();c.translate(fx,fy-fr*.85);c.rotate(a);v2Ell(c,0,-fr*.42,fr*.15,fr*.48,i%2?v2Shade(hc,1.25):hc);c.restore();}}
 // 수염
 if(ch.beard){c.fillStyle=ch.hair;c.beginPath();
  c.moveTo(fx-fr*.78,fy+fr*.28);c.quadraticCurveTo(fx,fy+fr*1.55,fx+fr*.78,fy+fr*.28);
  c.quadraticCurveTo(fx+fr*.4,fy+fr*.78,fx,fy+fr*.72);
  c.quadraticCurveTo(fx-fr*.4,fy+fr*.78,fx-fr*.78,fy+fr*.28);c.closePath();c.fill();}
 /* 눈썹·눈·입 (감정) */
 const eyeY=fy-fr*.06,eyeDX=fr*.37,browY=fy-fr*.40;
 const browCol=(sp==="raccoon")?"#f5e6d0":v2Shade(ch.hair,.75);
 c.strokeStyle=browCol;c.lineWidth=5*u;c.lineCap="round";
 const brow=(s,dy,tilt)=>{c.beginPath();c.moveTo(fx+s*eyeDX-fr*.20,browY+dy+ (s>0?tilt:-tilt));
  c.quadraticCurveTo(fx+s*eyeDX,browY+dy-fr*.07,fx+s*eyeDX+fr*.20,browY+dy-(s>0?tilt:-tilt));c.stroke();};
 if(emo==="angry"){brow(-1,fr*.06,-fr*.13);brow(1,fr*.06,-fr*.13);}
 else if(emo==="sad"||emo==="hurt"){brow(-1,-fr*.02,fr*.12);brow(1,-fr*.02,fr*.12);}
 else if(emo==="surprised"){brow(-1,-fr*.13,0);brow(1,-fr*.13,0);}
 else if(emo==="determined"){brow(-1,fr*.03,-fr*.07);brow(1,fr*.03,-fr*.07);}
 else{brow(-1,0,fr*.02);brow(1,0,fr*.02);}
 const drawEye=(s)=>{
  const ex=fx+s*eyeDX;
  if(emo==="smile"){c.strokeStyle="#2b2118";c.lineWidth=5*u;c.beginPath();
   c.arc(ex,eyeY+fr*.04,fr*.16,Math.PI*1.08,Math.PI*1.92);c.stroke();return;}
  if(emo==="hurt"){c.strokeStyle="#2b2118";c.lineWidth=5*u;
   c.beginPath();c.moveTo(ex-fr*.14,eyeY-fr*.10);c.lineTo(ex+fr*.14,eyeY+fr*.12);c.stroke();
   c.beginPath();c.moveTo(ex+fr*.14,eyeY-fr*.10);c.lineTo(ex-fr*.14,eyeY+fr*.12);c.stroke();return;}
  const big=emo==="surprised"?1.28:1,half=emo==="sad"?.62:1;
  v2Ell(c,ex,eyeY,fr*.165*big,fr*.21*big*half,"#ffffff");
  v2Ell(c,ex,eyeY+fr*.015,fr*.105*big,fr*.14*big*half,ch.eye||"#2b2118");
  v2Circ(c,ex,eyeY+fr*.02,fr*.052*big,"#14100c");
  v2Circ(c,ex-fr*.04,eyeY-fr*.05,fr*.035,"#ffffff");
  if(emo==="angry"||emo==="determined"){c.fillStyle=ch.skin;c.beginPath();
   c.ellipse(ex,eyeY-fr*.13,fr*.19,fr*.11,0,Math.PI,0);c.fill();}
 };
 drawEye(-1);drawEye(1);
 // 볼터치/눈물/땀
 if(emo==="smile"){v2Ell(c,fx-fr*.66,fy+fr*.34,fr*.17,fr*.10,"rgba(242,120,140,.45)");
  v2Ell(c,fx+fr*.66,fy+fr*.34,fr*.17,fr*.10,"rgba(242,120,140,.45)");}
 if(emo==="sad"||emo==="hurt"){c.fillStyle="rgba(110,180,240,.9)";
  [-1,1].forEach(s=>{const tx=fx+s*eyeDX,ty=eyeY+fr*.30;
   c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+fr*.10,ty+fr*.22,tx,ty+fr*.30);
   c.quadraticCurveTo(tx-fr*.10,ty+fr*.22,tx,ty);c.fill();});}
 if(emo==="surprised"){c.fillStyle="rgba(150,210,250,.95)";
  const tx=fx+fr*.88,ty=fy-fr*.55;c.beginPath();c.moveTo(tx,ty);
  c.quadraticCurveTo(tx+fr*.13,ty+fr*.26,tx,ty+fr*.36);
  c.quadraticCurveTo(tx-fr*.13,ty+fr*.26,tx,ty);c.fill();}
 if(emo==="angry"){c.strokeStyle="#e63946";c.lineWidth=4.5*u;c.lineCap="round";
  const vx=fx+fr*.78,vy=fy-fr*.62;
  [[0,-1],[0,1],[-1,0],[1,0]].forEach(d=>{c.beginPath();
   c.moveTo(vx+d[0]*fr*.05,vy+d[1]*fr*.05);c.lineTo(vx+d[0]*fr*.19,vy+d[1]*fr*.19);c.stroke();});}
 // 입
 const my=fy+fr*(sp==="owl"||sp==="eagle"? .78 : sp==="boar"? .74 : .60);
 c.strokeStyle="#7a3b2e";c.lineWidth=5*u;c.lineCap="round";
 if(sp!=="owl"&&sp!=="eagle"){
  if(emo==="smile"){c.beginPath();c.arc(fx,my-fr*.10,fr*.24,Math.PI*.12,Math.PI*.88);c.stroke();
   c.fillStyle="rgba(160,60,60,.85)";c.beginPath();c.arc(fx,my-fr*.08,fr*.20,Math.PI*.15,Math.PI*.85);c.closePath();c.fill();}
  else if(emo==="angry"){c.beginPath();c.arc(fx,my+fr*.20,fr*.20,Math.PI*1.15,Math.PI*1.85);c.stroke();
   c.fillStyle="#fff";c.fillRect(fx-fr*.16,my-fr*.02,fr*.32,fr*.10);}
  else if(emo==="sad"){c.beginPath();c.arc(fx,my+fr*.22,fr*.18,Math.PI*1.18,Math.PI*1.82);c.stroke();}
  else if(emo==="surprised"){v2Ell(c,fx,my+fr*.04,fr*.13,fr*.18,"#6e2b2b");
   v2Ell(c,fx,my+fr*.13,fr*.08,fr*.07,"#c95d6a");}
  else if(emo==="determined"){c.beginPath();c.moveTo(fx-fr*.20,my);c.lineTo(fx+fr*.20,my-fr*.03);c.stroke();}
  else if(emo==="hurt"){c.beginPath();for(let i=0;i<=4;i++){const px=fx-fr*.20+i*fr*.10,py=my+(i%2?-fr*.06:fr*.05);
    if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.stroke();}
  else{c.beginPath();c.arc(fx,my-fr*.06,fr*.17,Math.PI*.2,Math.PI*.8);c.stroke();}
 }
 // 액세서리
 const acc=ch.accessory||"none";
 if(acc==="earring"){v2Circ(c,fx-fr*1.0,fy+fr*.34,fr*.09,ch.trim);v2Circ(c,fx+fr*1.0,fy+fr*.34,fr*.09,ch.trim);}
 else if(acc==="goggles"){c.strokeStyle="#2b2118";c.lineWidth=6*u;
  c.beginPath();c.moveTo(fx-fr*1.0,fy-fr*.62);c.lineTo(fx+fr*1.0,fy-fr*.62);c.stroke();
  [-1,1].forEach(s=>{c.fillStyle="rgba(140,220,255,.75)";c.beginPath();c.arc(fx+s*fr*.38,fy-fr*.62,fr*.24,0,6.2832);c.fill();
   c.strokeStyle=ch.trim;c.lineWidth=5*u;c.stroke();});}
 else if(acc==="crown"){c.fillStyle="#f2c14e";const cw=fr*1.15,cy0=fy-fr*1.28;
  c.beginPath();c.moveTo(fx-cw/2,cy0+fr*.34);c.lineTo(fx-cw/2,cy0);c.lineTo(fx-cw*.22,cy0+fr*.20);
  c.lineTo(fx,cy0-fr*.14);c.lineTo(fx+cw*.22,cy0+fr*.20);c.lineTo(fx+cw/2,cy0);
  c.lineTo(fx+cw/2,cy0+fr*.34);c.closePath();c.fill();
  v2Circ(c,fx,cy0+fr*.18,fr*.09,"#e63946");v2Circ(c,fx-cw*.32,cy0+fr*.20,fr*.06,"#35a7ff");
  v2Circ(c,fx+cw*.32,cy0+fr*.20,fr*.06,"#2ec4b6");}
 else if(acc==="mask"){c.fillStyle=ch.trim;c.beginPath();
  c.ellipse(fx,fy-fr*.06,fr*.88,fr*.30,0,0,6.2832);c.fill();
  c.fillStyle=ch.skin;[-1,1].forEach(s=>{c.beginPath();c.ellipse(fx+s*eyeDX,eyeY,fr*.20,fr*.17,0,0,6.2832);c.fill();});
  drawEye(-1);drawEye(1);}
 else if(acc==="glasses"){c.strokeStyle="#22222e";c.lineWidth=4.5*u;
  [-1,1].forEach(s=>{c.beginPath();c.arc(fx+s*eyeDX,eyeY,fr*.27,0,6.2832);c.stroke();});
  c.beginPath();c.moveTo(fx-eyeDX+fr*.27,eyeY);c.lineTo(fx+eyeDX-fr*.27,eyeY);c.stroke();}
 else if(acc==="headset"){c.strokeStyle="#22222e";c.lineWidth=7*u;
  c.beginPath();c.arc(fx,fy-fr*.08,fr*1.08,Math.PI*1.05,Math.PI*1.95);c.stroke();
  v2RR(c,fx-fr*1.22,fy-fr*.18,fr*.26,fr*.48,fr*.10);c.fillStyle="#22222e";c.fill();
  v2RR(c,fx+fr*.96,fy-fr*.18,fr*.26,fr*.48,fr*.10);c.fill();
  c.strokeStyle="#22222e";c.lineWidth=4.5*u;c.beginPath();
  c.moveTo(fx+fr*1.05,fy+fr*.28);c.quadraticCurveTo(fx+fr*.85,fy+fr*.72,fx+fr*.42,fy+fr*.70);c.stroke();
  v2Circ(c,fx+fr*.40,fy+fr*.70,fr*.075,ch.trim);}
 else if(acc==="scarf"){c.fillStyle=ch.trim;c.beginPath();
  c.ellipse(cx,y+h*.705,w*.30,h*.055,0,0,6.2832);c.fill();
  c.beginPath();c.moveTo(cx+w*.16,y+h*.72);c.lineTo(cx+w*.30,y+h*.72);
  c.lineTo(cx+w*.34,y+h*.92);c.lineTo(cx+w*.18,y+h*.90);c.closePath();c.fill();}
 else if(acc==="amulet"||acc==="chain"){c.strokeStyle=ch.trim;c.lineWidth=4*u;
  c.beginPath();c.arc(cx,y+h*.66,w*.17,Math.PI*.15,Math.PI*.85);c.stroke();
  v2Glow(c,cx,y+h*.83,w*.10,ch.trim,.55);v2Circ(c,cx,y+h*.83,fr*.16,ch.trim);
  v2Circ(c,cx,y+h*.83,fr*.08,v2Shade(ch.trim,1.35));}
 else if(acc==="bandage"){c.save();c.translate(fx-fr*.45,fy-fr*.72);c.rotate(-.5);
  c.fillStyle="#e8dcc0";v2RR(c,-fr*.34,-fr*.13,fr*.68,fr*.26,fr*.08);c.fill();
  c.fillStyle="#d8c8a4";v2RR(c,-fr*.12,-fr*.13,fr*.24,fr*.26,3);c.fill();c.restore();}
 else if(acc==="flower"){const px=fx+fr*.82,py=fy-fr*.72;
  for(let i=0;i<5;i++){const a=i/5*6.2832;v2Ell(c,px+Math.cos(a)*fr*.13,py+Math.sin(a)*fr*.13,fr*.11,fr*.11,"#ff8fab");}
  v2Circ(c,px,py,fr*.09,"#ffd23f");}
 else if(acc==="halo"){c.strokeStyle="rgba(255,220,120,.95)";c.lineWidth=6*u;
  c.beginPath();c.ellipse(fx,fy-fr*1.42,fr*.52,fr*.16,0,0,6.2832);c.stroke();
  v2Glow(c,fx,fy-fr*1.42,fr*.8,"#ffd97a",.4);}
 try{c.filter="none";}catch(e){}
 v2ApplyOpts(c,x,y,w,h,opts);
 c.restore();
 // 프레임
 c.save();c.strokeStyle=ch.trim;c.lineWidth=Math.max(2,w*.014);
 v2RR(c,x+1,y+1,w-2,h-2,Math.min(18,w*.08));c.stroke();c.restore();
}
/* ---------- 전신 피규어 ---------- */
function v2Figure(c,x,y,s,ch,opts){
 opts=opts||{};const t=opts.t||0,face=opts.face||1,run=opts.run?1:0;
 const atk=opts.atk||0,hurt=opts.hurt||0,guard=opts.guard?1:0,dead=opts.dead?1:0;
 c.save();c.translate(x,y);c.scale(face*s,s);
 if(dead)c.rotate(-1.35);
 const bob=run?Math.abs(Math.sin(t*.32))*5:Math.sin(t*.07)*1.6;
 const lean=run?.10:(atk>0?.16:0);
 c.translate(0,-bob);c.rotate(lean*.4);
 if(hurt>0)c.translate(-hurt*7,0);
 const sp=ch.species||"human";
 const legSwing=run?Math.sin(t*.32)*15:4;
 // 그림자
 c.save();c.rotate(-lean*.4);v2Ell(c,0,bob+3,30,7,"rgba(0,0,0,.30)");c.restore();
 // 망토/꼬리/날개 (뒤)
 if(ch.cape){c.fillStyle=ch.cape;c.beginPath();c.moveTo(-8,-86);
  c.quadraticCurveTo(-42,-60+Math.sin(t*.15)*4,-36,-8);c.lineTo(-12,-16);
  c.quadraticCurveTo(-18,-52,-4,-78);c.closePath();c.fill();}
 if(sp==="wolf"||sp==="tiger"||sp==="raccoon"||sp==="rabbit"){
  c.strokeStyle=ch.earCol||ch.skin;c.lineWidth=sp==="rabbit"?11:8;c.lineCap="round";
  c.beginPath();c.moveTo(-13,-38);c.quadraticCurveTo(-34,-34+Math.sin(t*.2)*5,-38,-52+Math.sin(t*.2)*6);c.stroke();
  if(sp==="raccoon"){c.strokeStyle="rgba(43,33,24,.8)";c.lineWidth=8;
   c.beginPath();c.moveTo(-30,-42);c.quadraticCurveTo(-36,-47,-38,-52);c.stroke();}}
 if(sp==="eagle"||sp==="owl"){const flap=Math.sin(t*.22)*10;
  c.fillStyle=v2Shade(ch.cloth,.85);c.beginPath();c.moveTo(-6,-80);
  c.quadraticCurveTo(-52,-96-flap,-58,-58-flap*.4);c.quadraticCurveTo(-34,-66,-14,-48);
  c.closePath();c.fill();
  c.strokeStyle=v2Shade(ch.cloth,.6);c.lineWidth=2.5;
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(-14-i*4,-76+i*6);
   c.quadraticCurveTo(-38,-84-flap+i*8,-54,-60-flap*.4+i*7);c.stroke();}}
 // 다리
 const pants=ch.pants||v2Shade(ch.cloth,.65);
 c.lineCap="round";
 [[-1,legSwing],[1,-legSwing]].forEach(L=>{
  c.strokeStyle=pants;c.lineWidth=11;
  c.beginPath();c.moveTo(L[0]*6,-40);c.lineTo(L[0]*7+L[1]*.55,-20);c.lineTo(L[0]*7+L[1],-2);c.stroke();
  c.fillStyle="#2b2118";v2Ell(c,L[0]*7+L[1]+4,-2,8,4.5,"#2b2118");});
 // 몸통
 const tg=c.createLinearGradient(0,-92,0,-36);tg.addColorStop(0,v2Shade(ch.cloth,1.12));tg.addColorStop(1,v2Shade(ch.cloth,.78));
 c.fillStyle=tg;c.beginPath();
 c.moveTo(-16,-38);c.quadraticCurveTo(-19,-78,-11,-90);c.lineTo(13,-90);
 c.quadraticCurveTo(20,-74,16,-38);c.quadraticCurveTo(0,-31,-16,-38);c.closePath();c.fill();
 c.fillStyle=ch.trim;c.fillRect(-16,-46,32,6); // 벨트
 v2Circ(c,1,-43,4.5,v2Shade(ch.trim,1.3));
 c.strokeStyle=ch.trim;c.lineWidth=3.4;c.beginPath();
 c.moveTo(-9,-89);c.lineTo(1,-76);c.lineTo(11,-89);c.stroke();
 // 뒤팔
 const armSwing=run?-legSwing*.8:Math.sin(t*.07)*3;
 c.strokeStyle=v2Shade(ch.cloth,.8);c.lineWidth=9.5;
 c.beginPath();c.moveTo(-11,-84);c.lineTo(-17+armSwing*.5,-62);c.lineTo(-14+armSwing,-46);c.stroke();
 v2Circ(c,-14+armSwing,-45,5.5,ch.skin);
 // 머리
 const hx=3,hy=-108,hr=19;
 if(sp==="rabbit"){[-1,1].forEach(sd=>{c.save();c.translate(hx+sd*8,hy-15);c.rotate(sd*.15+(run?-.25:0));
   v2Ell(c,0,-17,6,21,ch.earCol||ch.skin);v2Ell(c,0,-16,3,15,"#f2a7b8");c.restore();});}
 else if(sp==="wolf"||sp==="tiger"||sp==="raccoon"||sp==="boar"||sp==="sphinx"||sp==="owl"||sp==="eagle"){
  [-1,1].forEach(sd=>{v2Poly(c,[[hx+sd*13,hy-9],[hx+sd*18,hy-27],[hx+sd*4,hy-17]],ch.earCol||ch.skin);});}
 if(ch.hairStyle==="long"||ch.hairStyle==="veil"||ch.hairStyle==="hood"){
  c.fillStyle=ch.hair;c.beginPath();c.moveTo(hx-19,hy+26);
  c.quadraticCurveTo(hx-23,hy-16,hx,hy-21);c.quadraticCurveTo(hx+23,hy-16,hx+19,hy+26);
  c.quadraticCurveTo(hx+9,hy+12,hx+11,hy-4);c.lineTo(hx-11,hy-4);
  c.quadraticCurveTo(hx-9,hy+12,hx-19,hy+26);c.closePath();c.fill();}
 v2Circ(c,hx,hy,hr,ch.skin);
 c.fillStyle=v2Shade(ch.skin,.9);c.beginPath();c.ellipse(hx+4,hy+3,hr*.92,hr*.95,0,0,6.2832);c.fill();
 v2Circ(c,hx,hy,hr,ch.skin);
 if(sp==="wolf"||sp==="tiger"||sp==="raccoon"||sp==="boar"){
  v2Ell(c,hx+11,hy+7,11,8,ch.muzzle||"#f5e6d0");
  if(sp==="boar"){v2Ell(c,hx+16,hy+5,7,5.5,"#e88ca0");
   v2Poly(c,[[hx+12,hy+14],[hx+19,hy+2],[hx+8,hy+9]],"#fff8e7");}
  else v2Ell(c,hx+19,hy+3,4,3,"#2b2118");
  if(sp==="tiger"){c.strokeStyle="rgba(43,33,24,.8)";c.lineWidth=3;
   for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx-6+i*7,hy-18);c.lineTo(hx-4+i*7,hy-9);c.stroke();}}
  if(sp==="raccoon"){c.fillStyle="rgba(43,33,24,.85)";c.beginPath();
   c.ellipse(hx+5,hy-3,15,7.5,0,0,6.2832);c.fill();}}
 else if(sp==="owl"||sp==="eagle"){
  v2Ell(c,hx+7,hy-3,9,10,"rgba(255,248,231,.95)");
  v2Poly(c,[[hx+9,hy+2],[hx+24,hy+7],[hx+10,hy+13]],sp==="eagle"?"#f2a007":"#e07b39");}
 else if(sp==="rabbit"){v2Ell(c,hx+10,hy+8,8,6,ch.muzzle||"#fff5f7");
  c.fillStyle="#fff";c.fillRect(hx+11,hy+12,6,6);}
 // 머리 스타일 간략
 const hs=ch.hairStyle;
 if(hs==="turban"){c.fillStyle=ch.hair;c.beginPath();c.ellipse(hx,hy-11,21,12,0,Math.PI,0);c.fill();
  c.fillRect(hx-21,hy-14,42,7);v2Circ(c,hx+3,hy-11,4,ch.trim);
  c.beginPath();c.moveTo(hx-18,hy-12);c.quadraticCurveTo(hx-26,hy+12,hx-20,hy+28);
  c.lineTo(hx-13,hy+26);c.quadraticCurveTo(hx-17,hy+8,hx-13,hy-10);c.closePath();c.fill();}
 else if(hs==="cap"){c.fillStyle=ch.hair;c.beginPath();c.ellipse(hx,hy-10,19,11,0,Math.PI,0);c.fill();
  v2Ell(c,hx+17,hy-9,13,4,v2Shade(ch.hair,.8));}
 else if(hs==="hat"){v2Ell(c,hx,hy-13,26,5,ch.hair);c.fillStyle=ch.hair;
  c.fillRect(hx-13,hy-30,26,18);c.fillStyle=ch.trim;c.fillRect(hx-13,hy-19,26,5);}
 else if(hs==="mohawk"){c.fillStyle=ch.hair;for(let i=0;i<5;i++)
  v2Poly(c,[[hx-12+i*6,hy-15],[hx-8+i*6,hy-32+Math.abs(i-2)*3],[hx-4+i*6,hy-15]],ch.hair);}
 else if(hs==="bun"){v2Circ(c,hx-3,hy-23,8,ch.hair);
  c.fillStyle=ch.hair;c.beginPath();c.ellipse(hx,hy-12,18,10,0,Math.PI,0);c.fill();}
 else if(hs==="spiky"||hs==="feather"){c.fillStyle=ch.hair;c.beginPath();
  const pts=[[-17,-6],[-15,-22],[-7,-14],[-3,-27],[3,-15],[9,-28],[13,-14],[18,-20],[18,-5],[8,-11],[-4,-10],[-13,-9]];
  pts.forEach((p,i)=>{if(i===0)c.moveTo(hx+p[0],hy+p[1]);else c.lineTo(hx+p[0],hy+p[1]);});
  c.closePath();c.fill();}
 else if(hs==="slick"||hs==="long"){c.fillStyle=ch.hair;c.beginPath();
  c.ellipse(hx-1,hy-11,19,11,-.15,Math.PI,0);c.fill();}
 if(ch.beard){c.fillStyle=ch.hair;c.beginPath();c.moveTo(hx-12,hy+6);
  c.quadraticCurveTo(hx+6,hy+34,hx+17,hy+7);c.quadraticCurveTo(hx+6,hy+16,hx-4,hy+14);
  c.quadraticCurveTo(hx-10,hy+13,hx-12,hy+6);c.closePath();c.fill();}
 if(ch.accessory==="crown"){c.fillStyle="#f2c14e";c.beginPath();
  c.moveTo(hx-13,hy-20);c.lineTo(hx-13,hy-32);c.lineTo(hx-5,hy-24);c.lineTo(hx+2,hy-36);
  c.lineTo(hx+9,hy-24);c.lineTo(hx+16,hy-32);c.lineTo(hx+16,hy-20);c.closePath();c.fill();
  v2Circ(c,hx+2,hy-24,3.4,"#e63946");}
 if(ch.accessory==="halo"){c.strokeStyle="rgba(255,220,120,.95)";c.lineWidth=3.4;
  c.beginPath();c.ellipse(hx,hy-30,13,4.4,0,0,6.2832);c.stroke();}
 if(ch.accessory==="headset"){c.strokeStyle="#22222e";c.lineWidth=4;
  c.beginPath();c.arc(hx,hy-2,20,Math.PI*1.05,Math.PI*1.9);c.stroke();
  c.fillStyle="#22222e";v2RR(c,hx-23,hy-8,7,13,3);c.fill();}
 // 눈
 const eyeCol=ch.eye||"#2b2118";
 if(hurt>0.4||dead){c.strokeStyle="#2b2118";c.lineWidth=2.6;
  c.beginPath();c.moveTo(hx+6,hy-6);c.lineTo(hx+13,hy+1);c.stroke();
  c.beginPath();c.moveTo(hx+13,hy-6);c.lineTo(hx+6,hy+1);c.stroke();}
 else{v2Ell(c,hx+10,hy-3,3.6,4.6,"#fff");v2Circ(c,hx+11.4,hy-3,2.4,eyeCol);
  v2Circ(c,hx+12.2,hy-4.4,1,"#fff");
  c.strokeStyle=v2Shade(ch.hair,.7);c.lineWidth=2.8;c.lineCap="round";
  c.beginPath();c.moveTo(hx+5,hy-10);c.lineTo(hx+15,hy-8.4);c.stroke();}
 // 앞팔 + 무기
 const weapon=ch.weapon||"fist";
 let hx2=20,hy2=-58;
 if(guard){hx2=17;hy2=-70;}
 else if(atk>0){const p=1-atk;hx2=14+Math.sin(p*Math.PI)*26;hy2=-78+Math.sin(p*Math.PI)*22;}
 else{hx2=17-armSwing*.6;hy2=-56+Math.sin(t*.07)*2;}
 c.strokeStyle=ch.cloth;c.lineWidth=10;c.lineCap="round";
 c.beginPath();c.moveTo(11,-84);c.quadraticCurveTo(19,-72,hx2,hy2);c.stroke();
 v2Circ(c,hx2,hy2,6,ch.skin);
 if(weapon==="sword"||weapon==="scimitar"){
  const ang=guard?-.5:(atk>0?(-1.9+(1-atk)*2.6):.55);
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  if(atk>0){c.save();c.globalAlpha=.30;const ag=c.createLinearGradient(0,0,64,0);
   ag.addColorStop(0,"rgba(255,255,255,0)");ag.addColorStop(1,ch.trim);
   c.fillStyle=ag;c.beginPath();c.moveTo(0,0);c.arc(0,0,62,-.55,.25);c.closePath();c.fill();c.restore();}
  c.fillStyle="#3a2a1a";c.fillRect(-3,-3.4,13,6.8);
  c.fillStyle=ch.trim;c.fillRect(9,-7,4.6,14);
  const bg2=c.createLinearGradient(13,0,60,0);bg2.addColorStop(0,"#cfd8dc");bg2.addColorStop(1,"#ffffff");
  c.fillStyle=bg2;c.beginPath();c.moveTo(13,-3.6);
  if(weapon==="scimitar")c.quadraticCurveTo(42,-11,60,-4);
  else c.lineTo(56,-2.6);
  c.lineTo(63,0);c.lineTo(56,3);c.lineTo(13,3.6);c.closePath();c.fill();
  c.restore();}
 else if(weapon==="staff"||weapon==="wand"){
  const ang=guard?-.3:(atk>0?(-1.4+(1-atk)*2.0):.35);
  c.save();c.translate(hx2,hy2);c.rotate(ang);
  c.strokeStyle="#5a3a22";c.lineWidth=5;c.beginPath();c.moveTo(-14,10);c.lineTo(38,-30);c.stroke();
  v2Glow(c,41,-33,20,ch.trim,.65);v2Circ(c,41,-33,7,ch.trim);
  v2Circ(c,38.6,-35.6,2.6,"#fff");c.restore();}
 else if(weapon==="cannon"||weapon==="gun"){
  const ang=opts.aim!=null?opts.aim:(atk>0?-.12:0);
  c.save();c.translate(hx2-4,hy2);c.rotate(ang);
  c.fillStyle="#37474f";v2RR(c,-8,-7,44,14,5);c.fill();
  c.fillStyle="#263238";v2RR(c,28,-9,13,18,4);c.fill();
  c.fillStyle=ch.trim;c.fillRect(2,-7,6,14);
  if(opts.charge>0){v2Glow(c,44,0,12+opts.charge*22,ch.trim,.4+opts.charge*.5);
   v2Circ(c,44,0,4+opts.charge*6,"#fff");}
  c.restore();}
 else if(weapon==="claw"){
  c.strokeStyle="#f5f0e0";c.lineWidth=3.4;c.lineCap="round";
  for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(hx2+4,hy2+i*4);
   c.quadraticCurveTo(hx2+15,hy2+i*6,hx2+19,hy2+i*7+3);c.stroke();}}
 else{ // fist
  v2Circ(c,hx2+2,hy2,7.6,ch.skin);
  c.strokeStyle=v2Shade(ch.skin,.7);c.lineWidth=2;
  c.beginPath();c.arc(hx2+2,hy2,7.6,-.6,1.1);c.stroke();
  if(atk>0)v2Glow(c,hx2+6,hy2,20,ch.trim,.45);}
 if(guard){c.save();c.globalAlpha=.75;c.strokeStyle=ch.trim;c.lineWidth=4;
  c.beginPath();c.arc(8,-66,34,-1.05,1.05);c.stroke();
  c.globalAlpha=.22;c.fillStyle=ch.trim;c.beginPath();
  c.arc(8,-66,34,-1.05,1.05);c.lineTo(8,-66);c.closePath();c.fill();c.restore();}
 if(hurt>0){c.save();c.globalAlpha=hurt*.4;c.fillStyle="#ff2b2b";
  c.beginPath();c.ellipse(0,-62,26,52,0,0,6.2832);c.fill();c.restore();}
 c.restore();
}
/* ---------- 배경 ---------- */
function v2Seeded(i){const v=Math.sin(i*127.1+311.7)*43758.5453;return v-Math.floor(v);}
function drawBackgroundV2(c,w,h,chap,scroll,opts){
 opts=opts||{};const data=opts._data||V2DATA;
 const z=data.chapters[Math.max(0,Math.min(data.chapters.length-1,chap|0))];
 const kind=data.theme.kind;
 c.save();const fc=v2FilterCss(opts.filter);if(fc){try{c.filter=fc;}catch(e){}}
 const sky=c.createLinearGradient(0,0,0,h);sky.addColorStop(0,z.sky[0]);sky.addColorStop(1,z.sky[1]);
 c.fillStyle=sky;c.fillRect(0,0,w,h);
 const gy=h*.82;
 // 태양/달
 const sunX=w*.76-((scroll*.02)%(w*.1)),sunY=h*.20;
 v2Glow(c,sunX,sunY,h*.30,z.accent||"#ffd97a",kind==="horror"?.28:.5);
 v2Circ(c,sunX,sunY,h*.085,kind==="horror"?"#ece2cc":"#fff3c4");
 if(kind==="horror"){v2Circ(c,sunX-h*.035,sunY-h*.02,h*.075,z.sky[0]);}
 // 별/먼지
 c.fillStyle=kind==="desert"?"rgba(255,240,200,.5)":"rgba(255,255,255,.65)";
 for(let i=0;i<46;i++){const px=((v2Seeded(i+chap*57)*w*1.4-scroll*.05)%(w+20)+w+20)%(w+20)-10;
  const py=v2Seeded(i*3+chap)*h*.5;c.globalAlpha=.25+v2Seeded(i*7)*.6;
  c.beginPath();c.arc(px,py,1+v2Seeded(i*11)*1.8,0,6.2832);c.fill();}
 c.globalAlpha=1;
 // 원경 실루엣 (패럴랙스 .18)
 const layer=(par,col,drawFn)=>{c.fillStyle=col;const off=-((scroll*par)%w);
  for(let k=-1;k<2;k++){c.save();c.translate(off+k*w,0);drawFn();c.restore();}};
 const silCol=v2Shade(z.sky[0],kind==="horror"?.55:.72);
 layer(.16,silCol,()=>{
  if(kind==="desert"){
   // 피라미드/신전 기둥
   v2Poly(c,[[w*.06,gy],[w*.30,gy-h*.42],[w*.54,gy]],silCol);
   v2Poly(c,[[w*.30,gy-h*.42],[w*.54,gy],[w*.40,gy]],v2Shade(silCol,.8));
   v2Poly(c,[[w*.58,gy],[w*.74,gy-h*.30],[w*.90,gy]],v2Shade(silCol,.9));
   for(let i=0;i<5;i++){const px=w*.02+i*w*.045;c.fillRect(px,gy-h*.24,w*.016,h*.24);}
   c.fillRect(0,gy-h*.27,w*.24,h*.035);
  }else if(kind==="forest"){
   for(let i=0;i<7;i++){const px=w*(.04+i*.145),th=h*(.34+v2Seeded(i+chap)*.22);
    c.fillRect(px-3,gy-th,6,th);
    v2Circ(c,px,gy-th,h*.085,silCol);v2Circ(c,px-h*.05,gy-th+h*.05,h*.06,silCol);
    v2Circ(c,px+h*.05,gy-th+h*.05,h*.06,silCol);}
   v2Poly(c,[[0,gy],[w*.34,gy-h*.30],[w*.62,gy]],v2Shade(silCol,.88));
   v2Poly(c,[[w*.5,gy],[w*.82,gy-h*.36],[w*1.05,gy]],v2Shade(silCol,.8));
  }else{
   for(let i=0;i<8;i++){const px=i*w*.13,bh=h*(.26+v2Seeded(i*3+chap*9)*.30);
    c.fillRect(px,gy-bh,w*.105,bh);
    v2Poly(c,[[px-4,gy-bh],[px+w*.052,gy-bh-h*.07],[px+w*.105+4,gy-bh]],v2Shade(silCol,.8));
    c.fillStyle="rgba(255,214,120,.75)";
    for(let wy=0;wy<4;wy++)for(let wx=0;wx<2;wx++)
     if(v2Seeded(i*31+wy*7+wx+chap)>.45)c.fillRect(px+8+wx*w*.045,gy-bh+12+wy*h*.075,w*.024,h*.04);
    c.fillStyle=silCol;}
  }});
 // 중경 (패럴랙스 .42)
 const midCol=v2Shade(z.ground,.78);
 layer(.42,midCol,()=>{
  if(kind==="desert"){
   c.beginPath();c.moveTo(0,gy);
   for(let px=0;px<=w;px+=w/16)c.lineTo(px,gy-h*.10-Math.sin(px/w*6.28+chap)*h*.045);
   c.lineTo(w,gy);c.closePath();c.fill();
   // 야자/오벨리스크/유적 기둥
   for(let i=0;i<4;i++){const px=w*(.12+i*.26);
    if(z.prop==="ruin"||z.prop==="temple"){c.fillRect(px,gy-h*.30,w*.028,h*.30);
     c.fillRect(px-w*.012,gy-h*.335,w*.052,h*.04);
     if(i%2)c.fillRect(px+w*.06,gy-h*.18,w*.028,h*.18);}
    else{c.strokeStyle=midCol;c.lineWidth=6;c.lineCap="round";
     c.beginPath();c.moveTo(px,gy);c.quadraticCurveTo(px+8,gy-h*.18,px+16,gy-h*.27);c.stroke();
     for(let f=0;f<6;f++){const a=-.4-f*.42;c.beginPath();c.moveTo(px+16,gy-h*.27);
      c.quadraticCurveTo(px+16+Math.cos(a)*h*.11,gy-h*.27+Math.sin(a)*h*.09-h*.03,
       px+16+Math.cos(a)*h*.17,gy-h*.27+Math.sin(a)*h*.13+h*.02);c.stroke();}}}
  }else if(kind==="forest"){
   c.beginPath();c.moveTo(0,gy);
   for(let px=0;px<=w;px+=w/16)c.lineTo(px,gy-h*.07-Math.sin(px/w*9.4+chap*2)*h*.035);
   c.lineTo(w,gy);c.closePath();c.fill();
   for(let i=0;i<5;i++){const px=w*(.08+i*.21);
    if(z.prop==="mushroom"){c.fillStyle="#f5e6d0";c.fillRect(px-6,gy-h*.15,12,h*.15);
     c.fillStyle="#e63946";c.beginPath();c.ellipse(px,gy-h*.15,h*.085,h*.05,0,Math.PI,0);c.fill();
     v2Circ(c,px-h*.035,gy-h*.185,h*.014,"#fff");v2Circ(c,px+h*.03,gy-h*.165,h*.011,"#fff");
     c.fillStyle=midCol;}
    else if(z.prop==="ice"){v2Poly(c,[[px-16,gy],[px,gy-h*.26],[px+16,gy]],"rgba(200,235,255,.85)");
     v2Poly(c,[[px,gy-h*.26],[px+16,gy],[px+2,gy]],"rgba(150,205,240,.8)");c.fillStyle=midCol;}
    else if(z.prop==="bamboo"){for(let bI=0;bI<3;bI++){const bx=px+bI*13-13;
      c.fillStyle="#4d9e57";c.fillRect(bx-4,gy-h*.42,8,h*.42);
      c.fillStyle="#35703e";for(let sgm=1;sgm<5;sgm++)c.fillRect(bx-4,gy-h*.42+sgm*h*.084,8,3);
      c.strokeStyle="#4d9e57";c.lineWidth=3.4;
      c.beginPath();c.moveTo(bx,gy-h*.40);c.quadraticCurveTo(bx+22,gy-h*.46,bx+34,gy-h*.40);c.stroke();}
     c.fillStyle=midCol;}
    else{ // nest
     c.strokeStyle="#8a5a2b";c.lineWidth=7;c.lineCap="round";
     c.beginPath();c.moveTo(px,gy);c.quadraticCurveTo(px+4,gy-h*.2,px-14,gy-h*.34);c.stroke();
     c.beginPath();c.moveTo(px+2,gy-h*.18);c.quadraticCurveTo(px+26,gy-h*.28,px+40,gy-h*.36);c.stroke();
     v2Ell(c,px+16,gy-h*.37,h*.075,h*.032,"#a06a35");
     v2Ell(c,px+8,gy-h*.395,h*.026,h*.02,"#fff3c4");v2Ell(c,px+24,gy-h*.395,h*.026,h*.02,"#ffe9a8");
     c.fillStyle=midCol;}}
  }else{
   for(let i=0;i<6;i++){const px=w*(.05+i*.17);
    if(z.prop==="cemetery"){c.fillStyle=midCol;
     v2RR(c,px,gy-h*.17,w*.045,h*.17,8);c.fill();
     c.fillRect(px+w*.075,gy-h*.13,5,h*.13);c.fillRect(px+w*.075-9,gy-h*.115,23,5);
     c.strokeStyle=midCol;c.lineWidth=6;c.lineCap="round";
     c.beginPath();c.moveTo(px+w*.13,gy);c.quadraticCurveTo(px+w*.135,gy-h*.22,px+w*.10,gy-h*.32);c.stroke();
     c.lineWidth=3.4;c.beginPath();c.moveTo(px+w*.115,gy-h*.24);
     c.quadraticCurveTo(px+w*.16,gy-h*.30,px+w*.19,gy-h*.28);c.stroke();}
    else if(z.prop==="hospital"){c.fillStyle=midCol;c.fillRect(px,gy-h*.30,w*.11,h*.30);
     c.fillStyle="rgba(182,255,59,.5)";
     for(let wy=0;wy<3;wy++)c.fillRect(px+8,gy-h*.26+wy*h*.085,w*.03,h*.045);
     c.fillStyle="#b5121b";const cxp=px+w*.082,cyp=gy-h*.245;
     c.fillRect(cxp-3,cyp-11,6,22);c.fillRect(cxp-11,cyp-3,22,6);c.fillStyle=midCol;}
    else{c.fillStyle=midCol;c.fillRect(px,gy-h*.20,w*.12,h*.20);
     v2Poly(c,[[px-6,gy-h*.20],[px+w*.06,gy-h*.30],[px+w*.12+6,gy-h*.20]],v2Shade(midCol,.8));
     c.fillStyle="rgba(255,180,90,.8)";c.fillRect(px+w*.02,gy-h*.15,w*.028,h*.05);
     c.fillRect(px+w*.075,gy-h*.15,w*.028,h*.05);c.fillStyle=midCol;}}
  }});
 // 지면
 const gg=c.createLinearGradient(0,gy,0,h);gg.addColorStop(0,z.ground);gg.addColorStop(1,v2Shade(z.ground,.62));
 c.fillStyle=gg;c.fillRect(0,gy,w,h-gy);
 c.fillStyle="rgba(255,255,255,.28)";c.fillRect(0,gy,w,3);
 // 지면 패턴 (스크롤)
 c.save();c.beginPath();c.rect(0,gy,w,h-gy);c.clip();
 if(kind==="desert"){c.strokeStyle="rgba(120,70,30,.35)";c.lineWidth=2.4;
  for(let i=0;i<14;i++){const px=((i*w/9-scroll*.85)%(w+120)+w+120)%(w+120)-60;
   const py=gy+10+(i%4)*(h-gy)*.24;c.beginPath();
   c.moveTo(px,py);c.quadraticCurveTo(px+34,py-7,px+74,py);c.stroke();}}
 else if(kind==="forest"){for(let i=0;i<40;i++){
   const px=((v2Seeded(i*13)*w*1.3-scroll*.85)%(w+30)+w+30)%(w+30)-15;
   const py=gy+6+v2Seeded(i*17)*(h-gy-12);
   c.strokeStyle="rgba(30,80,40,.55)";c.lineWidth=2.2;c.lineCap="round";
   c.beginPath();c.moveTo(px,py);c.lineTo(px-3,py-9);c.moveTo(px,py);c.lineTo(px+1,py-11);
   c.moveTo(px,py);c.lineTo(px+5,py-8);c.stroke();
   if(i%7===0)v2Circ(c,px+8,py-4,3.2,["#ff8fab","#ffd23f","#fff"][i%3]);}}
 else{ // horror: 갈라진 땅 + 하프톤
  c.strokeStyle="rgba(0,0,0,.5)";c.lineWidth=2;
  for(let i=0;i<10;i++){const px=((i*w/7-scroll*.85)%(w+100)+w+100)%(w+100)-50;
   c.beginPath();c.moveTo(px,gy+8);c.lineTo(px+22,gy+(h-gy)*.4);c.lineTo(px+8,gy+(h-gy)*.75);c.stroke();}
  c.fillStyle="rgba(0,0,0,.30)";
  for(let yy=gy+6;yy<h;yy+=11)for(let xx=((yy/11|0)%2)*6;xx<w;xx+=12){
   c.beginPath();c.arc(xx,yy,1.7,0,6.2832);c.fill();}}
 c.restore();
 // 전경 실루엣 (패럴랙스 1.25)
 c.fillStyle="rgba(10,8,16,.38)";
 const fo=-((scroll*1.25)%(w*.5));
 for(let k=-1;k<3;k++){const bx=fo+k*w*.5;
  if(kind==="desert"){v2Poly(c,[[bx,h],[bx+w*.07,h-h*.16],[bx+w*.13,h]],"rgba(90,50,25,.45)");}
  else if(kind==="forest"){c.strokeStyle="rgba(16,46,26,.55)";c.lineWidth=7;c.lineCap="round";
   c.beginPath();c.moveTo(bx,h);c.quadraticCurveTo(bx+10,h-h*.14,bx+26,h-h*.20);c.stroke();
   c.lineWidth=4;c.beginPath();c.moveTo(bx+16,h-h*.16);c.quadraticCurveTo(bx+38,h-h*.20,bx+52,h-h*.16);c.stroke();}
  else{c.fillRect(bx,h-h*.13,7,h*.13);c.fillRect(bx-11,h-h*.115,29,6);}}
 // 떠다니는 입자
 const tNow=opts.t||0;
 c.fillStyle=kind==="horror"?"rgba(200,255,170,.5)":"rgba(255,246,220,.55)";
 for(let i=0;i<26;i++){const px=((v2Seeded(i*23)*w-scroll*.3+Math.sin(tNow*.02+i)*14)%(w+20)+w+20)%(w+20)-10;
  const py=(v2Seeded(i*29)*h*.85+Math.sin(tNow*.03+i*1.7)*9+h)%h;
  c.globalAlpha=.2+v2Seeded(i*31)*.55;c.beginPath();c.arc(px,py,1.3+v2Seeded(i*37)*2.2,0,6.2832);c.fill();}
 c.globalAlpha=1;
 try{c.filter="none";}catch(e){}
 v2ApplyOpts(c,0,0,w,h,opts);
 v2Vignette(c,w,h);
 c.restore();
}
/* ---------- FX ---------- */
const V2_FX_KINDS=["shockwave","burst","trail","sparkle","ring","slash","parry","charge"];
function drawFXV2(c,kind,x,y,s,t,col){
 col=col||V2DATA.theme.accent;c.save();c.translate(x,y);c.scale(s,s);
 const p=((t%60)+60)%60/60;
 if(kind==="shockwave"){c.strokeStyle=col;c.lineWidth=5*(1-p)+1;c.globalAlpha=1-p;
  c.beginPath();c.ellipse(0,0,12+p*72,(12+p*72)*.42,0,0,6.2832);c.stroke();
  c.globalAlpha=(1-p)*.6;c.beginPath();c.ellipse(0,0,6+p*46,(6+p*46)*.42,0,0,6.2832);c.stroke();}
 else if(kind==="burst"){for(let i=0;i<14;i++){const a=i/14*6.2832+Math.sin(i*7)*.2;
   const d=8+p*58;c.strokeStyle=i%3?col:"#fff";c.lineWidth=3.4;c.lineCap="round";c.globalAlpha=1-p*.7;
   c.beginPath();c.moveTo(Math.cos(a)*d*.55,Math.sin(a)*d*.55);
   c.lineTo(Math.cos(a)*d,Math.sin(a)*d);c.stroke();
   v2Circ(c,Math.cos(a)*d,Math.sin(a)*d,2.6,col);}}
 else if(kind==="trail"){for(let i=0;i<6;i++){c.globalAlpha=.5-i*.075;
   v2Ell(c,-i*15,Math.sin(t*.3-i)*4,15-i*1.6,9-i,col);}}
 else if(kind==="sparkle"){for(let i=0;i<8;i++){const a=t*.05+i*.785;
   const px=Math.cos(a)*34,py=Math.sin(a)*26-8,r=4+Math.sin(t*.3+i*2)*2.4;
   c.fillStyle=i%2?col:"#fff";c.globalAlpha=.9;
   c.beginPath();c.moveTo(px,py-r*1.7);c.quadraticCurveTo(px,py,px+r*1.7,py);
   c.quadraticCurveTo(px,py,px,py+r*1.7);c.quadraticCurveTo(px,py,px-r*1.7,py);
   c.quadraticCurveTo(px,py,px,py-r*1.7);c.fill();}}
 else if(kind==="ring"){c.strokeStyle=col;c.lineWidth=4.4;c.globalAlpha=.9;
  c.beginPath();c.ellipse(0,0,38+Math.sin(t*.16)*5,15+Math.sin(t*.16)*2,0,0,6.2832);c.stroke();
  c.globalAlpha=.45;c.beginPath();c.ellipse(0,0,50+Math.sin(t*.16+1)*6,20,0,0,6.2832);c.stroke();
  v2Glow(c,0,0,44,col,.35);}
 else if(kind==="slash"){c.rotate(-.7+p*1.1);const gr=c.createLinearGradient(0,0,76,0);
  gr.addColorStop(0,"rgba(255,255,255,0)");gr.addColorStop(1,col);
  c.fillStyle=gr;c.globalAlpha=.85;c.beginPath();c.moveTo(0,0);
  c.arc(0,0,74,-.42,.30);c.closePath();c.fill();
  c.strokeStyle="#fff";c.lineWidth=3;c.beginPath();c.arc(0,0,72,-.40,.28);c.stroke();}
 else if(kind==="parry"){v2Glow(c,0,0,52,col,.7);
  c.strokeStyle="#fff";c.lineWidth=4;c.lineCap="round";
  for(let i=0;i<6;i++){const a=i/6*6.2832+t*.04;
   c.beginPath();c.moveTo(Math.cos(a)*10,Math.sin(a)*10);
   c.lineTo(Math.cos(a)*(30+p*22),Math.sin(a)*(30+p*22));c.stroke();}
  c.strokeStyle=col;c.lineWidth=3.4;c.globalAlpha=1-p;
  c.beginPath();c.arc(0,0,14+p*40,0,6.2832);c.stroke();}
 else if(kind==="charge"){v2Glow(c,0,0,30+Math.sin(t*.4)*8,col,.65);
  v2Circ(c,0,0,9+Math.sin(t*.4)*2.4,"#fff");v2Circ(c,0,0,15,col);
  c.strokeStyle=col;c.lineWidth=3;
  for(let i=0;i<8;i++){const a=t*.12+i*.785,d=26+Math.sin(t*.3+i)*6;
   c.beginPath();c.moveTo(Math.cos(a)*(d+12),Math.sin(a)*(d+12));
   c.lineTo(Math.cos(a)*d,Math.sin(a)*d);c.stroke();}}
 c.restore();
}
/* ---------- API 조립 ---------- */
function makeGameSpritesV2(data){
 const byId={};data.chars.forEach(ch=>byId[ch.id]=ch);
 return{
  theme:data.theme,characters:data.chars,emotions:V2_EMOTIONS.slice(),
  emotionNames:Object.assign({},V2_EMOTION_KO),chapters:data.chapters,
  fxKinds:V2_FX_KINDS.slice(),filters:Object.keys(V2_FILTERS),
  drawPortrait(c,x,y,w,h,charId,emo,opts){
   const ch=typeof charId==="string"?(byId[charId]||data.chars[0]):charId;
   drawPortraitV2(c,x,y,w,h,ch,emo,opts);},
  drawHero(c,x,y,s,opts){opts=opts||{};const fc=v2FilterCss(opts.filter);
   c.save();if(fc){try{c.filter=fc;}catch(e){}}
   v2Figure(c,x,y,s,data.heroLook,opts);try{c.filter="none";}catch(e){}
   if(opts.tint){c.save();c.globalAlpha=.16;c.fillStyle=opts.tint;
    c.beginPath();c.ellipse(x,y-58*s,34*s,62*s,0,0,6.2832);c.fill();c.restore();}
   c.restore();},
  drawMonster(c,x,y,s,opts){opts=opts||{};const m=data.monsters[(opts.index||0)%data.monsters.length];
   const fc=v2FilterCss(opts.filter);c.save();if(fc){try{c.filter=fc;}catch(e){}}
   v2Figure(c,x,y,s*(m.scale||1),m,opts);try{c.filter="none";}catch(e){}
   if(opts.tint){c.save();c.globalAlpha=.16;c.fillStyle=opts.tint;
    c.beginPath();c.ellipse(x,y-58*s,34*s,62*s,0,0,6.2832);c.fill();c.restore();}
   c.restore();},
  drawBoss(c,x,y,s,opts){opts=opts||{};const b=data.bosses[(opts.index||0)%data.bosses.length];
   const fc=v2FilterCss(opts.filter);c.save();if(fc){try{c.filter=fc;}catch(e){}}
   v2Glow(c,x,y-80*s,95*s,b.trim,.30);
   v2Figure(c,x,y,s*(b.scale||1.35),b,opts);try{c.filter="none";}catch(e){}
   if(opts.tint){c.save();c.globalAlpha=.16;c.fillStyle=opts.tint;
    c.beginPath();c.ellipse(x,y-80*s,46*s,84*s,0,0,6.2832);c.fill();c.restore();}
   c.restore();},
  drawBackground(c,w,h,chap,scroll,opts){opts=Object.assign({},opts,{_data:data});
   drawBackgroundV2(c,w,h,chap,scroll,opts);},
  drawFX(c,kind,x,y,s,t,col){drawFXV2(c,kind,x,y,s,t,col||data.theme.accent);}
 };
}

window.GameSpritesV2=makeGameSpritesV2(V2DATA);
