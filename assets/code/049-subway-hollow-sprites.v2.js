"use strict";
/* 049-subway-hollow V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종, tint/filter 옵션 지원. 화풍: 흐린 로파이 지하철 타일 × 형광등 플리커 */
const V2_THEME={"kind": "subway", "accent": "#9fe8c0", "accent2": "#ffe9a8", "seal": "駅"};
const V2_CHARS=[{"id": "seoyeon", "name": "윤서연", "role": "막차를 놓친 승객 · 주인공", "skin": "#f2c49b", "hair": "#2b2118", "hairStyle": "long", "cloth": "#37503f", "trim": "#9fe8c0", "eye": "#2c2118", "bg1": "#16211c", "bg2": "#0a1210", "accessory": "scarf"}, {"id": "stationmaster", "name": "역무원 할아버지", "role": "등불을 든 안내자", "skin": "#e0b48c", "hair": "#c9c9c9", "hairStyle": "slick", "cloth": "#24352d", "trim": "#ffe9a8", "eye": "#33261a", "bg1": "#2a3d33", "bg2": "#101a15", "accessory": "cap"}, {"id": "redcap", "name": "빨간 모자 여자", "role": "승강장의 괴담", "skin": "#e8e4da", "hair": "#14101c", "hairStyle": "long", "cloth": "#3a3f4a", "trim": "#c62f3b", "eye": "#14101c", "bg1": "#2a2f3a", "bg2": "#0d0f14", "accessory": "cap"}, {"id": "announcer", "name": "안내방송", "role": "끝나지 않는 목소리", "skin": "#d8e4dc", "hair": "#4a6a5a", "hairStyle": "bun", "cloth": "#16211c", "trim": "#9fe8c0", "eye": "#16211c", "bg1": "#24352d", "bg2": "#0a1210", "accessory": "headset"}, {"id": "child", "name": "창백한 아이", "role": "환승 통로의 아이", "skin": "#eef0ea", "hair": "#20242c", "hairStyle": "bob", "cloth": "#5a6a7a", "trim": "#caf0f8", "eye": "#20242c", "bg1": "#33424f", "bg2": "#121a21", "accessory": "badge"}, {"id": "umbrellaman", "name": "우산 든 남자", "role": "비 오는 날의 승객", "skin": "#d8c8b8", "hair": "#33261a", "hairStyle": "slick", "cloth": "#2b3242", "trim": "#7fb8cf", "eye": "#241a12", "bg1": "#2e3d4f", "bg2": "#10161f", "accessory": "glasses"}, {"id": "driver", "name": "마지막 열차 기관사", "role": "종착역의 주인", "skin": "#e8d8c8", "hair": "#14101f", "hairStyle": "slick", "cloth": "#1c2436", "trim": "#ffd23f", "eye": "#14101f", "bg1": "#2a2036", "bg2": "#120d16", "accessory": "cap"}];
const V2_CHAPTERS=[{"name": "2호선 터널", "sky": ["#0a1210", "#16211c"], "ground": "#24352d"}, {"name": "침수 승강장", "sky": ["#08141c", "#10242e"], "ground": "#1b323e"}, {"name": "차량기지", "sky": ["#120d16", "#1e1626"], "ground": "#2a2036"}];
const V2_EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const V2_EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
function v2Shade(hex,f){if(!hex||hex[0]!=="#")return hex||"#888";const n=parseInt(hex.slice(1),16);
 let r=(n>>16)&255,g=(n>>8)&255,b=n&255;
 r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));
 return "rgb("+r+","+g+","+b+")";}
function v2RR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function v2Glow(c,x,y,r,col,a){const g=c.createRadialGradient(x,y,0,x,y,r);
 g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");c.save();c.globalAlpha=a==null?.55:a;
 c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.restore();}
function v2Tint(c,x,y,w,h,tint){if(!tint)return;c.save();c.globalCompositeOperation="overlay";
 c.globalAlpha=.45;c.fillStyle=tint;c.fillRect(x,y,w,h);c.restore();}

