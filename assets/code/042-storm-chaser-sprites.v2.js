/* 042-storm-chaser V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종, tint/filter 옵션, 글로우 캐시(그림자 블러 미사용) */
"use strict";
const V2DATA={"id": "042-storm-chaser", "kind": "storm", "accent": "#ffd23f", "accent2": "#38b6ff", "theme": {"kind": "storm", "accent": "#ffd23f", "accent2": "#38b6ff", "seal": "嵐"}, "chars": [{"id": "yunha", "name": "서윤하", "role": "스톰 체이서 · 주인공", "skin": "#f2c79b", "hair": "#2b1c14", "hairStyle": "spiky", "acc": "goggles", "cloth": "#d8402a", "trim": "#ffd23f", "bg1": "#1c2b3f", "bg2": "#4a6b8a", "eye": "#5a3317"}, {"id": "hangyeol", "name": "한결", "role": "기상학자 · 항법사", "skin": "#e8b98d", "hair": "#1a2433", "hairStyle": "slick", "acc": "glasses", "cloth": "#24506e", "trim": "#9fd8ff", "bg1": "#14222f", "bg2": "#33566e", "eye": "#24344a"}, {"id": "maru", "name": "마루", "role": "정비사 · 동료", "skin": "#c98d5f", "hair": "#e86a2a", "hairStyle": "cap", "acc": "scarf", "cloth": "#3e6e46", "trim": "#ffe9a8", "bg1": "#1e2e22", "bg2": "#476b4a", "eye": "#3a2410"}, {"id": "kai", "name": "카이", "role": "라이벌 레이서", "skin": "#f0c8a8", "hair": "#d8dde8", "hairStyle": "mohawk", "acc": "earring", "cloth": "#3a2a5e", "trim": "#c792ff", "bg1": "#221736", "bg2": "#4a3570", "eye": "#4a2a6e"}, {"id": "noeul", "name": "백노을", "role": "해안 등대지기", "skin": "#e5b48f", "hair": "#e8e2d4", "hairStyle": "bun", "acc": "chain", "cloth": "#7a4a2e", "trim": "#ffb35e", "bg1": "#2e2018", "bg2": "#6e4a30", "eye": "#4a2e18"}, {"id": "min", "name": "차민규", "role": "웨더코 대표 · 폭풍을 파는 자", "skin": "#eec39e", "hair": "#101418", "hairStyle": "slick", "acc": "glasses", "cloth": "#1c222c", "trim": "#38b6ff", "bg1": "#0c1218", "bg2": "#24344a", "eye": "#101820"}, {"id": "vortex", "name": "보르텍스", "role": "폭풍의 눈 · 기억을 먹는 자", "skin": "#cfe0ee", "hair": "#5e7a96", "hairStyle": "long", "acc": "crown", "cloth": "#24344a", "trim": "#ffe95e", "bg1": "#0e1622", "bg2": "#3a5470", "eye": "#ffe95e"}], "chapters": [{"name": "끝없는 평원", "sky": ["#243a52", "#6e8aa0"], "ground": "#3c3a35", "accent": "#ffd23f"}, {"name": "폭풍 해안", "sky": ["#15243a", "#3f5f7a"], "ground": "#33383a", "accent": "#38b6ff"}, {"name": "번개 산맥", "sky": ["#1a1426", "#4a3a58"], "ground": "#2e2a2a", "accent": "#c792ff"}]};
const V2_EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const V2_EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
function v2Shade(hex,f){if(!hex||hex[0]!=="#")return hex||"#888";const n=parseInt(hex.slice(1),16);
 let r=Math.max(0,Math.min(255,Math.round(((n>>16)&255)*f))),g=Math.max(0,Math.min(255,Math.round(((n>>8)&255)*f))),b=Math.max(0,Math.min(255,Math.round((n&255)*f)));
 return "rgb("+r+","+g+","+b+")";}
function v2RR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function v2Rand(seed){let s=seed*2654435761>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const v2GlowCache={};
function v2GlowSprite(col){if(v2GlowCache[col])return v2GlowCache[col];
 const cv=document.createElement("canvas");cv.width=cv.height=128;const g=cv.getContext("2d");
 const gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,col);gr.addColorStop(.35,col+"aa");gr.addColorStop(1,col+"00");
 g.fillStyle=gr;g.fillRect(0,0,128,128);v2GlowCache[col]=cv;return cv;}
function v2DrawGlow(c,x,y,r,col,a){c.save();c.globalAlpha=a==null?.7:a;c.globalCompositeOperation="lighter";
 c.drawImage(v2GlowSprite(col),x-r,y-r,r*2,r*2);c.restore();}
function v2Tint(c,x,y,w,h,tint){if(!tint)return;c.save();c.globalAlpha=.28;c.globalCompositeOperation="overlay";
 c.fillStyle=tint;c.fillRect(x,y,w,h);c.restore();}
function v2ApplyFilter(c,opts){if(opts&&opts.filter){try{c.filter=opts.filter;}catch(e){}}}

