/* 045-barrage-chef V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt), tint/filter 옵션 지원
   화풍: 푸드 팝아트 — 하프톤 망점·굵은 외곽선·원색 (v1 계승) × 맛의 별자리 네온 글로우 */
"use strict";
window.__V2_THEME={"kind": "chef", "accent": "#ff4fa0", "accent2": "#ffe14f", "characters": [{"id": "momo", "name": "모모", "role": "탄막 셰프 · 주인공", "skin": "#ffd9b3", "hair": "#ff5a3c", "cloth": "#fff6e0", "trim": "#ff4fa0", "eye": "#7a2a12", "hairStyle": "spiky", "accessory": "chefhat", "bg1": "#6e1b4d", "bg2": "#ff9ecb", "seed": 1}, {"id": "rua", "name": "루아", "role": "소믈리에 · 동료", "skin": "#ffe3c4", "hair": "#5e2a6e", "cloth": "#3a1b5e", "trim": "#c77dff", "eye": "#5e2a8a", "hairStyle": "long", "accessory": "earring", "bg1": "#2a1245", "bg2": "#7b5ea7", "seed": 2}, {"id": "halme", "name": "순자 할머니", "role": "국밥 장인 · 스승", "skin": "#f0c297", "hair": "#e8e2d4", "cloth": "#8a5a2a", "trim": "#ffb703", "eye": "#4a2c12", "hairStyle": "bun", "accessory": "glasses", "bg1": "#4a2c12", "bg2": "#c98a4a", "seed": 3}, {"id": "yawang", "name": "야왕", "role": "야시장의 왕 · 라이벌", "skin": "#e8a87a", "hair": "#1c1410", "cloth": "#c9184a", "trim": "#ffd23f", "eye": "#2a1a0c", "hairStyle": "cap", "accessory": "chain", "bg1": "#3d0a24", "bg2": "#a4133c", "seed": 4}, {"id": "cosmo", "name": "코스모", "role": "우주 주방장", "skin": "#c9e8ff", "hair": "#2a6ea8", "cloth": "#e8f6ff", "trim": "#4cc9f0", "eye": "#14507a", "hairStyle": "slick", "accessory": "goggles", "bg1": "#0a1a3d", "bg2": "#2a6ea8", "seed": 5}, {"id": "critic", "name": "심판관 베르", "role": "미식 평론가 · 혀의 심판관", "skin": "#f4e2d0", "hair": "#2b2b33", "cloth": "#17171d", "trim": "#ffe14f", "eye": "#8a6a00", "hairStyle": "slick", "accessory": "glasses", "bg1": "#0d0d14", "bg2": "#3d3d4a", "seed": 6}, {"id": "umami", "name": "우마미", "role": "맛의 정령", "skin": "#ffe9f2", "hair": "#ff8fab", "cloth": "#fff0f6", "trim": "#ff5a8a", "eye": "#c9184a", "hairStyle": "twin", "accessory": "feather", "bg1": "#5e1440", "bg2": "#ff8fab", "seed": 7}], "zones": [{"name": "동네 식당", "sky": ["#2a0f2e", "#6e1b4d", "#c93b6e"], "sun": "#ffe14f", "glow": "#ff9ecb", "sunX": 0.78, "sunY": 0.16, "far": "#3d1440", "mid": "#571d4a", "farY": 0.62, "midY": 0.74, "groundY": 0.86, "ground": ["#8a2a52", "#4a1430"], "seed": 3}, {"name": "야시장", "sky": ["#160a2e", "#3d1b6e", "#8a2a7a"], "sun": "#ffb703", "glow": "#ff7ab0", "sunX": 0.2, "sunY": 0.14, "far": "#241040", "mid": "#3a1a5e", "farY": 0.6, "midY": 0.73, "groundY": 0.86, "ground": ["#5e2456", "#2c1230"], "seed": 11}, {"name": "우주 주방", "sky": ["#050514", "#141040", "#3a1b6e"], "sun": "#aef1ff", "glow": "#7ae0ff", "sunX": 0.5, "sunY": 0.12, "far": "#0e0a2e", "mid": "#1c1450", "farY": 0.58, "midY": 0.72, "groundY": 0.86, "ground": ["#2a1b5e", "#120a30"], "seed": 23}]};
(function(){
const T=window.__V2_THEME;
const EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
function shade(hex,f){if(!hex||hex[0]!=="#")return hex||"#888";const n=parseInt(hex.slice(1),16);
 let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));
 return "rgb("+r+","+g+","+b+")";}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,6.2832);}
function ell(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.2832);}
/* 글로우 캐시: 그림자 블러 남발 대신 오프스크린 방사형 그라데이션 재사용 */
const glowCache={};
function glowSprite(color){if(glowCache[color])return glowCache[color];
 const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");
 const gr=g.createRadialGradient(64,64,2,64,64,64);
 gr.addColorStop(0,color);gr.addColorStop(.35,color+"aa");gr.addColorStop(1,color+"00");
 g.fillStyle=gr;g.fillRect(0,0,128,128);glowCache[color]=cv;return cv;}
function drawGlow(c,x,y,r,color,alpha){c.save();c.globalAlpha=alpha==null?.8:alpha;
 c.globalCompositeOperation="lighter";c.drawImage(glowSprite(color),x-r,y-r,r*2,r*2);c.restore();}