function drawPortraitV2(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};emo=V2_EMOTIONS.indexOf(emo)>=0?emo:"neutral";
 c.save();v2RR(c,x,y,w,h,Math.min(18,w*.08));c.clip();
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const bg=c.createLinearGradient(x,y,x,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2,cy=y+h*.46,R=Math.min(w,h)*.40;
 v2Glow(c,cx,cy,R*1.3,"rgba(255,255,255,.9)",.35);
 c.strokeStyle=ch.trim;c.globalAlpha=.55;c.lineWidth=Math.max(2,w*.012);
 c.beginPath();c.arc(cx,cy,R*1.02,0,7);c.stroke();
 c.beginPath();c.arc(cx,cy,R*1.14,0,7);c.globalAlpha=.25;c.stroke();c.globalAlpha=1;
 // 테마 배경 모티프
 c.fillStyle="rgba(255,255,255,.18)";c.strokeStyle="rgba(255,255,255,.22)";
 for(let i=0;i<30;i++){const px=x+((i*73+((i*i)%37))%100)/100*w,py=y+((i*41+((i*7)%29))%100)/100*h;
  if(V2_THEME.kind==="kaiju"){c.save();c.translate(px,py);c.rotate(i);c.fillRect(-7,-1,14,2);c.restore();}
  else if(V2_THEME.kind==="subway"){c.fillRect(px,py,10,3);}
  else{c.beginPath();c.arc(px,py,1.6+(i%3),0,7);c.fill();}}
 const u=w/200,bob=opts.bob?Math.sin(opts.bob)*2.2*u:0;
 const fx=cx,fy=y+h*.44+bob,fr=w*.205;
 const tilt=emo==="sad"?.06:emo==="angry"?-.04:emo==="surprised"?.03:0;
 // 몸통
 c.fillStyle=ch.cloth;c.beginPath();
 c.moveTo(cx-w*.47,y+h);c.quadraticCurveTo(cx-w*.45,y+h*.73,cx-w*.20,y+h*.69);
 c.lineTo(cx+w*.20,y+h*.69);c.quadraticCurveTo(cx+w*.45,y+h*.73,cx+w*.47,y+h);c.closePath();c.fill();
 c.fillStyle=v2Shade(ch.cloth,.7);c.beginPath();c.moveTo(cx,y+h*.69);c.lineTo(cx+w*.20,y+h*.69);
 c.quadraticCurveTo(cx+w*.45,y+h*.73,cx+w*.47,y+h);c.lineTo(cx,y+h);c.closePath();c.fill();
 c.fillStyle=ch.trim;c.beginPath();c.moveTo(cx-w*.13,y+h*.685);c.lineTo(cx,y+h*.86);
 c.lineTo(cx+w*.13,y+h*.685);c.lineTo(cx+w*.07,y+h*.685);c.lineTo(cx,y+h*.795);
 c.lineTo(cx-w*.07,y+h*.685);c.closePath();c.fill();
 c.strokeStyle=v2Shade(ch.trim,.8);c.lineWidth=2.4*u;
 c.beginPath();c.moveTo(cx-w*.30,y+h*.80);c.lineTo(cx-w*.30,y+h);c.moveTo(cx+w*.30,y+h*.80);c.lineTo(cx+w*.30,y+h);c.stroke();
 // 목·얼굴
 c.fillStyle=v2Shade(ch.skin,.88);c.fillRect(cx-fr*.28,fy+fr*.72,fr*.56,fr*.5);
 c.save();c.translate(fx,fy);c.rotate(tilt);c.translate(-fx,-fy);
 c.fillStyle=ch.skin;c.beginPath();c.ellipse(fx,fy,fr*.86,fr,0,0,7);c.fill();
 c.fillStyle=v2Shade(ch.skin,.9);c.beginPath();c.ellipse(fx+fr*.42,fy+fr*.12,fr*.45,fr*.82,0,-1.2,1.2);c.fill();
 // 귀
 c.fillStyle=ch.skin;[-1,1].forEach(s=>{c.beginPath();c.ellipse(fx+s*fr*.86,fy+fr*.08,fr*.14,fr*.2,0,0,7);c.fill();});
 // 머리카락 스타일
 c.fillStyle=ch.hair;const hs=ch.hairStyle;
 if(hs==="long"||hs==="twin"){c.beginPath();c.ellipse(fx,fy-fr*.18,fr*1.02,fr*1.12,0,Math.PI,0);
  c.lineTo(fx+fr*1.02,fy+fr*1.55);c.quadraticCurveTo(fx+fr*.6,fy+fr*1.2,fx+fr*.78,fy+fr*.4);
  c.lineTo(fx-fr*.78,fy+fr*.4);c.quadraticCurveTo(fx-fr*.6,fy+fr*1.2,fx-fr*1.02,fy+fr*1.55);c.closePath();c.fill();
  if(hs==="twin")[-1,1].forEach(s=>{c.beginPath();c.ellipse(fx+s*fr*1.05,fy+fr*.55,fr*.34,fr*.85,s*.25,0,7);c.fill();});}
 c.beginPath();
 if(hs==="spiky"){c.moveTo(fx-fr*.92,fy-fr*.25);
  for(let i=0;i<=6;i++){const a=Math.PI-(i/6)*Math.PI,rr=fr*(i%2?1.02:1.32);
   c.lineTo(fx+Math.cos(a)*rr*.92,fy-fr*.28-Math.sin(a)*rr*.72);}
  c.lineTo(fx+fr*.92,fy-fr*.25);c.quadraticCurveTo(fx+fr*.4,fy-fr*.62,fx,fy-fr*.42);
  c.quadraticCurveTo(fx-fr*.4,fy-fr*.62,fx-fr*.92,fy-fr*.25);}
 else if(hs==="slick"){c.ellipse(fx,fy-fr*.42,fr*.92,fr*.62,0,Math.PI,0);
  c.quadraticCurveTo(fx+fr*.3,fy-fr*.78,fx-fr*.92,fy-fr*.42);}
 else if(hs==="bun"){c.ellipse(fx,fy-fr*.45,fr*.9,fr*.6,0,Math.PI,0);
  c.quadraticCurveTo(fx,fy-fr*.72,fx-fr*.9,fy-fr*.45);
  c.moveTo(fx+fr*.62,fy-fr*1.18);c.arc(fx+fr*.35,fy-fr*1.18,fr*.27,0,7);}
 else if(hs==="mohawk"){c.moveTo(fx-fr*.3,fy-fr*.5);
  for(let i=0;i<5;i++)c.lineTo(fx-fr*.3+i*fr*.15,fy-fr*(1.25-(i%2)*.3));
  c.lineTo(fx+fr*.3,fy-fr*.5);c.quadraticCurveTo(fx,fy-fr*.72,fx-fr*.3,fy-fr*.5);}
 else{c.ellipse(fx,fy-fr*.4,fr*.94,fr*.66,0,Math.PI,0);
  c.quadraticCurveTo(fx+fr*.45,fy-fr*.55,fx+fr*.1,fy-fr*.38);
  c.quadraticCurveTo(fx-fr*.35,fy-fr*.6,fx-fr*.94,fy-fr*.4);}
 c.closePath();c.fill();
 c.fillStyle="rgba(255,255,255,.20)";c.beginPath();
 c.ellipse(fx-fr*.32,fy-fr*.72,fr*.42,fr*.16,-.5,0,7);c.fill();
 // 액세서리
 const acc=ch.accessory;
 if(acc==="cap"||acc==="hood"){c.fillStyle=ch.trim;c.beginPath();
  c.ellipse(fx,fy-fr*.52,fr*.98,fr*.6,0,Math.PI,0);c.closePath();c.fill();
  if(acc==="cap"){c.fillStyle=v2Shade(ch.trim,.75);c.beginPath();
   c.ellipse(fx+fr*.55,fy-fr*.5,fr*.62,fr*.16,.12,0,7);c.fill();}
  else{c.strokeStyle=v2Shade(ch.trim,.7);c.lineWidth=fr*.16;c.beginPath();
   c.ellipse(fx,fy-fr*.1,fr*.95,fr*1.02,0,Math.PI*.95,Math.PI*2.05);c.stroke();}}
 if(acc==="crown"||acc==="horns"){c.fillStyle=acc==="crown"?"#ffd23f":v2Shade(ch.hair,.6);
  [-1,0,1].forEach(i=>{c.beginPath();const bx=fx+i*fr*.5;
   c.moveTo(bx-fr*.2,fy-fr*.95);c.lineTo(bx,fy-fr*1.42);c.lineTo(bx+fr*.2,fy-fr*.95);c.closePath();c.fill();});
  if(acc==="crown"){c.fillStyle="#e63946";c.beginPath();c.arc(fx,fy-fr*1.05,fr*.1,0,7);c.fill();}}
 if(acc==="goggles"||acc==="glasses"){c.strokeStyle="#20242c";c.lineWidth=3*u;
  [-1,1].forEach(s=>{c.beginPath();c.arc(fx+s*fr*.36,fy-fr*.02,fr*.27,0,7);c.stroke();
   c.fillStyle="rgba(160,220,255,.28)";c.fill();});
  c.beginPath();c.moveTo(fx-fr*.09,fy-fr*.05);c.lineTo(fx+fr*.09,fy-fr*.05);c.stroke();}
 if(acc==="mask"){c.fillStyle="rgba(20,16,28,.88)";v2RR(c,fx-fr*.78,fy-fr*.34,fr*1.56,fr*.5,fr*.2);c.fill();
  c.fillStyle=ch.trim;[-1,1].forEach(s=>{c.beginPath();c.ellipse(fx+s*fr*.36,fy-fr*.09,fr*.17,fr*.09,0,0,7);c.fill();});}
 if(acc==="earring"){c.fillStyle=ch.trim;c.beginPath();c.arc(fx-fr*.9,fy+fr*.34,fr*.09,0,7);c.fill();}
 if(acc==="scarf"||acc==="muffler"){c.fillStyle=ch.trim;v2RR(c,cx-fr*1.05,y+h*.665,fr*2.1,fr*.42,fr*.2);c.fill();
  c.fillStyle=v2Shade(ch.trim,.78);v2RR(c,cx+fr*.45,y+h*.70,fr*.42,fr*1.05,fr*.12);c.fill();}
 if(acc==="chain"||acc==="badge"){c.strokeStyle="#e8c85a";c.lineWidth=3*u;c.beginPath();
  c.arc(cx,y+h*.66,fr*.62,.25,Math.PI-.25);c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(cx,y+h*.66+fr*.62,fr*.16,0,7);c.fill();}
 if(acc==="headset"){c.strokeStyle="#20242c";c.lineWidth=fr*.13;c.beginPath();
  c.ellipse(fx,fy-fr*.12,fr*.96,fr*.98,0,Math.PI,0);c.stroke();
  c.fillStyle=ch.trim;[-1,1].forEach(s=>{v2RR(c,fx+s*fr*.96-fr*.13,fy-fr*.18,fr*.26,fr*.5,fr*.1);c.fill();});
  c.strokeStyle="#20242c";c.lineWidth=2.6*u;c.beginPath();c.moveTo(fx+fr*.9,fy+fr*.3);
  c.quadraticCurveTo(fx+fr*.75,fy+fr*.62,fx+fr*.38,fy+fr*.6);c.stroke();}
 // 눈썹·눈 (감정)
 const ey=fy-fr*.02,ex=fr*.36;
 c.strokeStyle=v2Shade(ch.hair,.75);c.lineWidth=Math.max(2,fr*.075);c.lineCap="round";
 const browY={neutral:-.34,smile:-.38,angry:-.30,sad:-.30,surprised:-.48,determined:-.32,hurt:-.28}[emo];
 [-1,1].forEach(s=>{c.beginPath();
  let y1=fy+browY*fr,y2=y1;
  if(emo==="angry"||emo==="determined"){y1+=fr*.10;y2-=fr*.06;}
  if(emo==="sad"||emo==="hurt"){y1-=fr*.08;y2+=fr*.05;}
  c.moveTo(fx+s*ex-fr*.2,s>0?y2:y1);c.lineTo(fx+s*ex+fr*.2,s>0?y1:y2);c.stroke();});
 [-1,1].forEach(s=>{const px=fx+s*ex;
  if(emo==="smile"||emo==="hurt"){c.strokeStyle="#2a1c14";c.lineWidth=Math.max(2.4,fr*.09);
   c.beginPath();if(emo==="smile")c.arc(px,ey+fr*.05,fr*.17,Math.PI*1.12,Math.PI*1.88);
   else{c.moveTo(px-fr*.15,ey-fr*.12);c.lineTo(px+fr*.15,ey+fr*.12);
    c.moveTo(px+fr*.15,ey-fr*.12);c.lineTo(px-fr*.15,ey+fr*.12);}c.stroke();return;}
  const er=emo==="surprised"?fr*.20:fr*.165;
  c.fillStyle="#fff";c.beginPath();c.ellipse(px,ey,er,er*1.22,0,0,7);c.fill();
  c.fillStyle=ch.eye;c.beginPath();c.arc(px,ey+fr*.02,er*.62,0,7);c.fill();
  c.fillStyle="#14100c";c.beginPath();c.arc(px,ey+fr*.02,er*.34,0,7);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(px-er*.22,ey-er*.28,er*.2,0,7);c.fill();
  c.strokeStyle="#2a1c14";c.lineWidth=Math.max(1.8,fr*.06);c.beginPath();
  c.ellipse(px,ey,er,er*1.22,0,Math.PI*1.05,Math.PI*1.95);c.stroke();});
 // 코·볼·입
 c.strokeStyle=v2Shade(ch.skin,.72);c.lineWidth=2*u;c.beginPath();
 c.moveTo(fx+fr*.04,fy+fr*.16);c.lineTo(fx-fr*.03,fy+fr*.34);c.stroke();
 c.fillStyle="rgba(255,120,130,.34)";[-1,1].forEach(s=>{c.beginPath();
  c.ellipse(fx+s*fr*.56,fy+fr*.34,fr*.19,fr*.1,0,0,7);c.fill();});
 const my=fy+fr*.58;c.strokeStyle="#8a4a3a";c.fillStyle="#7a3528";c.lineWidth=Math.max(2.4,fr*.085);
 c.beginPath();
 if(emo==="smile"){c.arc(fx,my-fr*.08,fr*.3,Math.PI*.12,Math.PI*.88);c.stroke();
  c.fillStyle="rgba(255,255,255,.9)";c.fillRect(fx-fr*.2,my+fr*.02,fr*.4,fr*.09);}
 else if(emo==="angry"||emo==="determined"){c.moveTo(fx-fr*.24,my+fr*.06);
  c.quadraticCurveTo(fx,my-fr*.1,fx+fr*.24,my+fr*.06);c.stroke();
  if(emo==="angry"){c.fillStyle="#fff";c.fillRect(fx-fr*.18,my-fr*.02,fr*.36,fr*.1);}}
 else if(emo==="sad"||emo==="hurt"){c.arc(fx,my+fr*.3,fr*.26,Math.PI*1.18,Math.PI*1.82);c.stroke();}
 else if(emo==="surprised"){c.ellipse(fx,my+fr*.08,fr*.16,fr*.22,0,0,7);c.fill();}
 else{c.moveTo(fx-fr*.2,my);c.quadraticCurveTo(fx,my+fr*.07,fx+fr*.2,my);c.stroke();}
 if(emo==="hurt"||emo==="sad"){c.fillStyle="rgba(140,210,255,.85)";
  c.beginPath();c.ellipse(fx-fr*.5,fy+fr*.3,fr*.07,fr*.13,0,0,7);c.fill();}
 if(emo==="angry"){c.strokeStyle="rgba(230,57,70,.9)";c.lineWidth=3*u;
  c.beginPath();c.moveTo(fx+fr*.68,fy-fr*.62);c.lineTo(fx+fr*.86,fy-fr*.44);
  c.moveTo(fx+fr*.86,fy-fr*.62);c.lineTo(fx+fr*.68,fy-fr*.44);c.stroke();}
 c.restore();
 // 테두리·인장
 c.strokeStyle=ch.trim;c.lineWidth=Math.max(2.5,w*.016);v2RR(c,x+2,y+2,w-4,h-4,Math.min(16,w*.07));c.stroke();
 c.fillStyle=ch.trim;c.beginPath();c.arc(x+w-24*u*2,y+h-24*u*2,17*u*2,0,7);c.fill();
 c.fillStyle="#fff";c.font="900 "+(20*u*2)+"px system-ui";c.textAlign="center";c.textBaseline="middle";
 c.fillText(V2_THEME.seal,x+w-24*u*2,y+h-23*u*2);
 v2Tint(c,x,y,w,h,opts.tint);c.restore();}