function drawPortraitV2(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};emo=V2_EMOTIONS.indexOf(emo)>=0?emo:"neutral";
 c.save();v2RR(c,x,y,w,h,Math.min(20,w*.09));c.clip();v2ApplyFilter(c,opts);
 const bg=c.createLinearGradient(x,y,x,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2,cy=y+h*.44,R=Math.min(w,h)*.42;
 v2DrawGlow(c,cx,cy,R*1.25,ch.trim,.5);
 c.strokeStyle=ch.trim;c.globalAlpha=.55;c.lineWidth=Math.max(2,w*.012);
 c.beginPath();c.arc(cx,cy,R*1.03,0,7);c.stroke();
 c.beginPath();c.arc(cx,cy,R*.86,0,7);c.globalAlpha=.3;c.stroke();c.globalAlpha=1;
 const rnd=v2Rand(ch.name.length*131+ch.id.length*17);
 c.fillStyle="rgba(255,255,255,.20)";
 for(let i=0;i<34;i++){c.beginPath();c.arc(x+rnd()*w,y+rnd()*h,1+rnd()*2.4,0,7);c.fill();}
 /* 테마 장식 */
 c.strokeStyle=ch.trim;c.globalAlpha=.35;c.lineWidth=2;
 if(V2DATA.kind==="storm"){for(let i=0;i<7;i++){const lx=x+w*(.08+i*.14);c.beginPath();c.moveTo(lx,y+6);c.lineTo(lx-8,y+h*.16);c.lineTo(lx+2,y+h*.16);c.lineTo(lx-10,y+h*.30);c.stroke();}}
 else if(V2DATA.kind==="woods"){for(let i=0;i<6;i++){const tx=x+w*(.06+i*.18);c.beginPath();c.moveTo(tx,y+h);c.lineTo(tx+10,y+h*.55);c.lineTo(tx+20,y+h);c.stroke();}}
 else{for(let i=0;i<3;i++){c.beginPath();c.ellipse(cx,cy,R*(1.05+i*.14),R*(.34+i*.07),-.32,0,7);c.stroke();}}
 c.globalAlpha=1;
 const u=w/200,bob=opts.bob?Math.sin(opts.bob)*2.2*u:0;
 const fx=cx,fy=y+h*.43+bob,fr=w*.205;
 /* 뒷머리 */
 if(ch.hairStyle==="long"||ch.hairStyle==="twin"){c.fillStyle=ch.hair;
  c.beginPath();c.ellipse(fx,fy+fr*.55,fr*1.28,fr*1.85,0,0,7);c.fill();}
 if(ch.hairStyle==="hood"){c.fillStyle=v2Shade(ch.cloth,.8);
  c.beginPath();c.ellipse(fx,fy+fr*.15,fr*1.42,fr*1.55,0,0,7);c.fill();}
 /* 몸통 */
 const grd=c.createLinearGradient(x,y+h*.68,x,y+h);grd.addColorStop(0,ch.cloth);grd.addColorStop(1,v2Shade(ch.cloth,.55));
 c.fillStyle=grd;c.beginPath();c.moveTo(cx-w*.47,y+h);
 c.quadraticCurveTo(cx-w*.45,y+h*.73,cx-w*.20,y+h*.69);c.lineTo(cx+w*.20,y+h*.69);
 c.quadraticCurveTo(cx+w*.45,y+h*.73,cx+w*.47,y+h);c.closePath();c.fill();
 c.fillStyle=ch.trim;c.beginPath();c.moveTo(cx-w*.14,y+h*.685);c.lineTo(cx,y+h*.87);
 c.lineTo(cx+w*.14,y+h*.685);c.lineTo(cx+w*.07,y+h*.685);c.lineTo(cx,y+h*.80);
 c.lineTo(cx-w*.07,y+h*.685);c.closePath();c.fill();
 c.strokeStyle=ch.trim;c.lineWidth=3*u;c.globalAlpha=.8;
 c.beginPath();c.moveTo(cx-w*.40,y+h*.94);c.quadraticCurveTo(cx,y+h*.86,cx+w*.40,y+h*.94);c.stroke();c.globalAlpha=1;
 /* 목·얼굴 */
 c.fillStyle=v2Shade(ch.skin,.88);c.fillRect(fx-fr*.28,fy+fr*.72,fr*.56,fr*.55);
 const fg=c.createRadialGradient(fx-fr*.3,fy-fr*.35,fr*.2,fx,fy,fr*1.25);
 fg.addColorStop(0,v2Shade(ch.skin,1.10));fg.addColorStop(1,v2Shade(ch.skin,.92));
 c.fillStyle=fg;c.beginPath();c.ellipse(fx,fy,fr*.92,fr*1.06,0,0,7);c.fill();
 c.fillStyle=ch.skin;
 c.beginPath();c.ellipse(fx-fr*.94,fy+fr*.05,fr*.17,fr*.26,0,0,7);c.fill();
 c.beginPath();c.ellipse(fx+fr*.94,fy+fr*.05,fr*.17,fr*.26,0,0,7);c.fill();
 /* 볼터치 */
 c.globalAlpha=emo==="smile"?.5:.26;c.fillStyle="#ff9d9d";
 c.beginPath();c.ellipse(fx-fr*.56,fy+fr*.38,fr*.20,fr*.11,0,0,7);c.fill();
 c.beginPath();c.ellipse(fx+fr*.56,fy+fr*.38,fr*.20,fr*.11,0,0,7);c.fill();c.globalAlpha=1;
 /* 머리 */
 c.fillStyle=ch.hair;const hs=ch.hairStyle;
 if(hs==="spiky"){c.beginPath();c.moveTo(fx-fr,fy-fr*.25);
  for(let i=0;i<=6;i++){const a=Math.PI*(1-i/6);c.lineTo(fx+Math.cos(a)*fr*1.02,fy-fr*.28-Math.sin(a)*fr*(i%2?.95:1.28));}
  c.lineTo(fx+fr,fy-fr*.25);c.quadraticCurveTo(fx,fy-fr*.72,fx-fr,fy-fr*.25);c.fill();}
 else if(hs==="mohawk"){c.beginPath();c.ellipse(fx,fy-fr*.78,fr*.34,fr*.78,0,0,7);c.fill();
  c.beginPath();c.ellipse(fx,fy-fr*.55,fr*.95,fr*.42,0,Math.PI,0);c.fill();}
 else if(hs==="bun"){c.beginPath();c.arc(fx,fy-fr*1.12,fr*.42,0,7);c.fill();
  c.beginPath();c.ellipse(fx,fy-fr*.52,fr*.98,fr*.62,0,Math.PI,0);c.fill();
  c.fillRect(fx-fr*.98,fy-fr*.56,fr*.22,fr*.85);c.fillRect(fx+fr*.76,fy-fr*.56,fr*.22,fr*.85);}
 else if(hs==="twin"){[-1,1].forEach(s=>{c.beginPath();c.ellipse(fx+s*fr*1.08,fy+fr*.25,fr*.34,fr*.95,s*.18,0,7);c.fill();
   c.fillStyle=ch.trim;c.beginPath();c.arc(fx+s*fr*.88,fy-fr*.62,fr*.17,0,7);c.fill();c.fillStyle=ch.hair;});
  c.beginPath();c.ellipse(fx,fy-fr*.52,fr*.98,fr*.62,0,Math.PI,0);c.fill();}
 else if(hs==="cap"){c.fillStyle=ch.cloth;c.beginPath();c.ellipse(fx,fy-fr*.55,fr*1.0,fr*.60,0,Math.PI,0);c.fill();
  c.fillStyle=ch.trim;c.beginPath();c.ellipse(fx+fr*.55,fy-fr*.52,fr*.72,fr*.16,-.08,0,7);c.fill();
  c.fillStyle=ch.hair;c.fillRect(fx-fr*.95,fy-fr*.55,fr*.2,fr*.7);}
 else if(hs==="slick"){c.beginPath();c.ellipse(fx+fr*.08,fy-fr*.62,fr*.98,fr*.55,-.14,Math.PI,0);c.fill();
  c.beginPath();c.moveTo(fx-fr*.9,fy-fr*.5);c.quadraticCurveTo(fx+fr*.4,fy-fr*1.25,fx+fr*.95,fy-fr*.45);
  c.quadraticCurveTo(fx,fy-fr*.78,fx-fr*.9,fy-fr*.5);c.fill();}
 else if(hs==="hood"){c.fillStyle=v2Shade(ch.cloth,.92);
  c.beginPath();c.ellipse(fx,fy-fr*.30,fr*1.16,fr*.92,0,Math.PI*.95,Math.PI*2.05);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=4*u;c.beginPath();c.ellipse(fx,fy-fr*.18,fr*1.08,fr*1.0,0,Math.PI*1.02,Math.PI*1.98);c.stroke();}
 else{/* long */c.beginPath();c.ellipse(fx,fy-fr*.50,fr*1.0,fr*.66,0,Math.PI,0);c.fill();
  c.fillRect(fx-fr*1.02,fy-fr*.55,fr*.30,fr*1.5);c.fillRect(fx+fr*.72,fy-fr*.55,fr*.30,fr*1.5);
  c.beginPath();c.moveTo(fx-fr*.7,fy-fr*.72);c.quadraticCurveTo(fx,fy-fr*.18,fx+fr*.7,fy-fr*.72);
  c.quadraticCurveTo(fx,fy-fr*1.05,fx-fr*.7,fy-fr*.72);c.fill();}
 /* 액세서리 */
 const acc=ch.acc;
 if(acc==="goggles"){c.strokeStyle="#222";c.lineWidth=5*u;
  c.beginPath();c.moveTo(fx-fr,fy-fr*.78);c.lineTo(fx+fr,fy-fr*.78);c.stroke();
  [-1,1].forEach(s=>{c.fillStyle="rgba(140,230,255,.75)";c.beginPath();c.arc(fx+s*fr*.42,fy-fr*.78,fr*.30,0,7);c.fill();
   c.strokeStyle=ch.trim;c.lineWidth=4*u;c.stroke();});}
 else if(acc==="crown"){c.fillStyle="#ffd23f";c.strokeStyle="#b8860b";c.lineWidth=2*u;c.beginPath();
  c.moveTo(fx-fr*.55,fy-fr*1.02);c.lineTo(fx-fr*.55,fy-fr*1.42);c.lineTo(fx-fr*.22,fy-fr*1.14);
  c.lineTo(fx,fy-fr*1.55);c.lineTo(fx+fr*.22,fy-fr*1.14);c.lineTo(fx+fr*.55,fy-fr*1.42);
  c.lineTo(fx+fr*.55,fy-fr*1.02);c.closePath();c.fill();c.stroke();
  c.fillStyle="#e63946";c.beginPath();c.arc(fx,fy-fr*1.12,fr*.11,0,7);c.fill();}
 else if(acc==="mask"){c.fillStyle=ch.trim;c.globalAlpha=.92;
  c.beginPath();c.ellipse(fx,fy+fr*.02,fr*.88,fr*.34,0,0,7);c.fill();c.globalAlpha=1;}
 else if(acc==="glasses"){c.strokeStyle="#1c1c28";c.lineWidth=3.4*u;
  [-1,1].forEach(s=>{v2RR(c,fx+s*fr*.42-fr*.30,fy-fr*.24,fr*.60,fr*.46,fr*.14);c.stroke();});
  c.beginPath();c.moveTo(fx-fr*.12,fy-fr*.05);c.lineTo(fx+fr*.12,fy-fr*.05);c.stroke();}
 else if(acc==="earring"){c.fillStyle=ch.trim;c.beginPath();c.arc(fx-fr*.96,fy+fr*.38,fr*.10,0,7);c.fill();
  c.beginPath();c.arc(fx+fr*.96,fy+fr*.38,fr*.10,0,7);c.fill();}
 else if(acc==="leaf"){c.fillStyle="#57cc5e";c.save();c.translate(fx+fr*.62,fy-fr*.92);c.rotate(.7);
  c.beginPath();c.ellipse(0,0,fr*.34,fr*.15,0,0,7);c.fill();c.restore();}
 else if(acc==="antenna"){c.strokeStyle=ch.trim;c.lineWidth=3*u;
  c.beginPath();c.moveTo(fx+fr*.5,fy-fr*.95);c.lineTo(fx+fr*.85,fy-fr*1.5);c.stroke();
  v2DrawGlow(c,fx+fr*.85,fy-fr*1.5,fr*.42,ch.trim,.9);
  c.fillStyle=ch.trim;c.beginPath();c.arc(fx+fr*.85,fy-fr*1.5,fr*.12,0,7);c.fill();}
 else if(acc==="visor"){c.fillStyle="rgba(30,220,255,.38)";c.strokeStyle=ch.trim;c.lineWidth=3*u;
  c.beginPath();c.ellipse(fx,fy-fr*.02,fr*.94,fr*.42,0,0,7);c.fill();c.stroke();}
 else if(acc==="scarf"){c.fillStyle=ch.trim;v2RR(c,cx-w*.20,y+h*.655,w*.40,h*.055,10*u);c.fill();
  c.beginPath();c.moveTo(cx+w*.10,y+h*.70);c.lineTo(cx+w*.22,y+h*.70);c.lineTo(cx+w*.16,y+h*.88);c.lineTo(cx+w*.05,y+h*.84);c.closePath();c.fill();}
 else if(acc==="chain"){c.strokeStyle="#ffd23f";c.lineWidth=4*u;c.setLineDash([6*u,4*u]);
  c.beginPath();c.ellipse(cx,y+h*.72,w*.15,h*.07,0,0,Math.PI);c.stroke();c.setLineDash([]);}
 /* 눈썹·눈·입 (감정 7종) */
 const ey=fy-fr*.02,ex=fr*.42;
 const brow={neutral:0,smile:-.06,angry:.16,sad:-.14,surprised:-.20,determined:.10,hurt:-.10}[emo];
 c.strokeStyle=v2Shade(ch.hair,.75);c.lineWidth=4.2*u;c.lineCap="round";
 [-1,1].forEach(s=>{c.beginPath();
  c.moveTo(fx+s*ex-fr*.24,fy-fr*.34+brow*fr*(s>0?1:1)+(emo==="angry"||emo==="determined"? (s<0?fr*.10:-fr*.02):0));
  c.lineTo(fx+s*ex+fr*.24,fy-fr*.34+brow*fr+(emo==="angry"||emo==="determined"?(s<0?-fr*.02:fr*.10):0));c.stroke();});
 const eyeH={neutral:.30,smile:.10,angry:.20,sad:.22,surprised:.40,determined:.24,hurt:.06}[emo];
 [-1,1].forEach(s=>{const cxE=fx+s*ex;
  if(emo==="smile"||emo==="hurt"){c.strokeStyle="#241a14";c.lineWidth=4.6*u;c.beginPath();
   if(emo==="smile")c.arc(cxE,ey+fr*.06,fr*.20,Math.PI*1.08,Math.PI*1.92);
   else{c.moveTo(cxE-fr*.20,ey-fr*.10);c.lineTo(cxE+fr*.20,ey+fr*.14);
        c.moveTo(cxE+fr*.20,ey-fr*.10);c.lineTo(cxE-fr*.20,ey+fr*.14);}
   c.stroke();}
  else{c.fillStyle="#fff";c.beginPath();c.ellipse(cxE,ey,fr*.21,fr*eyeH,0,0,7);c.fill();
   c.fillStyle=ch.eye||"#33241a";c.beginPath();c.ellipse(cxE,ey+fr*.02,fr*.115,fr*eyeH*.82,0,0,7);c.fill();
   c.fillStyle="#14100c";c.beginPath();c.arc(cxE,ey+fr*.02,fr*.055,0,7);c.fill();
   c.fillStyle="#fff";c.beginPath();c.arc(cxE-fr*.04,ey-fr*.05,fr*.035,0,7);c.fill();
   c.strokeStyle="#241a14";c.lineWidth=3.4*u;c.beginPath();
   c.ellipse(cxE,ey,fr*.21,fr*eyeH,0,Math.PI*1.05,Math.PI*1.95);c.stroke();}});
 /* 코·입 */
 c.strokeStyle="rgba(120,70,40,.55)";c.lineWidth=2.6*u;c.beginPath();
 c.moveTo(fx+fr*.03,fy+fr*.22);c.lineTo(fx-fr*.04,fy+fr*.38);c.stroke();
 const my=fy+fr*.60;c.strokeStyle="#8a4a3a";c.fillStyle="#8a4a3a";c.lineWidth=4*u;
 if(emo==="smile"){c.beginPath();c.arc(fx,my-fr*.10,fr*.30,Math.PI*.12,Math.PI*.88);c.stroke();
  c.beginPath();c.ellipse(fx,my+fr*.06,fr*.20,fr*.11,0,0,Math.PI);c.fill();}
 else if(emo==="angry"){c.beginPath();c.moveTo(fx-fr*.26,my+fr*.08);c.lineTo(fx+fr*.26,my-fr*.04);c.stroke();
  c.fillStyle="#fff";c.fillRect(fx-fr*.20,my-fr*.02,fr*.40,fr*.09);}
 else if(emo==="sad"){c.beginPath();c.arc(fx,my+fr*.30,fr*.26,Math.PI*1.15,Math.PI*1.85);c.stroke();}
 else if(emo==="surprised"){c.beginPath();c.ellipse(fx,my+fr*.05,fr*.16,fr*.22,0,0,7);c.fill();}
 else if(emo==="determined"){c.beginPath();c.moveTo(fx-fr*.28,my);c.lineTo(fx+fr*.28,my);c.stroke();}
 else if(emo==="hurt"){c.beginPath();for(let i=0;i<=4;i++){const px=fx-fr*.28+i*fr*.14,py=my+(i%2?-fr*.07:fr*.07);
   i?c.lineTo(px,py):c.moveTo(px,py);}c.stroke();
  c.strokeStyle="rgba(200,40,40,.8)";c.lineWidth=3*u;c.beginPath();
  c.moveTo(fx-fr*.62,fy+fr*.28);c.lineTo(fx-fr*.40,fy+fr*.48);c.stroke();}
 else{c.beginPath();c.arc(fx,my-fr*.16,fr*.22,Math.PI*.2,Math.PI*.8);c.stroke();}
 if(emo==="sad"){c.fillStyle="rgba(120,200,255,.85)";
  c.beginPath();c.ellipse(fx-fr*.52,fy+fr*.34,fr*.07,fr*.13,0,0,7);c.fill();}
 if(emo==="angry"){c.strokeStyle="#ff5a3c";c.lineWidth=4*u;
  const ax=fx+fr*.78,ay=fy-fr*.62;
  c.beginPath();c.moveTo(ax-fr*.16,ay);c.lineTo(ax+fr*.16,ay);
  c.moveTo(ax,ay-fr*.16);c.lineTo(ax,ay+fr*.16);c.stroke();}
 v2Tint(c,x,y,w,h,opts.tint);
 c.restore();
 c.save();c.strokeStyle=ch.trim;c.lineWidth=Math.max(2,w*.014);
 v2RR(c,x+1,y+1,w-2,h-2,Math.min(20,w*.09));c.stroke();c.restore();
}