/* ===== 초상화: 캐릭터 파라미터(피부/머리/의상/머리형/액세서리) × 감정 7종 ===== */
function drawPortrait(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};emo=EMOTIONS.indexOf(emo)>=0?emo:"neutral";
 c.save();rr(c,x,y,w,h,Math.min(18,w*.08));c.clip();
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const bg=c.createLinearGradient(x,y,x,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2,cy=y+h*.45,R=Math.min(w,h)*.42;
 drawGlow(c,cx,cy,R*1.3,"#ffffff",.28);
 c.strokeStyle=ch.trim;c.globalAlpha=.55;c.lineWidth=Math.max(2,w*.012);
 circ(c,cx,cy,R);c.stroke();circ(c,cx,cy,R*.88);c.globalAlpha=.3;c.stroke();c.globalAlpha=1;
 /* 테마 패턴 점묘 */
 c.fillStyle="rgba(255,255,255,.18)";
 for(let i=0;i<30;i++){const px=x+((i*73+((ch.seed||0)*31))%100)/100*w,py=y+((i*41+((ch.seed||0)*17))%100)/100*h;
  circ(c,px,py,1.4+(i%3));c.fill();}
 const u=w/200,bob=opts.bob?Math.sin(opts.bob)*2.2*u:0;
 const fx=cx,fy=y+h*.43+bob,fr=w*.205;
 /* 몸통·의상 */
 c.fillStyle=ch.cloth;c.beginPath();
 c.moveTo(cx-w*.47,y+h);c.quadraticCurveTo(cx-w*.45,y+h*.75,cx-w*.20,y+h*.705);
 c.lineTo(cx+w*.20,y+h*.705);c.quadraticCurveTo(cx+w*.45,y+h*.75,cx+w*.47,y+h);c.closePath();c.fill();
 c.fillStyle=shade(ch.cloth,.7);c.beginPath();
 c.moveTo(cx,y+h*.705);c.lineTo(cx+w*.20,y+h*.705);
 c.quadraticCurveTo(cx+w*.45,y+h*.75,cx+w*.47,y+h);c.lineTo(cx,y+h);c.closePath();c.fill();
 /* 옷깃 V + 단추/브로치 */
 c.fillStyle=shade(ch.cloth,1.25);c.beginPath();
 c.moveTo(cx-w*.13,y+h*.705);c.lineTo(cx,y+h*.84);c.lineTo(cx+w*.13,y+h*.705);
 c.lineTo(cx+w*.07,y+h*.705);c.lineTo(cx,y+h*.78);c.lineTo(cx-w*.07,y+h*.705);c.closePath();c.fill();
 c.fillStyle=ch.trim;circ(c,cx,y+h*.87,4.5*u);c.fill();circ(c,cx,y+h*.94,4.5*u);c.fill();
 /* 목 */
 c.fillStyle=shade(ch.skin,.88);rr(c,cx-fr*.26,fy+fr*.62,fr*.52,fr*.55,fr*.2);c.fill();
 /* 귀 */
 c.fillStyle=ch.skin;ell(c,fx-fr*.98,fy+fr*.08,fr*.16,fr*.24);c.fill();
 ell(c,fx+fr*.98,fy+fr*.08,fr*.16,fr*.24);c.fill();
 /* 얼굴 */
 const fg=c.createRadialGradient(fx-fr*.35,fy-fr*.4,fr*.2,fx,fy,fr*1.25);
 fg.addColorStop(0,shade(ch.skin,1.14));fg.addColorStop(1,shade(ch.skin,.9));
 c.fillStyle=fg;ell(c,fx,fy,fr*.94,fr*1.04);c.fill();
 c.strokeStyle="rgba(40,20,10,.35)";c.lineWidth=1.6*u;ell(c,fx,fy,fr*.94,fr*1.04);c.stroke();
 /* 볼터치 */
 const blush=(emo==="smile"||emo==="surprised")?.5:.26;
 c.fillStyle="rgba(255,110,130,"+blush+")";
 ell(c,fx-fr*.58,fy+fr*.42,fr*.2,fr*.11);c.fill();
 ell(c,fx+fr*.58,fy+fr*.42,fr*.2,fr*.11);c.fill();
 drawHair(c,fx,fy,fr,ch,u);
 drawFace(c,fx,fy,fr,ch,emo,u);
 drawAccessory(c,fx,fy,fr,ch,u,emo);
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;c.fillRect(x,y,w,h);
  c.globalCompositeOperation="source-over";}
 /* 비네트 */
 const vg=c.createRadialGradient(cx,cy,R*.7,cx,cy,Math.max(w,h)*.75);
 vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.34)");
 c.fillStyle=vg;c.fillRect(x,y,w,h);
 c.restore();
 c.save();rr(c,x,y,w,h,Math.min(18,w*.08));
 c.strokeStyle=ch.trim;c.lineWidth=Math.max(2,w*.014);c.stroke();c.restore();
}
function drawHair(c,fx,fy,fr,ch,u){
 c.fillStyle=ch.hair;const st=ch.hairStyle;
 if(st==="long"){ /* 긴 머리: 얼굴 양옆으로 흘러내림 */
  c.beginPath();c.moveTo(fx-fr*1.06,fy+fr*1.5);
  c.quadraticCurveTo(fx-fr*1.22,fy-fr*.4,fx-fr*.7,fy-fr*1.02);
  c.quadraticCurveTo(fx,fy-fr*1.38,fx+fr*.7,fy-fr*1.02);
  c.quadraticCurveTo(fx+fr*1.22,fy-fr*.4,fx+fr*1.06,fy+fr*1.5);
  c.quadraticCurveTo(fx+fr*.72,fy+fr*1.28,fx+fr*.78,fy+fr*.2);
  c.quadraticCurveTo(fx+fr*.6,fy-fr*.62,fx,fy-fr*.66);
  c.quadraticCurveTo(fx-fr*.6,fy-fr*.62,fx-fr*.78,fy+fr*.2);
  c.quadraticCurveTo(fx-fr*.72,fy+fr*1.28,fx-fr*1.06,fy+fr*1.5);c.closePath();c.fill();
 }else if(st==="twin"){ /* 양갈래 */
  [-1,1].forEach(s=>{c.beginPath();
   c.moveTo(fx+s*fr*.72,fy-fr*.72);
   c.quadraticCurveTo(fx+s*fr*1.5,fy-fr*.2,fx+s*fr*1.34,fy+fr*1.15);
   c.quadraticCurveTo(fx+s*fr*1.02,fy+fr*.7,fx+s*fr*.86,fy+fr*.1);
   c.closePath();c.fill();
   c.fillStyle=ch.trim;circ(c,fx+s*fr*.8,fy-fr*.66,fr*.17);c.fill();c.fillStyle=ch.hair;});
  hairCap(c,fx,fy,fr,ch);
 }else if(st==="spiky"){ /* 삐죽머리 */
  c.beginPath();const pts=[[-.95,-.25],[-1.15,-.85],[-.62,-.72],[-.55,-1.3],[-.18,-.85],[.05,-1.42],[.34,-.88],[.72,-1.25],[.8,-.7],[1.18,-.8],[.95,-.2],[.6,-.55],[0,-.62],[-.6,-.55]];
  pts.forEach((p,i)=>{const px=fx+p[0]*fr,py=fy+p[1]*fr;i?c.lineTo(px,py):c.moveTo(px,py);});
  c.closePath();c.fill();
 }else if(st==="bun"){ /* 쪽머리 */
  circ(c,fx,fy-fr*1.22,fr*.42);c.fill();
  c.fillStyle=ch.trim;circ(c,fx+fr*.3,fy-fr*1.3,fr*.13);c.fill();c.fillStyle=ch.hair;
  hairCap(c,fx,fy,fr,ch);
 }else if(st==="slick"){ /* 올백 */
  c.beginPath();c.moveTo(fx-fr*.98,fy-fr*.1);
  c.quadraticCurveTo(fx-fr*1.0,fy-fr*1.15,fx,fy-fr*1.2);
  c.quadraticCurveTo(fx+fr*1.0,fy-fr*1.15,fx+fr*.98,fy-fr*.1);
  c.quadraticCurveTo(fx+fr*.55,fy-fr*.78,fx,fy-fr*.8);
  c.quadraticCurveTo(fx-fr*.55,fy-fr*.78,fx-fr*.98,fy-fr*.1);c.closePath();c.fill();
  c.strokeStyle=shade(ch.hair,1.5);c.lineWidth=2.4*u;c.globalAlpha=.7;
  for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(fx+i*fr*.3,fy-fr*.82);
   c.quadraticCurveTo(fx+i*fr*.36,fy-fr*1.12,fx+i*fr*.22,fy-fr*1.16);c.stroke();}
  c.globalAlpha=1;
 }else if(st==="cap"){ /* 모자형 짧은 머리 */
  hairCap(c,fx,fy,fr,ch);
  c.fillStyle=ch.trim;c.beginPath();
  c.moveTo(fx-fr*1.02,fy-fr*.42);c.quadraticCurveTo(fx,fy-fr*1.34,fx+fr*1.02,fy-fr*.42);
  c.quadraticCurveTo(fx,fy-fr*.66,fx-fr*1.02,fy-fr*.42);c.closePath();c.fill();
  ell(c,fx,fy-fr*.4,fr*1.14,fr*.17);c.fill();
 }else{hairCap(c,fx,fy,fr,ch);}
 /* 하이라이트 */
 c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=3*u;c.lineCap="round";
 c.beginPath();c.arc(fx,fy-fr*.12,fr*.8,Math.PI*1.18,Math.PI*1.52);c.stroke();
}
function hairCap(c,fx,fy,fr,ch){
 c.fillStyle=ch.hair;c.beginPath();
 c.moveTo(fx-fr*1.0,fy+fr*.12);
 c.quadraticCurveTo(fx-fr*1.08,fy-fr*1.05,fx,fy-fr*1.16);
 c.quadraticCurveTo(fx+fr*1.08,fy-fr*1.05,fx+fr*1.0,fy+fr*.12);
 c.quadraticCurveTo(fx+fr*.82,fy-fr*.34,fx+fr*.5,fy-fr*.3);
 c.quadraticCurveTo(fx+fr*.28,fy-fr*.62,fx,fy-fr*.6);
 c.quadraticCurveTo(fx-fr*.28,fy-fr*.62,fx-fr*.5,fy-fr*.3);
 c.quadraticCurveTo(fx-fr*.82,fy-fr*.34,fx-fr*1.0,fy+fr*.12);
 c.closePath();c.fill();
}
function drawFace(c,fx,fy,fr,ch,emo,u){
 const ex=fr*.37,ey=fy+fr*.02,er=fr*.115;
 c.lineCap="round";
 /* 눈썹 */
 c.strokeStyle=shade(ch.hair,.75);c.lineWidth=4.2*u;
 const brow={neutral:[-.02,0],smile:[-.1,-.06],angry:[.14,-.16],sad:[-.16,.1],
  surprised:[-.2,-.04],determined:[.1,-.1],hurt:[.06,-.12]}[emo];
 [-1,1].forEach(s=>{c.beginPath();
  c.moveTo(fx+s*(ex-fr*.17),ey-fr*.3+brow[0]*fr - (s>0?brow[1]*fr:0));
  c.quadraticCurveTo(fx+s*ex,ey-fr*.38+brow[0]*fr,fx+s*(ex+fr*.17),ey-fr*.3+brow[0]*fr+(s<0?brow[1]*fr:0));
  c.stroke();});
 /* 눈 */
 if(emo==="smile"){ /* 감은 웃는 눈 ^ ^ */
  c.strokeStyle="#2a1a12";c.lineWidth=4.6*u;
  [-1,1].forEach(s=>{c.beginPath();c.arc(fx+s*ex,ey+fr*.06,er*1.05,Math.PI*1.12,Math.PI*1.88);c.stroke();});
 }else if(emo==="hurt"){ /* > < */
  c.strokeStyle="#2a1a12";c.lineWidth=4.4*u;
  [-1,1].forEach(s=>{c.beginPath();
   c.moveTo(fx+s*(ex-er),ey-er*.8);c.lineTo(fx+s*(ex+er*.7),ey);
   c.lineTo(fx+s*(ex-er),ey+er*.8);c.stroke();});
 }else{
  const big=emo==="surprised"?1.35:emo==="angry"?.82:1;
  [-1,1].forEach(s=>{
   c.fillStyle="#fff";ell(c,fx+s*ex,ey,er*1.02,er*1.28*big);c.fill();
   const iris=c.createRadialGradient(fx+s*ex,ey-er*.3,1,fx+s*ex,ey,er);
   iris.addColorStop(0,shade(ch.eye,1.5));iris.addColorStop(1,ch.eye);
   c.fillStyle=iris;ell(c,fx+s*ex,ey+er*.08,er*.62,er*.86*big);c.fill();
   c.fillStyle="#160d08";ell(c,fx+s*ex,ey+er*.1,er*.3,er*.44*big);c.fill();
   c.fillStyle="#fff";circ(c,fx+s*ex-er*.22,ey-er*.34,er*.2);c.fill();
   circ(c,fx+s*ex+er*.26,ey+er*.4,er*.11);c.fill();
   c.strokeStyle="#2a1a12";c.lineWidth=3.4*u;
   c.beginPath();c.arc(fx+s*ex,ey,er*1.06,Math.PI*1.05,Math.PI*1.95);c.stroke();});
  if(emo==="sad"){c.fillStyle="rgba(120,190,255,.9)";
   ell(c,fx-ex-er*.7,ey+fr*.34,fr*.055,fr*.1);c.fill();}
 }
 /* 코 */
 c.strokeStyle="rgba(150,90,60,.65)";c.lineWidth=2.6*u;
 c.beginPath();c.moveTo(fx+fr*.03,fy+fr*.3);c.quadraticCurveTo(fx+fr*.09,fy+fr*.42,fx,fy+fr*.46);c.stroke();
 /* 입 */
 const my=fy+fr*.66;c.strokeStyle="#8a3b34";c.fillStyle="#8a3b34";c.lineWidth=4*u;
 if(emo==="smile"){c.beginPath();c.arc(fx,my-fr*.1,fr*.24,Math.PI*.12,Math.PI*.88);c.closePath();c.fill();
  c.fillStyle="#e2707a";ell(c,fx,my+fr*.06,fr*.13,fr*.06);c.fill();}
 else if(emo==="angry"){c.beginPath();c.moveTo(fx-fr*.18,my+fr*.08);
  c.quadraticCurveTo(fx,my-fr*.06,fx+fr*.18,my+fr*.08);c.stroke();
  c.strokeStyle="rgba(255,70,60,.85)";c.lineWidth=3*u; /* 분노 마크 */
  const ax=fx+fr*.78,ay=fy-fr*.62;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(d=>{c.beginPath();
   c.moveTo(ax+d[0]*fr*.05,ay+d[1]*fr*.05);c.lineTo(ax+d[0]*fr*.17,ay+d[1]*fr*.17);c.stroke();});}
 else if(emo==="sad"){c.beginPath();c.arc(fx,my+fr*.2,fr*.17,Math.PI*1.18,Math.PI*1.82);c.stroke();}
 else if(emo==="surprised"){ell(c,fx,my+fr*.02,fr*.11,fr*.15);c.fill();}
 else if(emo==="determined"){c.beginPath();c.moveTo(fx-fr*.17,my);
  c.lineTo(fx+fr*.17,my-fr*.03);c.stroke();
  c.strokeStyle="rgba(255,255,255,.9)";c.lineWidth=2.4*u;
  c.beginPath();c.moveTo(fx-fr*.1,my+fr*.045);c.lineTo(fx+fr*.1,my+fr*.02);c.stroke();}
 else if(emo==="hurt"){c.beginPath();
  for(let i=0;i<=4;i++){const px=fx-fr*.18+i*fr*.09,py=my+(i%2?-fr*.05:fr*.04);
   i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();}
 else{c.beginPath();c.arc(fx,my-fr*.16,fr*.15,Math.PI*.2,Math.PI*.8);c.stroke();}
}
function drawAccessory(c,fx,fy,fr,ch,u,emo){
 const a=ch.accessory;c.lineCap="round";
 if(a==="chefhat"){c.fillStyle="#fff8ee";
  ell(c,fx,fy-fr*1.02,fr*.86,fr*.5);c.fill();
  circ(c,fx-fr*.55,fy-fr*1.18,fr*.42);c.fill();circ(c,fx+fr*.55,fy-fr*1.18,fr*.42);c.fill();
  circ(c,fx,fy-fr*1.38,fr*.5);c.fill();
  rr(c,fx-fr*.8,fy-fr*.95,fr*1.6,fr*.42,fr*.12);c.fill();
  c.strokeStyle="rgba(120,90,60,.4)";c.lineWidth=2.4*u;
  rr(c,fx-fr*.8,fy-fr*.95,fr*1.6,fr*.42,fr*.12);c.stroke();
  c.fillStyle=ch.trim;circ(c,fx,fy-fr*.74,fr*.13);c.fill();}
 else if(a==="bandana"){c.fillStyle=ch.trim;
  c.beginPath();c.moveTo(fx-fr*1.02,fy-fr*.34);
  c.quadraticCurveTo(fx,fy-fr*1.3,fx+fr*1.02,fy-fr*.34);
  c.quadraticCurveTo(fx,fy-fr*.58,fx-fr*1.02,fy-fr*.34);c.closePath();c.fill();
  c.fillStyle="rgba(255,255,255,.85)";
  for(let i=0;i<7;i++){circ(c,fx-fr*.75+i*fr*.25,fy-fr*.72-((i%2)*fr*.16),fr*.055);c.fill();}
  c.fillStyle=ch.trim;c.beginPath(); /* 매듭 꼬리 */
  c.moveTo(fx+fr*.92,fy-fr*.4);c.quadraticCurveTo(fx+fr*1.35,fy-fr*.1,fx+fr*1.2,fy+fr*.42);
  c.quadraticCurveTo(fx+fr*1.0,fy+fr*.1,fx+fr*.86,fy-fr*.12);c.closePath();c.fill();}
 else if(a==="cowboy"){c.fillStyle=shade(ch.trim,.85);
  ell(c,fx,fy-fr*.62,fr*1.34,fr*.3);c.fill();
  c.beginPath();c.moveTo(fx-fr*.78,fy-fr*.62);
  c.quadraticCurveTo(fx-fr*.72,fy-fr*1.42,fx,fy-fr*1.36);
  c.quadraticCurveTo(fx+fr*.72,fy-fr*1.42,fx+fr*.78,fy-fr*.62);
  c.quadraticCurveTo(fx,fy-fr*.86,fx-fr*.78,fy-fr*.62);c.closePath();c.fill();
  c.fillStyle=ch.trim;rr(c,fx-fr*.78,fy-fr*.86,fr*1.56,fr*.2,fr*.08);c.fill();
  c.fillStyle="#ffe9a8";circ(c,fx,fy-fr*.76,fr*.11);c.fill();}
 else if(a==="eyepatch"){c.strokeStyle="#1c1410";c.lineWidth=fr*.09;
  c.beginPath();c.moveTo(fx-fr*1.0,fy-fr*.72);c.lineTo(fx+fr*1.0,fy+fr*.3);c.stroke();
  c.fillStyle="#1c1410";ell(c,fx+fr*.37,fy+fr*.02,fr*.24,fr*.27);c.fill();
  c.fillStyle=ch.trim;circ(c,fx+fr*.37,fy+fr*.02,fr*.08);c.fill();}
 else if(a==="goggles"){c.strokeStyle="#3a2a18";c.lineWidth=fr*.1;
  c.beginPath();c.moveTo(fx-fr*1.02,fy-fr*.78);c.lineTo(fx+fr*1.02,fy-fr*.78);c.stroke();
  [-1,1].forEach(s=>{c.fillStyle="rgba(140,220,255,.75)";
   circ(c,fx+s*fr*.4,fy-fr*.78,fr*.27);c.fill();
   c.strokeStyle="#8a6a2a";c.lineWidth=fr*.07;circ(c,fx+s*fr*.4,fy-fr*.78,fr*.27);c.stroke();
   c.fillStyle="rgba(255,255,255,.85)";circ(c,fx+s*fr*.4-fr*.09,fy-fr*.87,fr*.06);c.fill();});}
 else if(a==="mask"){c.fillStyle=ch.trim;
  c.beginPath();c.moveTo(fx-fr*.85,fy+fr*.34);
  c.quadraticCurveTo(fx,fy+fr*.14,fx+fr*.85,fy+fr*.34);
  c.quadraticCurveTo(fx+fr*.7,fy+fr*1.06,fx,fy+fr*1.1);
  c.quadraticCurveTo(fx-fr*.7,fy+fr*1.06,fx-fr*.85,fy+fr*.34);c.closePath();c.fill();
  c.strokeStyle="rgba(0,0,0,.25)";c.lineWidth=2.2*u;
  for(let i=0;i<3;i++){c.beginPath();c.moveTo(fx-fr*.55,fy+fr*(.52+i*.18));
   c.quadraticCurveTo(fx,fy+fr*(.64+i*.18),fx+fr*.55,fy+fr*(.52+i*.18));c.stroke();}}
 else if(a==="crown"){c.fillStyle="#ffd23f";c.beginPath();
  const bx=fx,by=fy-fr*1.02;
  c.moveTo(bx-fr*.62,by);c.lineTo(bx-fr*.62,by-fr*.42);c.lineTo(bx-fr*.3,by-fr*.14);
  c.lineTo(bx,by-fr*.58);c.lineTo(bx+fr*.3,by-fr*.14);c.lineTo(bx+fr*.62,by-fr*.42);
  c.lineTo(bx+fr*.62,by);c.closePath();c.fill();
  c.fillStyle="#e63946";circ(c,bx,by-fr*.16,fr*.1);c.fill();
  c.fillStyle="#4cc9f0";circ(c,bx-fr*.4,by-fr*.16,fr*.07);c.fill();circ(c,bx+fr*.4,by-fr*.16,fr*.07);c.fill();}
 else if(a==="earring"){[-1,1].forEach(s=>{c.fillStyle=ch.trim;
   circ(c,fx+s*fr*.98,fy+fr*.34,fr*.09);c.fill();
   c.strokeStyle=ch.trim;c.lineWidth=2.6*u;
   c.beginPath();c.moveTo(fx+s*fr*.98,fy+fr*.4);c.lineTo(fx+s*fr*.98,fy+fr*.62);c.stroke();
   circ(c,fx+s*fr*.98,fy+fr*.68,fr*.07);c.fill();});}
 else if(a==="scarf"){c.fillStyle=ch.trim;
  ell(c,fx,fy+fr*1.06,fr*.78,fr*.3);c.fill();
  c.beginPath();c.moveTo(fx+fr*.4,fy+fr*1.2);
  c.quadraticCurveTo(fx+fr*.95,fy+fr*1.5,fx+fr*.8,fy+fr*1.95);
  c.lineTo(fx+fr*.42,fy+fr*1.9);c.quadraticCurveTo(fx+fr*.3,fy+fr*1.45,fx+fr*.18,fy+fr*1.24);
  c.closePath();c.fill();
  c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=3*u;
  c.beginPath();c.moveTo(fx-fr*.6,fy+fr*1.0);c.quadraticCurveTo(fx,fy+fr*1.22,fx+fr*.6,fy+fr*1.0);c.stroke();}
 else if(a==="chain"){c.strokeStyle="#ffd23f";c.lineWidth=fr*.07;
  c.beginPath();c.arc(fx,fy+fr*.72,fr*.52,Math.PI*.15,Math.PI*.85);c.stroke();
  c.fillStyle="#ffd23f";circ(c,fx,fy+fr*1.26,fr*.14);c.fill();
  c.fillStyle=ch.trim;circ(c,fx,fy+fr*1.26,fr*.07);c.fill();}
 else if(a==="glasses"){c.strokeStyle="#2a2018";c.lineWidth=3.4*u;
  [-1,1].forEach(s=>{rr(c,fx+s*fr*.37-fr*.24,fy-fr*.2,fr*.48,fr*.42,fr*.1);c.stroke();});
  c.beginPath();c.moveTo(fx-fr*.13,fy-fr*.02);c.lineTo(fx+fr*.13,fy-fr*.02);c.stroke();}
 else if(a==="feather"){c.fillStyle=ch.trim;c.beginPath();
  c.moveTo(fx+fr*.55,fy-fr*.95);
  c.quadraticCurveTo(fx+fr*1.35,fy-fr*1.7,fx+fr*1.15,fy-fr*2.0);
  c.quadraticCurveTo(fx+fr*.72,fy-fr*1.55,fx+fr*.4,fy-fr*1.05);c.closePath();c.fill();
  c.strokeStyle="rgba(255,255,255,.6)";c.lineWidth=2.4*u;
  c.beginPath();c.moveTo(fx+fr*.5,fy-fr*1.0);c.quadraticCurveTo(fx+fr*.95,fy-fr*1.5,fx+fr*1.12,fy-fr*1.92);c.stroke();}
}
/* ===== 배경: 구역별 패럴랙스 3층 (scroll 오프셋) ===== */
function drawBackground(c,w,h,zone,scroll,opts){
 opts=opts||{};const z=T.zones[((zone%T.zones.length)+T.zones.length)%T.zones.length];
 c.save();if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const sky=c.createLinearGradient(0,0,0,h);
 sky.addColorStop(0,z.sky[0]);sky.addColorStop(.55,z.sky[1]);sky.addColorStop(1,z.sky[2]);
 c.fillStyle=sky;c.fillRect(0,0,w,h);
 const sc=scroll||0;
 /* 천체 글로우 */
 drawGlow(c,w*z.sunX,h*z.sunY,h*.34,z.glow,.85);
 c.fillStyle=z.sun;circ(c,w*z.sunX,h*z.sunY,h*.055);c.fill();
 /* 원경 실루엣 층 */
 layer(c,w,h,sc*.14,z.far,h*z.farY,z.seed,1);
 layer(c,w,h,sc*.34,z.mid,h*z.midY,z.seed+7,1.5);
 /* 지면/바다 */
 const gr=c.createLinearGradient(0,h*z.groundY,0,h);
 gr.addColorStop(0,z.ground[0]);gr.addColorStop(1,z.ground[1]);
 c.fillStyle=gr;c.fillRect(0,h*z.groundY,w,h*(1-z.groundY));
 /* 지면 질감 줄무늬 (스크롤) */
 c.globalAlpha=.16;c.fillStyle="#ffffff";
 const gap=h*.045,off=(sc*.6)%gap;
 for(let yy=h*z.groundY+off;yy<h;yy+=gap)c.fillRect(0,yy,w,2);
 c.globalAlpha=1;
 /* 근경 장식 소품 */
 props(c,w,h,sc,z);
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;c.fillRect(0,0,w,h);
  c.globalCompositeOperation="source-over";}
 const vg=c.createRadialGradient(w/2,h/2,h*.42,w/2,h/2,h*.95);
 vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.38)");
 c.fillStyle=vg;c.fillRect(0,0,w,h);
 c.restore();
}
function layer(c,w,h,off,color,baseY,seed,amp){
 c.fillStyle=color;c.beginPath();c.moveTo(0,h);
 const step=w/7;
 for(let i=-1;i<=8;i++){
  const x=i*step-(off%step);
  const peak=baseY-((Math.sin((i+Math.floor(off/step))*2.39+seed)*.5+.5)*h*.16*amp);
  c.lineTo(x,baseY);c.lineTo(x+step*.5,peak);c.lineTo(x+step,baseY);}
 c.lineTo(w,h);c.closePath();c.fill();
}
function props(c,w,h,sc,z){
 const n=6,span=w*1.3;
 for(let i=0;i<n;i++){
  const px=((i*span/n - sc*.85)%span+span)%span - w*.15;
  const py=h*z.groundY+h*.02+((i*37)%10)/10*h*.16;
  const s=h*(.05+((i*53)%10)/10*.05);
  c.save();c.translate(px,py);
  if(T.kind==="chef"){ /* 식재료·냄비 소품 */
   if(i%3===0){c.fillStyle="#ff5a3c";circ(c,0,-s*.5,s*.5);c.fill();
    c.fillStyle="#2fae5f";ell(c,0,-s*1.02,s*.34,s*.16);c.fill();}
   else if(i%3===1){c.fillStyle="#cfd6dd";rr(c,-s*.7,-s*.8,s*1.4,s*.85,s*.16);c.fill();
    c.fillStyle="#8a939c";rr(c,-s*.78,-s*.92,s*1.56,s*.2,s*.08);c.fill();
    c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=3;c.lineCap="round";
    c.beginPath();c.moveTo(-s*.3,-s*1.1);c.quadraticCurveTo(-s*.5,-s*1.45,-s*.25,-s*1.7);c.stroke();
    c.beginPath();c.moveTo(s*.25,-s*1.1);c.quadraticCurveTo(s*.05,-s*1.45,s*.3,-s*1.7);c.stroke();}
   else{c.fillStyle="#ffb703";circ(c,0,-s*.55,s*.55);c.fill();
    c.fillStyle="#fb8500";circ(c,0,-s*.55,s*.34);c.fill();
    c.fillStyle="#fff3d6";circ(c,0,-s*.55,s*.15);c.fill();}
  }else if(T.kind==="sniper"){ /* 선인장·바위·뼈 */
   if(i%3===0){c.fillStyle="#3d7a44";rr(c,-s*.16,-s*1.7,s*.32,s*1.7,s*.16);c.fill();
    rr(c,-s*.62,-s*1.25,s*.26,s*.75,s*.13);c.fill();rr(c,s*.36,-s*1.45,s*.26,s*.9,s*.13);c.fill();
    c.fillStyle="#ff8fab";circ(c,0,-s*1.78,s*.14);c.fill();}
   else if(i%3===1){c.fillStyle="#9a6a48";c.beginPath();
    c.moveTo(-s*.8,0);c.lineTo(-s*.4,-s*.75);c.lineTo(s*.3,-s*.9);c.lineTo(s*.85,-s*.2);c.lineTo(s*.7,0);
    c.closePath();c.fill();c.fillStyle="rgba(255,255,255,.25)";
    c.beginPath();c.moveTo(-s*.4,-s*.75);c.lineTo(s*.3,-s*.9);c.lineTo(s*.45,-s*.45);c.lineTo(-s*.1,-s*.4);c.closePath();c.fill();}
   else{c.strokeStyle="#efe3c8";c.lineWidth=s*.13;c.lineCap="round";
    c.beginPath();c.moveTo(-s*.7,0);c.quadraticCurveTo(0,-s*.85,s*.7,0);c.stroke();
    for(let k=-2;k<=2;k++){c.beginPath();c.moveTo(k*s*.26,-s*.55+Math.abs(k)*s*.1);
     c.lineTo(k*s*.26,-s*.1);c.stroke();}}
  }else{ /* pirate: 파도·섬·보물 */
   if(i%3===0){c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=3.4;c.lineCap="round";
    c.beginPath();for(let px2=-s;px2<=s;px2+=6){
     const yy=Math.sin(px2/s*3.4+i)*s*.14-s*.1;px2===-s?c.moveTo(px2,yy):c.lineTo(px2,yy);}c.stroke();}
   else if(i%3===1){c.fillStyle="#e8d29a";ell(c,0,0,s*1.05,s*.3);c.fill();
    c.strokeStyle="#7a4a21";c.lineWidth=s*.14;c.beginPath();
    c.moveTo(0,-s*.1);c.quadraticCurveTo(s*.18,-s*.8,s*.5,-s*1.15);c.stroke();
    c.strokeStyle="#2fae5f";c.lineWidth=s*.11;
    for(let k=0;k<5;k++){const a=-.4-k*.5;c.beginPath();c.moveTo(s*.5,-s*1.15);
     c.quadraticCurveTo(s*.5+Math.cos(a)*s*.6,-s*1.15+Math.sin(a)*s*.45-s*.22,
      s*.5+Math.cos(a)*s*.95,-s*1.15+Math.sin(a)*s*.6);c.stroke();}}
   else{c.fillStyle="#7a4a21";rr(c,-s*.62,-s*.62,s*1.24,s*.62,s*.1);c.fill();
    c.fillStyle="#5d3715";rr(c,-s*.62,-s*.85,s*1.24,s*.3,s*.12);c.fill();
    c.fillStyle="#ffd23f";rr(c,-s*.13,-s*.72,s*.26,s*.4,s*.05);c.fill();
    circ(c,-s*.4,-s*.95,s*.13);c.fill();circ(c,s*.05,-s*1.02,s*.15);c.fill();circ(c,s*.45,-s*.95,s*.12);c.fill();}
  }
  c.restore();}
}
/* ===== 유닛: 주인공/몬스터/보스 (게임 내 + 데모 공용) ===== */
function drawHero(c,x,y,s,t,opts){
 opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const bob=Math.sin((t||0)*6)*s*.05;c.translate(0,bob);
 drawGlow(c,0,0,s*1.5,T.accent,.5);
 if(T.kind==="chef"){ /* 셰프 기체: 프라이팬 + 셰프모 */
  c.fillStyle="#2b2b33";circ(c,0,s*.18,s*.78);c.fill();
  c.fillStyle="#454552";circ(c,0,s*.18,s*.6);c.fill();
  c.fillStyle="#ffb703";circ(c,-s*.18,s*.05,s*.3);c.fill();
  c.fillStyle="#fff6e0";circ(c,-s*.18,s*.05,s*.17);c.fill();
  c.fillStyle="#ff5a3c";circ(c,s*.3,s*.38,s*.2);c.fill();
  c.fillStyle="#2fae5f";ell(c,s*.3,s*.16,s*.16,s*.08);c.fill();
  c.strokeStyle="#17171d";c.lineWidth=s*.2;c.lineCap="round";
  c.beginPath();c.moveTo(s*.62,s*.55);c.lineTo(s*1.25,s*1.05);c.stroke();
  c.fillStyle="#fff8ee";ell(c,0,-s*.62,s*.62,s*.42);c.fill();
  circ(c,-s*.42,-s*.8,s*.34);c.fill();circ(c,s*.42,-s*.8,s*.34);c.fill();circ(c,0,-s*.98,s*.42);c.fill();
  rr(c,-s*.58,-s*.62,s*1.16,s*.34,s*.1);c.fill();
  c.fillStyle=T.accent;circ(c,0,-s*.45,s*.11);c.fill();
  /* 화염 추진 */
  const fl=s*(.5+Math.sin((t||0)*26)*.14);
  const fg=c.createLinearGradient(0,s*.8,0,s*.8+fl);
  fg.addColorStop(0,"#fff3b0");fg.addColorStop(.5,"#ff9e2c");fg.addColorStop(1,"rgba(255,80,40,0)");
  c.fillStyle=fg;c.beginPath();c.moveTo(-s*.3,s*.78);c.lineTo(0,s*.78+fl);c.lineTo(s*.3,s*.78);c.closePath();c.fill();
 }else if(T.kind==="sniper"){ /* 저격수 실루엣 + 라이플 */
  c.fillStyle="#3a2412";ell(c,0,s*.95,s*.85,s*.22);c.fill();
  c.fillStyle="#5d3a1a";rr(c,-s*.34,-s*.1,s*.68,s*1.05,s*.24);c.fill();
  c.fillStyle="#f0c297";circ(c,0,-s*.42,s*.36);c.fill();
  c.fillStyle="#4a2c12";ell(c,0,-s*.62,s*.72,s*.17);c.fill();
  rr(c,-s*.4,-s*1.02,s*.8,s*.46,s*.14);c.fill();
  c.fillStyle=T.accent;rr(c,-s*.4,-s*.72,s*.8,s*.13,s*.05);c.fill();
  c.strokeStyle="#2a1a0c";c.lineWidth=s*.17;c.lineCap="round";
  c.beginPath();c.moveTo(s*.2,s*.28);c.lineTo(s*1.25,s*.02);c.stroke();
  c.strokeStyle="#6b4423";c.lineWidth=s*.24;
  c.beginPath();c.moveTo(-s*.15,s*.42);c.lineTo(s*.35,s*.3);c.stroke();
  c.fillStyle="#cfe8ff";circ(c,s*.62,s*.12,s*.13);c.fill();
  c.strokeStyle="#2a1a0c";c.lineWidth=s*.06;circ(c,s*.62,s*.12,s*.13);c.stroke();
  c.fillStyle=T.accent2;circ(c,-s*.18,s*.16,s*.1);c.fill();
 }else{ /* 해적선 */
  const sway=Math.sin((t||0)*2.2)*.045;c.rotate(sway);
  c.fillStyle="#6b3f1c";c.beginPath();
  c.moveTo(-s*1.25,-s*.1);c.lineTo(s*1.25,-s*.1);c.lineTo(s*.88,s*.62);
  c.quadraticCurveTo(0,s*.92,-s*.88,s*.62);c.closePath();c.fill();
  c.fillStyle="#8a5527";rr(c,-s*1.25,-s*.3,s*2.5,s*.26,s*.08);c.fill();
  c.fillStyle="#3a2412";[-0.72,-0.24,0.24,0.72].forEach(px=>{circ(c,px*s,s*.28,s*.15);c.fill();});
  c.fillStyle="#ffd23f";[-0.72,-0.24,0.24,0.72].forEach(px=>{circ(c,px*s,s*.28,s*.07);c.fill();});
  c.strokeStyle="#4a2c12";c.lineWidth=s*.13;c.lineCap="round";
  c.beginPath();c.moveTo(0,-s*.25);c.lineTo(0,-s*1.85);c.stroke();
  c.fillStyle="#fff6e0";c.beginPath();
  c.moveTo(s*.07,-s*1.78);c.quadraticCurveTo(s*1.0,-s*1.35,s*.82,-s*.62);
  c.quadraticCurveTo(s*.4,-s*.86,s*.07,-s*.7);c.closePath();c.fill();
  c.fillStyle=T.accent;c.beginPath();
  c.moveTo(-s*.07,-s*1.6);c.quadraticCurveTo(-s*.78,-s*1.28,-s*.64,-s*.78);
  c.quadraticCurveTo(-s*.34,-s*.95,-s*.07,-s*.88);c.closePath();c.fill();
  c.fillStyle="#1c1410";c.beginPath(); /* 해적기 */
  c.moveTo(0,-s*1.85);c.quadraticCurveTo(s*.55,-s*2.02,s*.78,-s*1.8);
  c.quadraticCurveTo(s*.4,-s*1.66,0,-s*1.62);c.closePath();c.fill();
  c.fillStyle="#fff";circ(c,s*.36,-s*1.82,s*.09);c.fill();
  c.fillStyle="#1c1410";circ(c,s*.33,-s*1.84,s*.028);c.fill();circ(c,s*.4,-s*1.84,s*.028);c.fill();
  /* 포신 */
  c.strokeStyle="#22222a";c.lineWidth=s*.24;
  c.beginPath();c.moveTo(s*.55,-s*.28);c.lineTo(s*1.2,-s*.62);c.stroke();
  c.fillStyle="#3c3c48";circ(c,s*1.2,-s*.62,s*.15);c.fill();
 }
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;
  circ(c,0,0,s*1.7);c.fill();c.globalCompositeOperation="source-over";}
 c.restore();
}
function drawMonster(c,x,y,s,t,variant,opts){
 opts=opts||{};const v=((variant||0)%4+4)%4;
 c.save();c.translate(x,y);if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const wob=Math.sin((t||0)*5+v*1.7)*.06;c.rotate(wob);
 const cols=[T.accent,T.accent2,"#7b5ea7","#2fae8f"];
 const col=cols[v];
 if(T.kind==="chef"){ /* 식재료 몬스터 */
  drawGlow(c,0,0,s*1.35,col,.4);
  c.fillStyle=col;
  if(v===0){circ(c,0,0,s*.72);c.fill();c.fillStyle="#2fae5f";ell(c,0,-s*.78,s*.4,s*.18);c.fill();}
  else if(v===1){ell(c,0,0,s*.55,s*.85);c.fill();c.fillStyle="#2fae5f";
   for(let k=-1;k<=1;k++){ell(c,k*s*.24,-s*.92,s*.13,s*.3,k*.4);c.fill();}}
  else if(v===2){c.beginPath();for(let k=0;k<10;k++){const a=k/10*6.283,r=k%2?s*.5:s*.85;
   const px=Math.cos(a)*r,py=Math.sin(a)*r;k?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();c.fill();}
  else{rr(c,-s*.62,-s*.62,s*1.24,s*1.24,s*.3);c.fill();
   c.fillStyle="rgba(255,255,255,.5)";circ(c,-s*.3,-s*.25,s*.14);c.fill();circ(c,s*.32,s*.3,s*.11);c.fill();}
  face(c,s,1);
 }else if(T.kind==="sniper"){ /* 무법자 */
  c.fillStyle="rgba(0,0,0,.3)";ell(c,0,s*1.02,s*.8,s*.2);c.fill();
  c.fillStyle=shade(col.startsWith("#")?col:"#888",.8);rr(c,-s*.36,-s*.05,s*.72,s*1.05,s*.22);c.fill();
  c.fillStyle="#e8b98a";circ(c,0,-s*.4,s*.35);c.fill();
  c.fillStyle="#2e1c0e";ell(c,0,-s*.6,s*.68,s*.16);c.fill();rr(c,-s*.38,-s*.98,s*.76,s*.44,s*.13);c.fill();
  c.fillStyle=col;rr(c,-s*.38,-s*.7,s*.76,s*.12,s*.05);c.fill();
  c.fillStyle="#1c1410";rr(c,-s*.35,-s*.48,s*.7,s*.2,s*.08);c.fill(); /* 복면 */
  c.fillStyle="#fff";circ(c,-s*.15,-s*.38,s*.055);c.fill();circ(c,s*.15,-s*.38,s*.055);c.fill();
  c.strokeStyle="#2a1a0c";c.lineWidth=s*.15;c.lineCap="round";
  c.beginPath();c.moveTo(s*.3,s*.35);c.lineTo(s*.85,s*.15);c.stroke();
  c.fillStyle="#ffd23f";circ(c,0,s*.62,s*.11);c.fill();
 }else{ /* 적선 */
  const sway=Math.sin((t||0)*2.6+v)*.05;c.rotate(sway);
  c.fillStyle=shade(col.startsWith("#")?col:"#888",.62);c.beginPath();
  c.moveTo(-s*1.15,-s*.05);c.lineTo(s*1.15,-s*.05);c.lineTo(s*.8,s*.58);
  c.quadraticCurveTo(0,s*.85,-s*.8,s*.58);c.closePath();c.fill();
  c.fillStyle=shade(col.startsWith("#")?col:"#888",.85);rr(c,-s*1.15,-s*.26,s*2.3,s*.24,s*.07);c.fill();
  c.strokeStyle="#3a2412";c.lineWidth=s*.12;c.lineCap="round";
  c.beginPath();c.moveTo(0,-s*.2);c.lineTo(0,-s*1.65);c.stroke();
  c.fillStyle="#e9dcc0";c.beginPath();
  c.moveTo(s*.06,-s*1.58);c.quadraticCurveTo(s*.9,-s*1.2,s*.74,-s*.55);
  c.quadraticCurveTo(s*.36,-s*.78,s*.06,-s*.62);c.closePath();c.fill();
  c.fillStyle=col;circ(c,s*.38,-s*1.05,s*.17);c.fill();
  c.fillStyle="#1c1410";[-0.6,0,0.6].forEach(px=>{circ(c,px*s,s*.26,s*.14);c.fill();});
 }
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;
  circ(c,0,0,s*1.6);c.fill();c.globalCompositeOperation="source-over";}
 c.restore();
}
function face(c,s,angry){
 c.fillStyle="#fff";circ(c,-s*.26,-s*.08,s*.17);c.fill();circ(c,s*.26,-s*.08,s*.17);c.fill();
 c.fillStyle="#1c1410";circ(c,-s*.26,-s*.05,s*.085);c.fill();circ(c,s*.26,-s*.05,s*.085);c.fill();
 c.strokeStyle="#1c1410";c.lineWidth=s*.09;c.lineCap="round";
 c.beginPath();c.moveTo(-s*.44,-s*.36);c.lineTo(-s*.1,-s*.2);c.stroke();
 c.beginPath();c.moveTo(s*.44,-s*.36);c.lineTo(s*.1,-s*.2);c.stroke();
 c.beginPath();c.arc(0,s*.48,s*.26,Math.PI*1.15,Math.PI*1.85);c.stroke();
 c.fillStyle="#fff";[-.14,0,.14].forEach(px=>{c.beginPath();
  c.moveTo(px*s-s*.06,s*.3);c.lineTo(px*s+s*.06,s*.3);c.lineTo(px*s,s*.46);c.closePath();c.fill();});
}
function drawBoss(c,x,y,s,t,zone,opts){
 opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const pulse=1+Math.sin((t||0)*3.2)*.03;c.scale(pulse,pulse);
 drawGlow(c,0,0,s*2.1,T.accent,.55);
 drawMonster(c,0,0,s,t,zone||0,{});
 /* 왕관 + 후광 링 */
 c.strokeStyle=T.accent2;c.globalAlpha=.65;c.lineWidth=s*.07;
 circ(c,0,0,s*1.42);c.stroke();c.globalAlpha=.3;circ(c,0,0,s*1.62);c.stroke();c.globalAlpha=1;
 c.fillStyle="#ffd23f";c.beginPath();
 const by=-s*1.28;
 c.moveTo(-s*.55,by);c.lineTo(-s*.55,by-s*.4);c.lineTo(-s*.26,by-s*.12);
 c.lineTo(0,by-s*.56);c.lineTo(s*.26,by-s*.12);c.lineTo(s*.55,by-s*.4);c.lineTo(s*.55,by);
 c.closePath();c.fill();
 c.fillStyle="#e63946";circ(c,0,by-s*.15,s*.1);c.fill();
 if(opts.tint){c.globalCompositeOperation="overlay";c.fillStyle=opts.tint;
  circ(c,0,0,s*1.9);c.fill();c.globalCompositeOperation="source-over";}
 c.restore();
}
function drawFX(c,kind,x,y,s,t,opts){
 opts=opts||{};c.save();c.translate(x,y);
 if(kind==="ring"){c.strokeStyle=opts.color||T.accent2;c.globalAlpha=Math.max(0,1-(t||0));
  c.lineWidth=4;c.beginPath();c.arc(0,0,s*(.3+(t||0)*1.4),0,6.2832);c.stroke();}
 else if(kind==="spark"){c.strokeStyle=opts.color||"#ffe14f";c.lineCap="round";c.lineWidth=3.4;
  for(let k=0;k<8;k++){const a=k/8*6.283+(t||0)*2;
   c.beginPath();c.moveTo(Math.cos(a)*s*.3,Math.sin(a)*s*.3);
   c.lineTo(Math.cos(a)*s*.95,Math.sin(a)*s*.95);c.stroke();}}
 else if(kind==="heart"){c.fillStyle=opts.color||"#ff5a7a";c.beginPath();
  c.moveTo(0,s*.55);c.bezierCurveTo(-s*1.1,-s*.25,-s*.45,-s*.95,0,-s*.35);
  c.bezierCurveTo(s*.45,-s*.95,s*1.1,-s*.25,0,s*.55);c.fill();}
 else if(kind==="star"){c.fillStyle=opts.color||"#ffd23f";c.beginPath();
  for(let k=0;k<10;k++){const a=-Math.PI/2+k/10*6.283,r=k%2?s*.45:s;
   const px=Math.cos(a)*r,py=Math.sin(a)*r;k?c.lineTo(px,py):c.moveTo(px,py);}
  c.closePath();c.fill();}
 else{drawGlow(c,0,0,s,opts.color||T.accent,.85);}
 c.restore();
}
window.GameSpritesV2={
 theme:T,emotions:EMOTIONS,emotionKo:EMOTION_KO,
 characters:T.characters,zones:T.zones,
 drawPortrait:function(c,x,y,w,h,charId,emotion,opts){
  const ch=T.characters.find(k=>k.id===charId)||T.characters[0];
  drawPortrait(c,x,y,w,h,ch,emotion,opts);},
 drawHero:drawHero,drawMonster:drawMonster,drawBoss:drawBoss,
 drawBackground:drawBackground,drawFX:drawFX,drawGlow:drawGlow,shade:shade
};
})();