function drawHeroV2(c,x,y,s,opts){opts=opts||{};const ch=V2_CHARS[0],t=opts.t||0;
 const run=opts.run?Math.sin(t*.45):0,face=opts.face||1;
 c.save();c.translate(x,y);c.scale(s*face,s);
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 c.fillStyle="rgba(0,0,0,.30)";c.beginPath();c.ellipse(0,2,26,7,0,0,7);c.fill();
 // 잔상용 외곽 글로우
 v2Glow(c,0,-42,52,V2_THEME.accent,.20);
 // 다리·신발
 c.strokeStyle=v2Shade(ch.cloth,.55);c.lineWidth=11;c.lineCap="round";
 c.beginPath();c.moveTo(-6,-34);c.lineTo(-8+run*13,-6);c.moveTo(7,-34);c.lineTo(9-run*13,-6);c.stroke();
 c.fillStyle="#20242c";[-1,1].forEach(sd=>{c.beginPath();
  c.ellipse(sd*8+(sd<0?run:-run)*13,-3,10,5,0,0,7);c.fill();});
 // 몸통
 const grd=c.createLinearGradient(0,-78,0,-30);grd.addColorStop(0,ch.cloth);grd.addColorStop(1,v2Shade(ch.cloth,.65));
 c.fillStyle=grd;v2RR(c,-17,-78,34,48,10);c.fill();
 c.fillStyle=ch.trim;c.fillRect(-17,-46,34,6);
 c.fillStyle="rgba(255,255,255,.85)";c.font="900 15px system-ui";c.textAlign="center";
 c.fillText(V2_THEME.seal,0,-58);
 // 팔 + 도구
 const sw=opts.atk?Math.sin(Math.min(1,opts.atk)*Math.PI):0;
 c.strokeStyle=ch.skin;c.lineWidth=9;
 c.beginPath();c.moveTo(-15,-70);c.lineTo(-26-run*8,-46);c.stroke();
 c.beginPath();c.moveTo(15,-70);c.lineTo(26+sw*16,-52-sw*14);c.stroke();
 c.save();c.translate(28+sw*16,-54-sw*14);c.rotate(-.5-sw*1.1);
 if(V2_THEME.kind==="kaiju"){c.fillStyle="#2b3242";v2RR(c,-4,-7,34,14,4);c.fill();
  c.fillStyle=V2_THEME.accent2;v2RR(c,24,-4,12,8,3);c.fill();
  v2Glow(c,40,0,16,V2_THEME.accent2,.7);}
 else if(V2_THEME.kind==="subway"){c.fillStyle="#2b3242";v2RR(c,-4,-6,24,12,4);c.fill();
  c.fillStyle="#ffe9a8";c.beginPath();c.arc(22,0,7,0,7);c.fill();
  const lg=c.createLinearGradient(24,0,120,0);lg.addColorStop(0,"rgba(255,233,168,.55)");
  lg.addColorStop(1,"rgba(255,233,168,0)");c.fillStyle=lg;c.beginPath();
  c.moveTo(24,-6);c.lineTo(125,-34);c.lineTo(125,34);c.lineTo(24,6);c.closePath();c.fill();}
 else{c.strokeStyle="#6b4a2f";c.lineWidth=4;c.beginPath();c.moveTo(-8,10);
  c.quadraticCurveTo(28,-26,58,-34);c.stroke();
  c.strokeStyle="rgba(255,255,255,.8)";c.lineWidth=1.4;c.beginPath();
  c.moveTo(58,-34);c.lineTo(58,18);c.stroke();
  c.fillStyle=V2_THEME.accent;c.beginPath();c.arc(58,20,4,0,7);c.fill();}
 c.restore();
 // 머리
 c.fillStyle=ch.skin;c.beginPath();c.arc(0,-94,17,0,7);c.fill();
 c.fillStyle=ch.hair;c.beginPath();c.ellipse(0,-102,18,12,0,Math.PI,0);c.closePath();c.fill();
 if(ch.accessory==="cap"||ch.accessory==="hood"){c.fillStyle=ch.trim;c.beginPath();
  c.ellipse(0,-103,19,12,0,Math.PI,0);c.closePath();c.fill();
  c.beginPath();c.ellipse(15,-101,13,4,.1,0,7);c.fill();}
 c.fillStyle="#1c1410";c.beginPath();c.arc(6,-93,2.4,0,7);c.fill();
 c.strokeStyle="#8a4a3a";c.lineWidth=2;c.beginPath();c.arc(5,-86,5,.2,2.4);c.stroke();
 if(ch.accessory==="scarf"||ch.accessory==="muffler"){c.fillStyle=ch.trim;
  v2RR(c,-16,-82,32,9,4);c.fill();
  c.beginPath();c.moveTo(-14,-76);c.quadraticCurveTo(-30-run*6,-62,-24-run*10,-48);
  c.lineTo(-12,-52);c.closePath();c.fill();}
 v2Tint(c,-60,-130,150,140,opts.tint);c.restore();}