function drawBackgroundV2(c,w,h,chap,scroll,opts){
 opts=opts||{};const ch=V2DATA.chapters[Math.max(0,Math.min(V2DATA.chapters.length-1,chap|0))];
 c.save();v2ApplyFilter(c,opts);
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,ch.sky[0]);g.addColorStop(.62,ch.sky[1]);g.addColorStop(1,ch.ground);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const rnd=v2Rand(97+chap*131),kind=V2DATA.kind,sc=scroll||0;
 if(kind==="orbital"){
  for(let i=0;i<130;i++){const sx=rnd()*w,sy=rnd()*h*.85,tw=.35+.65*Math.abs(Math.sin(sc*.01+i));
   c.globalAlpha=tw;c.fillStyle=i%7?"#ffffff":ch.accent;
   c.beginPath();c.arc((sx-sc*(.05+(i%3)*.05))%w<0?(sx-sc*(.05+(i%3)*.05))%w+w:(sx-sc*(.05+(i%3)*.05))%w,sy,i%11?1.4:2.6,0,7);c.fill();}
  c.globalAlpha=1;
  const px=w*.76,py=h*.26,pr=Math.min(w,h)*.20;
  v2DrawGlow(c,px,py,pr*1.7,ch.accent,.55);
  const pg=c.createRadialGradient(px-pr*.4,py-pr*.4,pr*.15,px,py,pr);
  pg.addColorStop(0,"#ffffff");pg.addColorStop(.35,ch.accent);pg.addColorStop(1,v2Shade(ch.sky[0],.5));
  c.fillStyle=pg;c.beginPath();c.arc(px,py,pr,0,7);c.fill();
  c.strokeStyle=ch.accent;c.globalAlpha=.75;c.lineWidth=3;
  c.beginPath();c.ellipse(px,py,pr*1.65,pr*.42,-.30,0,7);c.stroke();c.globalAlpha=1;
  c.strokeStyle=ch.accent;c.globalAlpha=.30;c.lineWidth=1.4;
  for(let i=0;i<9;i++){const yy=h*.62+i*h*.045;c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
  for(let i=-6;i<=6;i++){c.beginPath();c.moveTo(w/2+i*w*.05,h*.62);c.lineTo(w/2+i*w*.22,h);c.stroke();}
  c.globalAlpha=1;
 }else if(kind==="woods"){
  v2DrawGlow(c,w*.80,h*.18,Math.min(w,h)*.30,"#ffe9a8",.65);
  c.fillStyle="#fff3c4";c.beginPath();c.arc(w*.80,h*.18,Math.min(w,h)*.075,0,7);c.fill();
  [0,1,2].forEach(layer=>{const base=h*(.52+layer*.15),sp=.08+layer*.10,hh=h*(.30-layer*.045);
   c.fillStyle=v2Shade(ch.ground,.45+layer*.28);c.globalAlpha=.55+layer*.22;
   const off=((sc*sp)%90+90)%90;
   for(let tx=-90;tx<w+90;tx+=54){const x=tx-off+((tx*7+layer*31)%23),th=hh*(0.8+((tx*13+layer*7)%40)/100);
    c.beginPath();c.moveTo(x,base);c.lineTo(x+24,base-th);c.lineTo(x+48,base);c.closePath();c.fill();
    c.fillRect(x+20,base-6,8,16);}});
  c.globalAlpha=1;c.fillStyle=ch.ground;c.fillRect(0,h*.86,w,h*.14);
  for(let i=0;i<46;i++){const fx=(rnd()*w+sc*.22)%w,fy=h*.35+rnd()*h*.55;
   c.globalAlpha=.35+.6*Math.abs(Math.sin(sc*.02+i*1.7));c.fillStyle="#ffe98a";
   c.beginPath();c.arc(fx,fy,2.1,0,7);c.fill();}
  c.globalAlpha=1;
 }else{/* storm */
  v2DrawGlow(c,w*.82,h*.16,Math.min(w,h)*.34,"#bfe3ff",.5);
  [0,1,2].forEach(layer=>{const base=h*(.16+layer*.13),sp=.06+layer*.09;
   c.fillStyle=v2Shade(ch.sky[0],.55+layer*.30);c.globalAlpha=.55+layer*.20;
   const off=((sc*sp)%180+180)%180;
   for(let tx=-180;tx<w+180;tx+=120){const x=tx-off+((tx*3+layer*41)%37),cw=150-layer*18,cy=base+((tx*7)%29);
    c.beginPath();c.ellipse(x,cy,cw*.55,cw*.20,0,0,7);c.ellipse(x+cw*.34,cy+8,cw*.42,cw*.17,0,0,7);
    c.ellipse(x-cw*.36,cy+10,cw*.40,cw*.15,0,0,7);c.fill();}});
  c.globalAlpha=1;
  if(Math.sin(sc*.013+chap)>0.86){c.strokeStyle="#fff7ae";c.lineWidth=3.4;c.beginPath();
   let lx=w*(.25+.5*rnd());c.moveTo(lx,h*.10);
   for(let i=1;i<=5;i++){lx+=(rnd()-.5)*46;c.lineTo(lx,h*.10+i*h*.075);}c.stroke();
   v2DrawGlow(c,lx,h*.42,90,"#ffe95e",.55);}
  c.strokeStyle="rgba(200,230,255,.5)";c.lineWidth=1.6;c.beginPath();
  for(let i=0;i<70;i++){const rx=(rnd()*w+sc*.85)%w,ry=(rnd()*h+sc*1.7)%h;
   c.moveTo(rx,ry);c.lineTo(rx-7,ry+17);}c.stroke();
  c.fillStyle=ch.ground;c.beginPath();c.moveTo(0,h);c.lineTo(w*.36,h*.60);c.lineTo(w*.64,h*.60);c.lineTo(w,h);c.closePath();c.fill();
  c.strokeStyle="#ffe9a8";c.lineWidth=5;c.setLineDash([26,30]);c.lineDashOffset=-sc*1.4;
  c.beginPath();c.moveTo(w/2,h);c.lineTo(w/2,h*.61);c.stroke();c.setLineDash([]);
 }
 v2Tint(c,0,0,w,h,opts.tint);c.restore();
}

function drawHeroV2(c,x,y,s,opts){
 opts=opts||{};const t=opts.t||0,face=opts.face||1,hero=V2DATA.chars[0];
 c.save();c.translate(x,y);c.scale(s*face,s);v2ApplyFilter(c,opts);
 const bob=opts.run?Math.abs(Math.sin(t*.22))*4:Math.sin(t*.05)*1.6;
 if(V2DATA.kind==="storm"){ /* 폭풍 추격 차량 */
  v2DrawGlow(c,0,-16,66,V2DATA.accent,.45);
  c.fillStyle="rgba(0,0,0,.35)";c.beginPath();c.ellipse(0,16,52,10,0,0,7);c.fill();
  const bg=c.createLinearGradient(0,-46,0,14);bg.addColorStop(0,"#ff7a4d");bg.addColorStop(1,"#b81f12");
  c.fillStyle=bg;c.beginPath();c.moveTo(-52,8);c.quadraticCurveTo(-54,-16,-30,-20);
  c.lineTo(-14,-42);c.quadraticCurveTo(8,-50,24,-38);c.lineTo(42,-18);
  c.quadraticCurveTo(56,-12,52,8);c.closePath();c.fill();
  c.fillStyle="#bfe9ff";c.beginPath();c.moveTo(-10,-40);c.quadraticCurveTo(8,-46,20,-36);
  c.lineTo(30,-22);c.lineTo(-18,-22);c.closePath();c.fill();
  c.fillStyle=hero.skin;c.beginPath();c.arc(4,-31,7.5,0,7);c.fill();
  c.fillStyle=hero.hair;c.beginPath();c.arc(4,-34,7.5,Math.PI,0);c.fill();
  c.fillStyle="#ffd23f";c.fillRect(-54,-24,10,7);
  c.strokeStyle="#ffe9a8";c.lineWidth=3;c.beginPath();c.moveTo(-50,-6);c.lineTo(50,-6);c.stroke();
  [-32,32].forEach(wx=>{c.fillStyle="#14161c";c.beginPath();c.arc(wx,10,13,0,7);c.fill();
   c.strokeStyle="#cfd8e3";c.lineWidth=3;c.beginPath();
   for(let i=0;i<3;i++){const a=t*.35+i*2.09;c.moveTo(wx,10);c.lineTo(wx+Math.cos(a)*10,10+Math.sin(a)*10);}c.stroke();});
  if(opts.run){c.globalAlpha=.55;c.fillStyle="#7ee7ff";
   c.beginPath();c.moveTo(-54,-2);c.lineTo(-86-Math.sin(t*.5)*10,3);c.lineTo(-54,9);c.closePath();c.fill();c.globalAlpha=1;}
 }else if(V2DATA.kind==="woods"){ /* 목수 주인공 */
  c.translate(0,-bob);
  c.fillStyle="rgba(0,0,0,.30)";c.beginPath();c.ellipse(0,4+bob,26,7,0,0,7);c.fill();
  const leg=opts.run?Math.sin(t*.30)*13:4;
  c.strokeStyle="#4a3421";c.lineWidth=9;c.lineCap="round";
  c.beginPath();c.moveTo(0,-30);c.lineTo(leg,-2);c.moveTo(0,-30);c.lineTo(-leg,-2);c.stroke();
  const bg=c.createLinearGradient(0,-78,0,-26);bg.addColorStop(0,hero.cloth);bg.addColorStop(1,v2Shade(hero.cloth,.6));
  c.fillStyle=bg;v2RR(c,-17,-80,34,54,10);c.fill();
  c.fillStyle=hero.trim;c.fillRect(-17,-46,34,7);
  c.strokeStyle=hero.skin;c.lineWidth=8;c.beginPath();
  c.moveTo(13,-70);c.lineTo(30,-50+Math.sin(t*.3)*4);c.stroke();
  /* 도끼 */
  c.save();c.translate(30,-50+Math.sin(t*.3)*4);c.rotate(-.7+Math.sin(t*.12)*.25);
  c.strokeStyle="#8a5a2b";c.lineWidth=5;c.beginPath();c.moveTo(0,14);c.lineTo(0,-26);c.stroke();
  c.fillStyle="#d7dee8";c.beginPath();c.moveTo(0,-28);c.quadraticCurveTo(22,-24,20,-8);
  c.quadraticCurveTo(8,-12,0,-12);c.closePath();c.fill();c.restore();
  c.fillStyle=hero.skin;c.beginPath();c.arc(0,-94,16,0,7);c.fill();
  c.fillStyle=hero.hair;c.beginPath();c.arc(0,-99,16.5,Math.PI*.95,Math.PI*2.05);c.fill();
  c.fillRect(-16.5,-99,5,20);c.fillRect(11.5,-99,5,20);
  c.fillStyle="#241a14";c.beginPath();c.arc(6,-93,2.2,0,7);c.fill();
  c.strokeStyle="#8a4a3a";c.lineWidth=2.4;c.beginPath();c.arc(4,-86,5,0,Math.PI);c.stroke();
 }else{ /* 궤도 포탑 사수 */
  v2DrawGlow(c,0,-30,72,V2DATA.accent,.5);
  c.strokeStyle=V2DATA.accent;c.lineWidth=3;c.globalAlpha=.8;
  c.beginPath();c.ellipse(0,2,58,16,0,0,7);c.stroke();c.globalAlpha=1;
  const bg=c.createLinearGradient(0,-58,0,6);bg.addColorStop(0,"#3a4a6b");bg.addColorStop(1,"#131a2c");
  c.fillStyle=bg;c.beginPath();c.moveTo(-40,4);c.lineTo(-26,-30);c.lineTo(26,-30);c.lineTo(40,4);c.closePath();c.fill();
  c.strokeStyle=V2DATA.accent;c.lineWidth=2.4;c.stroke();
  c.save();c.translate(0,-34);c.rotate(-.55+Math.sin(t*.04)*.22);
  c.fillStyle="#222e47";v2RR(c,0,-7,62,14,6);c.fill();
  c.fillStyle=V2DATA.accent;c.fillRect(44,-9,16,18);
  v2DrawGlow(c,66,0,26,V2DATA.accent2,.85);c.restore();
  c.fillStyle="#1b2742";c.beginPath();c.arc(0,-36,19,0,7);c.fill();
  c.strokeStyle=V2DATA.accent;c.lineWidth=2.6;c.stroke();
  c.fillStyle=hero.skin;c.beginPath();c.arc(0,-52,12,0,7);c.fill();
  c.fillStyle=hero.hair;c.beginPath();c.arc(0,-56,12.5,Math.PI,0);c.fill();
  c.strokeStyle="rgba(56,242,255,.85)";c.lineWidth=2.6;
  c.beginPath();c.ellipse(2,-52,11,6,0,0,7);c.stroke();
 }
 v2Tint(c,-70,-120,140,140,opts.tint);c.restore();
}