function drawMonsterV2(c,x,y,s,opts){opts=opts||{};const t=opts.t||0,idx=opts.index||0,face=opts.face||-1;
 const cols=[V2_THEME.accent,V2_THEME.accent2,"#7b5ea7","#2a9d8f","#e76f51","#4361ee","#9d4edd","#588157","#bc4749"];
 const col=cols[idx%cols.length];
 c.save();c.translate(x,y+Math.sin(t*.09+idx)*3);c.scale(s*face,s);
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 c.fillStyle="rgba(0,0,0,.32)";c.beginPath();c.ellipse(0,3,34,8,0,0,7);c.fill();
 v2Glow(c,0,-46,58,col,.22);
 if(V2_THEME.kind==="kaiju"){
  // 꼬리·등지느러미·몸통
  c.fillStyle=v2Shade(col,.65);c.beginPath();c.moveTo(-24,-30);
  c.quadraticCurveTo(-72,-22,-88+Math.sin(t*.12)*6,-52);c.quadraticCurveTo(-58,-44,-30,-48);c.closePath();c.fill();
  const grd=c.createLinearGradient(0,-110,0,0);grd.addColorStop(0,col);grd.addColorStop(1,v2Shade(col,.55));
  c.fillStyle=grd;c.beginPath();c.ellipse(0,-52,36,54,0,0,7);c.fill();
  c.fillStyle="rgba(255,255,255,.28)";c.beginPath();c.ellipse(10,-44,18,38,0,0,7);c.fill();
  c.fillStyle=V2_THEME.accent2;for(let i=0;i<5;i++){const yy=-102+i*17;
   c.beginPath();c.moveTo(-26,yy);c.lineTo(-46-((i%2)*8),yy+10);c.lineTo(-24,yy+16);c.closePath();c.fill();}
  c.fillStyle=v2Shade(col,.6);[-1,1].forEach(sd=>{c.beginPath();
   c.ellipse(sd*20,-8,13,10,0,0,7);c.fill();
   c.fillStyle="#fff";for(let i=0;i<3;i++){c.beginPath();
    c.moveTo(sd*20-8+i*8,-2);c.lineTo(sd*20-4+i*8,5);c.lineTo(sd*20+i*8,-2);c.fill();}
   c.fillStyle=v2Shade(col,.6);});
  c.strokeStyle=v2Shade(col,.7);c.lineWidth=13;c.lineCap="round";
  c.beginPath();c.moveTo(24,-66);c.lineTo(48,-44+Math.sin(t*.15)*6);c.stroke();
  c.fillStyle="#fff";for(let i=0;i<3;i++){c.beginPath();
   c.moveTo(44+i*6,-40+Math.sin(t*.15)*6);c.lineTo(48+i*6,-30+Math.sin(t*.15)*6);
   c.lineTo(52+i*6,-40+Math.sin(t*.15)*6);c.fill();}
  // 머리·턱·눈·코어
  c.fillStyle=col;c.beginPath();c.ellipse(16,-108,30,24,.12,0,7);c.fill();
  c.fillStyle=v2Shade(col,.7);c.beginPath();c.ellipse(30,-94,22,10,.15,0,7);c.fill();
  c.fillStyle="#fff";for(let i=0;i<6;i++){c.beginPath();
   c.moveTo(12+i*7,-98);c.lineTo(15+i*7,-88);c.lineTo(18+i*7,-98);c.fill();}
  v2Glow(c,24,-112,18,"#ffe45e",.8);c.fillStyle="#ffe45e";
  c.beginPath();c.arc(24,-112,5.5,0,7);c.fill();c.fillStyle="#201408";
  c.beginPath();c.ellipse(25,-112,2,4.6,0,0,7);c.fill();
  const pulse=.75+Math.sin(t*.18)*.25;v2Glow(c,8,-58,30* pulse,V2_THEME.accent2,.75);
  c.fillStyle="#fff";c.beginPath();c.arc(8,-58,10*pulse,0,7);c.fill();
  c.fillStyle=V2_THEME.accent2;c.beginPath();c.arc(8,-58,6.5*pulse,0,7);c.fill();
 }else if(V2_THEME.kind==="subway"){
  const fl=.72+Math.sin(t*.7+idx*2)*.14+(Math.sin(t*2.3+idx)>.93?-.35:0);
  c.globalAlpha=Math.max(.3,fl);
  const grd=c.createLinearGradient(0,-118,0,0);grd.addColorStop(0,"rgba(220,240,230,.92)");
  grd.addColorStop(1,"rgba(140,180,170,0)");
  c.fillStyle=grd;c.beginPath();c.moveTo(-30,0);
  c.quadraticCurveTo(-38,-70,-24,-96);c.quadraticCurveTo(0,-122,24,-96);
  c.quadraticCurveTo(38,-70,30,0);
  for(let i=0;i<5;i++)c.quadraticCurveTo(24-i*12,-12-(i%2)*10,18-i*12,0);
  c.closePath();c.fill();
  c.fillStyle=v2Shade(col,.8);c.globalAlpha=.85;c.beginPath();
  c.ellipse(0,-96,25,27,0,0,7);c.fill();c.globalAlpha=1;
  // 머리카락 베일
  c.fillStyle="rgba(12,14,18,.92)";c.beginPath();c.ellipse(0,-104,27,24,0,Math.PI,0);
  c.lineTo(27,-52);c.quadraticCurveTo(12,-70,8,-88);c.lineTo(-8,-88);
  c.quadraticCurveTo(-12,-70,-27,-52);c.closePath();c.fill();
  v2Glow(c,-9,-94,13,"#b6ffd9",.85);v2Glow(c,9,-94,13,"#b6ffd9",.85);
  c.fillStyle="#0a0f0d";[-1,1].forEach(sd=>{c.beginPath();
   c.ellipse(sd*9,-94,4.6,7.5,0,0,7);c.fill();});
  c.strokeStyle="#0a0f0d";c.lineWidth=3;c.beginPath();
  c.ellipse(0,-76,6,9+Math.sin(t*.2)*2,0,0,7);c.stroke();
  c.strokeStyle="rgba(220,240,230,.8)";c.lineWidth=8;c.lineCap="round";
  c.beginPath();c.moveTo(-24,-64);c.quadraticCurveTo(-44,-48,-40,-26+Math.sin(t*.16)*6);
  c.moveTo(24,-64);c.quadraticCurveTo(44,-48,40,-26-Math.sin(t*.16)*6);c.stroke();
  if(idx%3===0){c.fillStyle="#c62f3b";c.beginPath();c.ellipse(0,-118,28,12,0,Math.PI,0);c.fill();
   c.beginPath();c.ellipse(16,-116,20,5,.1,0,7);c.fill();}
  if(idx%3===1){c.fillStyle="#ffe9a8";v2Glow(c,42,-30,26,"#ffe9a8",.7);
   c.beginPath();c.arc(42,-30,7,0,7);c.fill();}
 }else{
  // 물고기 (얼음 아래 실루엣 + 비늘)
  const wag=Math.sin(t*.22+idx)*.16;c.rotate(wag*.4);
  const grd=c.createLinearGradient(-58,0,58,0);grd.addColorStop(0,v2Shade(col,.6));
  grd.addColorStop(.55,col);grd.addColorStop(1,v2Shade(col,1.18));
  c.fillStyle=grd;c.beginPath();c.moveTo(-56,0);
  c.quadraticCurveTo(-24,-34,24,-26);c.quadraticCurveTo(58,-14,62,0);
  c.quadraticCurveTo(58,16,24,27);c.quadraticCurveTo(-24,34,-56,0);c.fill();
  c.fillStyle=v2Shade(col,.7);c.beginPath();c.moveTo(-50,0);
  c.lineTo(-82,-30+Math.sin(t*.3)*7);c.lineTo(-74,0);c.lineTo(-82,30-Math.sin(t*.3)*7);
  c.closePath();c.fill();
  c.beginPath();c.moveTo(-6,-24);c.quadraticCurveTo(12,-46,30,-24);c.closePath();c.fill();
  c.beginPath();c.moveTo(6,12);c.quadraticCurveTo(24,34,36,14);c.closePath();c.fill();
  c.strokeStyle="rgba(255,255,255,.4)";c.lineWidth=2;
  for(let i=0;i<4;i++)for(let j=0;j<3;j++){c.beginPath();
   c.arc(-26+i*19,-13+j*13,10,-.9,.9);c.stroke();}
  v2Glow(c,40,-7,14,"#fff",.65);c.fillStyle="#fff";
  c.beginPath();c.arc(40,-7,6.5,0,7);c.fill();c.fillStyle="#10222e";
  c.beginPath();c.arc(42,-7,3.4,0,7);c.fill();
  c.strokeStyle=v2Shade(col,.5);c.lineWidth=3;c.beginPath();
  c.arc(52,4,9,.4,2.2);c.stroke();
  c.fillStyle="rgba(255,255,255,.75)";
  for(let i=0;i<4;i++){c.beginPath();
   c.arc(58+((t*1.4+i*17)%36),-16-((t+i*11)%30),2.4+(i%2)*1.6,0,7);c.fill();}
 }
 v2Tint(c,-95,-140,190,150,opts.tint);c.restore();}