function drawMonsterV2(c,x,y,s,opts){
 opts=opts||{};const t=opts.t||0,face=opts.face||1,idx=opts.index||0;
 c.save();c.translate(x,y);c.scale(s*face,s);v2ApplyFilter(c,opts);
 const bob=Math.sin(t*.09+idx)*3;
 if(V2DATA.kind==="storm"){ /* 토네이도·우박령 */
  v2DrawGlow(c,0,-46,64,"#9fd8ff",.45);
  for(let i=0;i<7;i++){const yy=-92+i*14,ww=16+i*8,off=Math.sin(t*.24+i)*7;
   c.fillStyle=i%2?"rgba(150,180,205,.88)":"rgba(105,135,165,.92)";
   c.beginPath();c.ellipse(off,yy+bob*.4,ww,10,0,0,7);c.fill();}
  c.fillStyle="#fff";[-11,11].forEach(ex=>{c.beginPath();c.arc(ex,-72+bob*.4,6.5,0,7);c.fill();
   c.fillStyle="#16202c";c.beginPath();c.arc(ex+2,-72+bob*.4,3,0,7);c.fill();c.fillStyle="#fff";});
  c.strokeStyle="#16202c";c.lineWidth=3;c.beginPath();c.arc(0,-56+bob*.4,10,Math.PI*1.12,Math.PI*1.88);c.stroke();
  c.strokeStyle="#ffe95e";c.lineWidth=3;c.beginPath();
  c.moveTo(30,-96);c.lineTo(18,-70);c.lineTo(28,-70);c.lineTo(14,-42);c.stroke();
 }else if(V2DATA.kind==="woods"){ /* 늑대·곰 */
  const bear=idx%3===1,fur=bear?"#6b4a2e":"#7a6e62";
  c.translate(0,-bob*.4);
  c.fillStyle="rgba(0,0,0,.30)";c.beginPath();c.ellipse(0,4,bear?42:36,8,0,0,7);c.fill();
  c.strokeStyle=v2Shade(fur,.75);c.lineWidth=bear?13:9;c.lineCap="round";
  const lp=Math.sin(t*.32)*10;
  c.beginPath();c.moveTo(-22,-24);c.lineTo(-22+lp,-2);c.moveTo(22,-24);c.lineTo(22-lp,-2);c.stroke();
  const bg=c.createLinearGradient(0,-66,0,-18);bg.addColorStop(0,v2Shade(fur,1.18));bg.addColorStop(1,v2Shade(fur,.68));
  c.fillStyle=bg;c.beginPath();c.ellipse(0,-42,bear?42:37,bear?30:24,0,0,7);c.fill();
  c.beginPath();c.arc(38,-58,bear?21:17,0,7);c.fill();
  c.beginPath();c.ellipse(54,-50,bear?13:16,9,0,0,7);c.fill();
  c.fillStyle=v2Shade(fur,.8);
  if(bear){[-8,10].forEach(ex=>{c.beginPath();c.arc(38+ex,-76,8,0,7);c.fill();});}
  else{c.beginPath();c.moveTo(28,-70);c.lineTo(33,-88);c.lineTo(40,-70);c.closePath();c.fill();
   c.beginPath();c.moveTo(42,-70);c.lineTo(50,-86);c.lineTo(54,-68);c.closePath();c.fill();
   c.strokeStyle=fur;c.lineWidth=9;c.beginPath();c.moveTo(-36,-50);
   c.quadraticCurveTo(-58,-58+Math.sin(t*.2)*6,-62,-36);c.stroke();}
  c.fillStyle="#ffdf6b";c.beginPath();c.arc(44,-60,3.4,0,7);c.fill();
  c.fillStyle="#1c1410";c.beginPath();c.arc(66,-52,4,0,7);c.fill();
  c.fillStyle="#fff";[52,60].forEach(tx=>{c.beginPath();c.moveTo(tx,-43);c.lineTo(tx+3,-43);c.lineTo(tx+1.5,-36);c.closePath();c.fill();});
 }else{ /* 드론·운석 */
  if(idx%3===2){v2DrawGlow(c,0,-34,58,V2DATA.accent2,.55);
   c.fillStyle="#232c44";c.beginPath();c.ellipse(0,-34+bob,38,17,0,0,7);c.fill();
   c.strokeStyle=V2DATA.accent2;c.lineWidth=2.6;c.stroke();
   c.fillStyle="#39496e";c.beginPath();c.ellipse(0,-46+bob,20,13,0,Math.PI,0);c.fill();
   v2DrawGlow(c,0,-48+bob,26,"#ff3fa4",.9);
   c.fillStyle="#ff3fa4";c.beginPath();c.arc(0,-48+bob,7,0,7);c.fill();
   [-26,0,26].forEach((lx,i)=>{c.globalAlpha=.45+.55*Math.abs(Math.sin(t*.18+i*2));
    c.fillStyle=V2DATA.accent;c.beginPath();c.arc(lx,-26+bob,4,0,7);c.fill();});
   c.globalAlpha=1;
  }else{const rg=c.createRadialGradient(-12,-52,6,0,-36,46);
   rg.addColorStop(0,"#c9d4e8");rg.addColorStop(.55,"#66738f");rg.addColorStop(1,"#2c3550");
   c.fillStyle=rg;c.beginPath();
   for(let i=0;i<9;i++){const a=i/9*6.283,r=34+((i*37+idx*11)%15);
    const px=Math.cos(a)*r,py=-36+Math.sin(a)*r*.86+bob;i?c.lineTo(px,py):c.moveTo(px,py);}
   c.closePath();c.fill();c.strokeStyle=V2DATA.accent;c.globalAlpha=.7;c.lineWidth=2;c.stroke();c.globalAlpha=1;
   c.fillStyle="rgba(20,26,44,.55)";
   [[-14,-46,9],[12,-28,7],[2,-58,6]].forEach(cr=>{c.beginPath();c.arc(cr[0],cr[1]+bob,cr[2],0,7);c.fill();});
   v2DrawGlow(c,-26,-16+bob,30,"#ffb300",.65);}
 }
 v2Tint(c,-76,-116,152,132,opts.tint);c.restore();
}

function drawBossV2(c,x,y,s,opts){
 opts=opts||{};const t=opts.t||0;
 v2DrawGlow(c,x,y-52*s,120*s,V2DATA.accent2,.42);
 c.save();c.strokeStyle=V2DATA.accent2;c.globalAlpha=.65;c.lineWidth=3;
 c.beginPath();c.ellipse(x,y-48*s,86*s,30*s,Math.sin(t*.02)*.18,0,7);c.stroke();c.restore();
 drawMonsterV2(c,x,y,s*1.62,Object.assign({},opts,{index:2}));
 const boss=V2DATA.chars[V2DATA.chars.length-1];
 c.save();c.translate(x,y-168*s);c.scale(s,s);
 c.fillStyle="rgba(8,8,18,.72)";v2RR(c,-86,-19,172,30,15);c.fill();
 c.strokeStyle=boss.trim;c.lineWidth=2;c.stroke();
 c.fillStyle="#fff";c.font="900 16px system-ui,sans-serif";c.textAlign="center";
 c.fillText("★ "+boss.name+" ★",0,2);c.restore();
}

const V2_FX_KINDS=["shockwave","burst","trail","sparkle","ring"];
function drawFXV2(c,kind,x,y,s,t,col){
 col=col||V2DATA.accent;c.save();c.translate(x,y);c.scale(s,s);
 const p=((t||0)%60)/60;
 if(kind==="shockwave"){c.strokeStyle=col;c.globalAlpha=1-p;c.lineWidth=5*(1-p)+1;
  c.beginPath();c.arc(0,0,10+p*52,0,7);c.stroke();
  c.beginPath();c.arc(0,0,4+p*34,0,7);c.stroke();}
 else if(kind==="burst"){for(let i=0;i<14;i++){const a=i/14*6.283,r=8+p*46;
   c.globalAlpha=1-p;c.fillStyle=i%2?col:"#ffffff";
   c.beginPath();c.arc(Math.cos(a)*r,Math.sin(a)*r,3.6-p*2,0,7);c.fill();}
  v2DrawGlow(c,0,0,30*(1-p)+8,col,.8);}
 else if(kind==="trail"){for(let i=0;i<6;i++){c.globalAlpha=.65-i*.1;
   v2DrawGlow(c,-i*15,Math.sin((t||0)*.2+i)*5,17-i*2,col,.8);}}
 else if(kind==="sparkle"){for(let i=0;i<8;i++){const a=i/8*6.283+(t||0)*.03,r=24+Math.sin((t||0)*.15+i)*8;
   const px=Math.cos(a)*r,py=Math.sin(a)*r*.72;c.fillStyle=i%2?"#fff3a8":col;c.globalAlpha=.9;
   c.beginPath();c.moveTo(px,py-8);c.lineTo(px+2.6,py-2.6);c.lineTo(px+8,py);c.lineTo(px+2.6,py+2.6);
   c.lineTo(px,py+8);c.lineTo(px-2.6,py+2.6);c.lineTo(px-8,py);c.lineTo(px-2.6,py-2.6);c.closePath();c.fill();}}
 else{c.strokeStyle=col;c.lineWidth=4;c.globalAlpha=.9;
  c.beginPath();c.ellipse(0,0,42,15,Math.sin((t||0)*.05)*.25,0,7);c.stroke();
  c.strokeStyle="#ffffff";c.lineWidth=2;
  c.beginPath();c.ellipse(0,0,32,11,-Math.sin((t||0)*.05)*.25,0,7);c.stroke();}
 c.restore();
}