function drawBossV2(c,x,y,s,opts){opts=opts||{};
 drawMonsterV2(c,x,y,s*1.45,Object.assign({},opts,{index:(opts.index==null?8:opts.index)}));
 c.save();c.translate(x,y);c.scale(s,s);
 v2Glow(c,0,-150,70,V2_THEME.accent,.30);
 c.strokeStyle=V2_THEME.accent2;c.lineWidth=3;c.globalAlpha=.75;
 c.beginPath();c.arc(0,-86,86,0,7);c.stroke();c.globalAlpha=.35;
 c.beginPath();c.arc(0,-86,96,(opts.t||0)*.02,(opts.t||0)*.02+4.4);c.stroke();c.restore();}

function drawBackgroundV2(c,W,H,chap,t,opts){opts=opts||{};
 const ch=V2_CHAPTERS[Math.max(0,Math.min(V2_CHAPTERS.length-1,chap|0))];
 c.save();if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,ch.sky[0]);sky.addColorStop(1,ch.sky[1]);
 c.fillStyle=sky;c.fillRect(0,0,W,H);
 const par=(f)=>-((t*f)%(W+240));
 if(V2_THEME.kind==="kaiju"){
  v2Glow(c,W*.78,H*.16,120,"#fff3b0",.55);
  c.fillStyle="#fff3b0";c.beginPath();c.arc(W*.78,H*.16,34,0,7);c.fill();
  // 망점 하늘
  c.fillStyle="rgba(255,255,255,.20)";
  for(let i=0;i<70;i++){c.beginPath();c.arc((i*47)%W,(i*29)%(H*.5),2.2,0,7);c.fill();}
  // 패럴랙스 3층 미니어처 도시
  [[.06,.52,"rgba(30,34,64,.55)",90],[.14,.62,"rgba(22,26,52,.78)",130],[.28,.74,"#141830",180]].forEach((L,li)=>{
   c.fillStyle=L[2];const base=H*L[1]+L[3]*.4;
   for(let i=-1;i<9;i++){const bw=54+((i*37+li*53)%46),bh=L[3]*(.55+((i*29+li*17)%50)/70);
    const bx=i*105+par(L[0])*.35+((i*13)%20);
    c.fillRect(bx,base-bh,bw,bh);
    if(li===2){c.fillStyle="rgba(255,214,90,.9)";
     for(let wy=0;wy<5;wy++)for(let wx=0;wx<3;wx++)
      if((wx*7+wy*3+i)%3)c.fillRect(bx+8+wx*16,base-bh+12+wy*24,8,11);
     c.fillStyle=L[2];}}});
  c.fillStyle=ch.ground;c.fillRect(0,H*.82,W,H*.18);
  c.fillStyle="rgba(255,255,255,.16)";for(let i=0;i<10;i++)
   c.fillRect(((i*97-t*.6)%(W+80)+W+80)%(W+80)-40,H*.9,46,6);
  // 효과선
  c.strokeStyle="rgba(255,255,255,.14)";c.lineWidth=2;
  for(let i=0;i<14;i++){const a=i/14*Math.PI*2;c.beginPath();
   c.moveTo(W/2+Math.cos(a)*W*.42,H*.42+Math.sin(a)*H*.3);
   c.lineTo(W/2+Math.cos(a)*W*.62,H*.42+Math.sin(a)*H*.44);c.stroke();}
 }else if(V2_THEME.kind==="subway"){
  // 타일 벽
  c.fillStyle=ch.ground;c.fillRect(0,0,W,H);
  const off=-((t*.5)%64);
  c.strokeStyle="rgba(0,0,0,.38)";c.lineWidth=2;
  for(let yy=0;yy<H*.72;yy+=42){c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();}
  for(let xx=off;xx<W;xx+=64){c.beginPath();c.moveTo(xx,0);c.lineTo(xx,H*.72);c.stroke();}
  c.fillStyle="rgba(159,232,192,.10)";c.fillRect(0,H*.30,W,H*.07);
  // 광고판·노선도·전광판
  for(let i=0;i<3;i++){const bx=((i*340-t*.5)%(W+360)+W+360)%(W+360)-180;
   c.fillStyle="#0c1211";v2RR(c,bx,H*.10,150,86,6);c.fill();
   c.strokeStyle=V2_THEME.accent;c.lineWidth=2;c.stroke();
   c.fillStyle=V2_THEME.accent;c.font="900 17px system-ui";c.textAlign="center";
   c.fillText(["막차 안내","환승 통로","종착역"][i],bx+75,H*.10+36);
   c.fillStyle="rgba(255,255,255,.65)";c.font="700 12px system-ui";
   c.fillText(["다음 열차 없음","뒤를 보지 마세요","내리실 문은 없습니다"][i],bx+75,H*.10+60);}
  // 기둥 패럴랙스
  c.fillStyle="rgba(6,10,10,.85)";
  for(let i=-1;i<5;i++){const bx=i*210+par(.9)*.5;c.fillRect(bx,0,44,H*.78);
   c.fillStyle="rgba(159,232,192,.16)";c.fillRect(bx+4,0,5,H*.78);c.fillStyle="rgba(6,10,10,.85)";}
  // 형광등
  for(let i=0;i<4;i++){const bx=i*(W/3.4)+40,fl=Math.sin(t*2+i*7)>.86?.25:1;
   v2Glow(c,bx,26,90,"#c8ffe2",.32*fl);c.fillStyle="rgba(220,255,240,"+fl+")";
   v2RR(c,bx-52,16,104,9,4);c.fill();}
  // 승강장·레일
  c.fillStyle="#11181a";c.fillRect(0,H*.72,W,H*.28);
  c.fillStyle="#d8b93a";for(let i=0;i<16;i++)
   c.fillRect(((i*64-t*1.2)%(W+64)+W+64)%(W+64)-32,H*.735,34,7);
  c.fillStyle="#050708";c.fillRect(0,H*.84,W,H*.16);
  c.strokeStyle="#8fa5a0";c.lineWidth=4;c.beginPath();
  c.moveTo(0,H*.875);c.lineTo(W,H*.875);c.moveTo(0,H*.945);c.lineTo(W,H*.945);c.stroke();
  c.fillStyle="#2a2018";for(let i=0;i<14;i++)
   c.fillRect(((i*72-t*1.6)%(W+72)+W+72)%(W+72)-36,H*.855,40,H*.11);
 }else{
  // 오로라
  for(let band=0;band<3;band++){c.beginPath();
   for(let xx=0;xx<=W;xx+=16){const yy=H*(.10+band*.07)+Math.sin(xx*.012+t*.02+band*2)*22;
    xx===0?c.moveTo(xx,yy):c.lineTo(xx,yy);}
   c.strokeStyle=["rgba(110,255,190,.5)","rgba(120,200,255,.42)","rgba(200,140,255,.34)"][band];
   c.lineWidth=17-band*4;c.lineCap="round";c.stroke();}
  c.fillStyle="rgba(255,255,255,.9)";
  for(let i=0;i<80;i++){c.globalAlpha=.35+((i*13)%60)/100;c.beginPath();
   c.arc((i*61)%W,(i*37)%(H*.45),1.5+(i%3)*.7,0,7);c.fill();}
  c.globalAlpha=1;v2Glow(c,W*.16,H*.14,90,"#eaf6ff",.6);
  c.fillStyle="#f4fbff";c.beginPath();c.arc(W*.16,H*.14,25,0,7);c.fill();
  c.fillStyle=ch.sky[0];c.beginPath();c.arc(W*.16+11,H*.14-6,21,0,7);c.fill();
  // 설산 패럴랙스 + 소나무
  [[.05,.56,"rgba(120,160,190,.55)",150],[.12,.66,"rgba(84,124,158,.8)",200]].forEach((L,li)=>{
   c.fillStyle=L[2];c.beginPath();c.moveTo(-40,H*L[1]+90);
   for(let i=0;i<=8;i++){const bx=i*(W/6)+par(L[0])*.3;
    c.lineTo(bx,H*L[1]-((i*53+li*31)%90));c.lineTo(bx+W/12,H*L[1]+70);}
   c.lineTo(W+40,H);c.lineTo(-40,H);c.closePath();c.fill();
   c.fillStyle="rgba(255,255,255,.85)";
   for(let i=0;i<8;i++){const bx=i*(W/6)+par(L[0])*.3,by=H*L[1]-((i*53+li*31)%90);
    c.beginPath();c.moveTo(bx-17,by+20);c.lineTo(bx,by);c.lineTo(bx+17,by+20);
    c.lineTo(bx+6,by+14);c.lineTo(bx,by+22);c.lineTo(bx-6,by+14);c.closePath();c.fill();}});
  c.fillStyle="#1d3d33";
  for(let i=0;i<12;i++){const bx=((i*97-t*.35)%(W+90)+W+90)%(W+90)-45,by=H*.70+((i*29)%26),s=.7+((i*17)%40)/60;
   for(let k=0;k<3;k++){c.beginPath();c.moveTo(bx-17*s+k*3*s,by-k*17*s);
    c.lineTo(bx,by-30*s-k*17*s);c.lineTo(bx+17*s-k*3*s,by-k*17*s);c.closePath();c.fill();}
   c.fillStyle="#4a3421";c.fillRect(bx-3*s,by,6*s,12*s);c.fillStyle="#1d3d33";}
  // 얼음 호수
  const ice=c.createLinearGradient(0,H*.72,0,H);ice.addColorStop(0,"#dceef6");ice.addColorStop(1,ch.ground);
  c.fillStyle=ice;c.fillRect(0,H*.72,W,H*.28);
  c.strokeStyle="rgba(255,255,255,.75)";c.lineWidth=2;
  for(let i=0;i<9;i++){c.beginPath();const bx=(i*113)%W,by=H*.76+((i*41)%(H*.18));
   c.moveTo(bx,by);c.lineTo(bx+42,by+9);c.lineTo(bx+70,by-4);c.stroke();}
  // 눈
  c.fillStyle="rgba(255,255,255,.92)";
  for(let i=0;i<70;i++){const sx=((i*71+t*(.6+(i%4)*.25))%(W+20))-10,
    sy=((i*97+t*(1.1+(i%5)*.35))%(H+20))-10;
   c.beginPath();c.arc(sx,sy,1.6+(i%3),0,7);c.fill();}
 }
 v2Tint(c,0,0,W,H,opts.tint);c.restore();}