function makeGameSpritesV2(){
 const chars={};V2DATA.chars.forEach(ch=>chars[ch.id]=ch);
 return{version:2,id:V2DATA.id,kind:V2DATA.kind,theme:V2DATA.theme,
  characters:V2DATA.chars,emotions:V2_EMOTIONS.slice(),emotionNames:Object.assign({},V2_EMOTION_KO),
  chapters:V2DATA.chapters,fxKinds:V2_FX_KINDS.slice(),
  palette:{accent:V2DATA.accent,accent2:V2DATA.accent2},
  drawPortrait(c,x,y,w,h,charId,emo,opts){drawPortraitV2(c,x,y,w,h,chars[charId]||V2DATA.chars[0],emo,opts);},
  drawHero(c,x,y,s,opts){drawHeroV2(c,x,y,s,opts);},
  drawMonster(c,x,y,s,opts){drawMonsterV2(c,x,y,s,opts);},
  drawBoss(c,x,y,s,opts){drawBossV2(c,x,y,s,opts);},
  drawBackground(c,w,h,chap,scroll,opts){drawBackgroundV2(c,w,h,chap,scroll,opts);},
  drawFX(c,kind,x,y,s,t,col){drawFXV2(c,kind,x,y,s,t,col);}};
}
if(typeof window!=="undefined"){window.GameSpritesV2=makeGameSpritesV2();window.__V2_THEME=V2DATA.theme;}
if(typeof module!=="undefined"&&module.exports){module.exports=makeGameSpritesV2();}