const V2_FX=["burst","ring","spark","heart","star","slash"];
function drawFXV2(c,kind,x,y,s,t,opts){opts=opts||{};c.save();c.translate(x,y);c.scale(s,s);
 if(opts.filter){try{c.filter=opts.filter;}catch(e){}}
 const p=((t||0)%60)/60,col=opts.color||V2_THEME.accent;
 if(kind==="ring"){c.strokeStyle=col;c.globalAlpha=1-p;c.lineWidth=5;
  c.beginPath();c.arc(0,0,12+p*44,0,7);c.stroke();
  c.globalAlpha=(1-p)*.6;c.beginPath();c.arc(0,0,6+p*28,0,7);c.stroke();}
 else if(kind==="heart"){const sc=1+Math.sin((t||0)*.25)*.14;c.scale(sc,sc);
  c.fillStyle="#ff5d7e";c.beginPath();c.moveTo(0,20);
  c.bezierCurveTo(-34,-2,-20,-30,0,-14);c.bezierCurveTo(20,-30,34,-2,0,20);c.fill();
  c.fillStyle="rgba(255,255,255,.55)";c.beginPath();c.ellipse(-9,-12,7,4,-.6,0,7);c.fill();}
 else if(kind==="star"){c.rotate((t||0)*.05);c.fillStyle="#ffd23f";c.beginPath();
  for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?13:30;
   const px=Math.cos(a)*r,py=Math.sin(a)*r;i?c.lineTo(px,py):c.moveTo(px,py);}
  c.closePath();c.fill();c.strokeStyle="#e09f1f";c.lineWidth=3;c.stroke();}
 else if(kind==="slash"){c.rotate(-.7+p*.5);c.strokeStyle="#fff";c.lineCap="round";
  c.globalAlpha=1-p*.7;c.lineWidth=9;c.beginPath();c.arc(0,0,34,-.9,.9);c.stroke();
  c.strokeStyle=col;c.lineWidth=4;c.beginPath();c.arc(0,0,42,-.8,.8);c.stroke();}
 else if(kind==="spark"){c.fillStyle=col;
  for(let i=0;i<10;i++){const a=i/10*Math.PI*2+(t||0)*.04,r=14+p*34;
   c.save();c.translate(Math.cos(a)*r,Math.sin(a)*r);c.rotate(a);
   c.globalAlpha=1-p;c.fillRect(-7,-2,14,4);c.restore();}}
 else{v2Glow(c,0,0,52,col,.8*(1-p));c.fillStyle="#fff";
  c.beginPath();c.arc(0,0,15*(1-p*.5),0,7);c.fill();
  c.strokeStyle=col;c.lineWidth=5;c.lineCap="round";
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,r1=18+p*16,r2=r1+18*(1-p);
   c.globalAlpha=1-p;c.beginPath();c.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);
   c.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);c.stroke();}}
 v2Tint(c,-60,-60,120,120,opts.tint);c.restore();}

function makeGameSpritesV2(){
 const byId={};V2_CHARS.forEach(ch=>byId[ch.id]=ch);
 return {theme:V2_THEME,characters:V2_CHARS,chapters:V2_CHAPTERS,
  emotions:V2_EMOTIONS,emotionNames:V2_EMOTION_KO,fxKinds:V2_FX,
  drawPortrait:function(c,x,y,w,h,charId,emo,opts){
   drawPortraitV2(c,x,y,w,h,byId[charId]||V2_CHARS[0],emo,opts);},
  drawHero:drawHeroV2,drawMonster:drawMonsterV2,drawBoss:drawBossV2,
  drawBackground:drawBackgroundV2,drawFX:drawFXV2};}
if(typeof window!=="undefined")window.GameSpritesV2=makeGameSpritesV2();

