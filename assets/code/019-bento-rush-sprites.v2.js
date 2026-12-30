/* 019-bento-rush v2 — 스프라이트 추출본 (게임 파일과 동일 코드)
   window.GameSprites: 초상화(6인×감정7종×화풍)/재료 15종
   사용법: window.__pointCtx = canvas.getContext('2d') 설정 후 로드하거나
   GameSprites.setCtx(ctx) 호출. GameSprites.tick(t)로 애니메이션 시간 전달. */
(function(){
'use strict';
let ctx=(typeof window!=='undefined'&&window.__pointCtx)||null;
const G={t:0};
const clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
const rand=(a,b)=>a+Math.random()*(b-a),choice=a=>a[Math.floor(Math.random()*a.length)];
function rr(x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function ell(x,y,rx,ry){ctx.beginPath();ctx.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),0,0,TAU);}
function lg(x0,y0,x1,y1,stops){const g=ctx.createLinearGradient(x0,y0,x1,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function rg(x,y,r,stops){const g=ctx.createRadialGradient(x,y,0,x,y,Math.max(1,r));stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function txt(s,x,y,size,color,align,weight){ctx.fillStyle=color||'#fff';ctx.font=(weight||700)+' '+size+'px "Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif';ctx.textAlign=align||'center';ctx.textBaseline='middle';ctx.fillText(s,x,y);}
const CFG={"num": "019", "gid": "019-bento-rush", "title": "벤또 러시", "subtitle": "BENTO RUSH v2 · 3레인 슬라이스 액션", "saveV2": "point.019.bento-rush.v2", "saveV1": ["point.019.bento-rush.v1", "point.019.bento_rush.v1"], "accent": "#f97316", "accent2": "#c2410c", "styleKind": ["halftone", "sticker"], "styleNames": ["신문 하프톤", "도시락 스티커", "회상"], "paperName": "하루 벤또 신문", "codexTitle": "재료 도감", "trueCodex": 12, "chars": [{"name": "하루", "role": "벤또 장인 · 주인공", "skin": "#ffd9b8", "hair": "#5a3421", "hairStyle": 0, "cloth": "#0f766e", "accent": "#f59e0b", "acc": "headband"}, {"name": "미소", "role": "동생 · 배달 담당", "skin": "#ffe3c2", "hair": "#8a4b2a", "hairStyle": 1, "cloth": "#ec4899", "accent": "#fde68a", "acc": "ribbon"}, {"name": "순자 할머니", "role": "창업자 · 스승", "skin": "#f2c9a4", "hair": "#d6d3d1", "hairStyle": 2, "cloth": "#7c3aed", "accent": "#fbbf24", "acc": "glasses"}, {"name": "겐지", "role": "라이벌 셰프", "skin": "#f7cfa5", "hair": "#1f2937", "hairStyle": 3, "cloth": "#b91c1c", "accent": "#111827", "acc": "earring"}, {"name": "태오", "role": "단골 회사원", "skin": "#ffe0bd", "hair": "#374151", "hairStyle": 0, "cloth": "#1e3a8a", "accent": "#93c5fd", "acc": "glasses"}, {"name": "모찌", "role": "가게 고양이", "skin": "#fff7ed", "hair": "#f59e0b", "hairStyle": 5, "cloth": "#f59e0b", "accent": "#b45309", "acc": "ears"}], "bgm": {"bpm": 132, "root": 261.63, "wave": "triangle", "scale": [0, 4, 7, 12, 7, 4, 9, 7, 5, 9, 12, 9, 7, 4, 2, 4]}};
const EMOTIONS=['보통','미소','분노','슬픔','놀람','결의','수줍음'];
function bustPath(x,y,s,scale){const cx=x,top=y-s*.52*scale;
 ctx.beginPath();ctx.moveTo(cx-s*.46*scale,y+s*.52*scale);
 ctx.quadraticCurveTo(cx-s*.44*scale,y+s*.08*scale,cx-s*.2*scale,y+s*.02*scale);
 ctx.lineTo(cx+s*.2*scale,y+s*.02*scale);
 ctx.quadraticCurveTo(cx+s*.44*scale,y+s*.08*scale,cx+s*.46*scale,y+s*.52*scale);
 ctx.closePath();}
function drawPortrait(x,y,s,ci,emo,style,t){
 const c=CFG.chars[ci],kind=style===2?'flash':CFG.styleKind[style];
 const bob=Math.sin((t||0)*2+ci)*s*.008,cy=y+bob;
 ctx.save();
 if(kind==='sticker'){ctx.save();ctx.translate(x,cy);ctx.scale(1.09,1.09);ctx.translate(-x,-cy);
  ctx.fillStyle='rgba(0,0,0,.25)';bustPath(x+4,cy+7,s,1);ctx.fill();
  ctx.fillStyle='#ffffff';bustPath(x,cy,s,1);ctx.fill();
  ell(x,cy-s*.3,s*.36,s*.4);ctx.fill();ctx.restore();}
 /* 몸통/옷 */
 ctx.fillStyle=lg(x,cy,x,cy+s*.55,[[0,c.cloth],[1,shade(c.cloth,-38)]]);
 bustPath(x,cy,s,1);ctx.fill();
 ctx.fillStyle=c.accent;ctx.beginPath();ctx.moveTo(x-s*.16,cy+s*.03);ctx.lineTo(x,cy+s*.3);
 ctx.lineTo(x+s*.16,cy+s*.03);ctx.lineTo(x+s*.09,cy+s*.03);ctx.lineTo(x,cy+s*.2);
 ctx.lineTo(x-s*.09,cy+s*.03);ctx.closePath();ctx.fill();
 if(c.acc==='scarf'){ctx.fillStyle=c.accent;rr(x-s*.2,cy+s*.02,s*.4,s*.13,s*.06);ctx.fill();
  rr(x+s*.08,cy+s*.1,s*.13,s*.3,s*.05);ctx.fill();}
 /* 목/얼굴 */
 ctx.fillStyle=shade(c.skin,-18);rr(x-s*.09,cy-s*.1,s*.18,s*.18,s*.06);ctx.fill();
 ctx.fillStyle=rg(x-s*.08,cy-s*.36,s*.5,[[0,shade(c.skin,22)],[1,c.skin]]);
 ell(x,cy-s*.3,s*.3,s*.35);ctx.fill();
 /* 귀 (동물) */
 if(c.hairStyle===5){for(const d of[-1,1]){ctx.fillStyle=c.hair;
   ctx.beginPath();ctx.moveTo(x+d*s*.14,cy-s*.58);ctx.lineTo(x+d*s*.34,cy-s*.82);
   ctx.lineTo(x+d*s*.36,cy-s*.44);ctx.closePath();ctx.fill();
   ctx.fillStyle='#fda4af';ctx.beginPath();ctx.moveTo(x+d*s*.2,cy-s*.56);
   ctx.lineTo(x+d*s*.31,cy-s*.72);ctx.lineTo(x+d*s*.32,cy-s*.48);ctx.closePath();ctx.fill();}}
 /* 머리 */
 ctx.fillStyle=lg(x,cy-s*.7,x,cy-s*.2,[[0,shade(c.hair,26)],[1,c.hair]]);
 const hs=c.hairStyle;
 if(hs===4){rr(x-s*.38,cy-s*.66,s*.76,s*.95,s*.34);ctx.fill();
  ctx.fillStyle=rg(x-s*.08,cy-s*.36,s*.5,[[0,shade(c.skin,22)],[1,c.skin]]);
  ell(x,cy-s*.3,s*.3,s*.35);ctx.fill();ctx.fillStyle=c.hair;
  ctx.beginPath();ctx.arc(x,cy-s*.38,s*.32,Math.PI,TAU);ctx.fill();
  rr(x-s*.32,cy-s*.42,s*.64,s*.14,s*.07);ctx.fill();}
 else if(hs===1){ell(x+s*.34,cy-s*.34,s*.13,s*.34);ctx.fill();
  ctx.beginPath();ctx.arc(x,cy-s*.36,s*.33,Math.PI*.95,TAU*1.02);ctx.fill();
  rr(x-s*.33,cy-s*.44,s*.66,s*.16,s*.08);ctx.fill();
  ctx.fillStyle=c.accent;ell(x+s*.3,cy-s*.62,s*.09,s*.09);ctx.fill();}
 else if(hs===2){ell(x,cy-s*.72,s*.17,s*.15);ctx.fill();
  ctx.beginPath();ctx.arc(x,cy-s*.36,s*.33,Math.PI,TAU);ctx.fill();
  rr(x-s*.33,cy-s*.46,s*.66,s*.15,s*.07);ctx.fill();}
 else if(hs===3){for(let i=0;i<7;i++){const a=Math.PI+(i/6)*Math.PI;
   ctx.beginPath();ctx.moveTo(x+Math.cos(a)*s*.3,cy-s*.34+Math.sin(a)*s*.3);
   ctx.lineTo(x+Math.cos(a)*s*.46,cy-s*.4+Math.sin(a)*s*.44);
   ctx.lineTo(x+Math.cos(a+.42)*s*.3,cy-s*.34+Math.sin(a+.42)*s*.3);ctx.closePath();ctx.fill();}
  ctx.beginPath();ctx.arc(x,cy-s*.36,s*.32,Math.PI,TAU);ctx.fill();}
 else if(hs===5){ctx.beginPath();ctx.arc(x,cy-s*.38,s*.32,Math.PI,TAU);ctx.fill();
  ctx.fillStyle=c.accent;for(let i=-1;i<=1;i++)rr(x+i*s*.16-s*.035,cy-s*.66,s*.07,s*.2,s*.03),ctx.fill();}
 else{ctx.beginPath();ctx.arc(x,cy-s*.36,s*.33,Math.PI*.92,TAU*1.04);ctx.fill();
  rr(x-s*.33,cy-s*.44,s*.66,s*.17,s*.08);ctx.fill();
  rr(x-s*.35,cy-s*.44,s*.1,s*.34,s*.05);ctx.fill();rr(x+s*.25,cy-s*.44,s*.1,s*.34,s*.05);ctx.fill();}
 if(c.beard){ctx.fillStyle=lg(x,cy-s*.2,x,cy+s*.35,[[0,'#f5f5f4'],[1,'#a8a29e']]);
  ctx.beginPath();ctx.moveTo(x-s*.26,cy-s*.22);ctx.quadraticCurveTo(x,cy+s*.42,x+s*.26,cy-s*.22);
  ctx.quadraticCurveTo(x,cy-s*.02,x-s*.26,cy-s*.22);ctx.fill();}
 if(c.acc==='headband'){ctx.fillStyle=c.accent;rr(x-s*.34,cy-s*.52,s*.68,s*.11,s*.05);ctx.fill();
  ell(x+s*.3,cy-s*.47,s*.07,s*.07);ctx.fill();}
 if(c.acc==='hat'){ctx.fillStyle=c.cloth;ctx.beginPath();ctx.moveTo(x-s*.3,cy-s*.52);
  ctx.quadraticCurveTo(x+s*.05,cy-s*1.05,x+s*.34,cy-s*.86);
  ctx.quadraticCurveTo(x+s*.12,cy-s*.6,x+s*.3,cy-s*.52);ctx.closePath();ctx.fill();
  ell(x,cy-s*.52,s*.42,s*.09);ctx.fill();ctx.fillStyle=c.accent;ell(x+s*.33,cy-s*.85,s*.07,s*.07);ctx.fill();}
 if(c.acc==='ribbon'){ctx.fillStyle=c.accent;
  for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(x+s*.24,cy-s*.58);
   ctx.lineTo(x+s*.24+d*s*.16,cy-s*.68);ctx.lineTo(x+s*.24+d*s*.16,cy-s*.46);ctx.closePath();ctx.fill();}
  ell(x+s*.24,cy-s*.57,s*.06,s*.06);ctx.fill();}
 if(c.acc==='earring'){ctx.fillStyle='#fbbf24';ell(x-s*.31,cy-s*.2,s*.035,s*.06);ctx.fill();}
 /* 얼굴: 눈썹/눈/입 (감정 7종) */
 const ey=cy-s*.3,ex=s*.13,ink='#2b2118';
 ctx.strokeStyle=ink;ctx.lineCap='round';
 const browY=ey-s*.13;ctx.lineWidth=Math.max(2,s*.022);
 for(const d of[-1,1]){ctx.beginPath();
  if(emo===2){ctx.moveTo(x+d*ex-d*s*.08,browY-s*.05);ctx.lineTo(x+d*ex+d*s*.07,browY+s*.02);}
  else if(emo===3){ctx.moveTo(x+d*ex-d*s*.08,browY+s*.03);ctx.lineTo(x+d*ex+d*s*.07,browY-s*.04);}
  else if(emo===5){ctx.moveTo(x+d*ex-d*s*.08,browY);ctx.lineTo(x+d*ex+d*s*.08,browY+s*.015);}
  else if(emo===4){ctx.moveTo(x+d*ex-d*s*.07,browY-s*.05);ctx.quadraticCurveTo(x+d*ex,browY-s*.09,x+d*ex+d*s*.07,browY-s*.05);}
  else{ctx.moveTo(x+d*ex-d*s*.07,browY);ctx.quadraticCurveTo(x+d*ex,browY-s*.045,x+d*ex+d*s*.07,browY);}
  ctx.stroke();}
 for(const d of[-1,1]){const px=x+d*ex;
  if(emo===1){ctx.lineWidth=Math.max(2.4,s*.03);ctx.beginPath();
   ctx.arc(px,ey+s*.02,s*.055,Math.PI*1.08,Math.PI*1.92);ctx.stroke();}
  else if(emo===4){ctx.fillStyle='#fff';ell(px,ey,s*.062,s*.08);ctx.fill();
   ctx.strokeStyle=ink;ctx.lineWidth=1.6;ell(px,ey,s*.062,s*.08);ctx.stroke();
   ctx.fillStyle=ink;ell(px,ey+s*.01,s*.026,s*.034);ctx.fill();}
  else{const look=emo===6?d*s*.02:0,hh=emo===2?s*.045:s*.075;
   ctx.fillStyle='#fff';ell(px,ey,s*.058,hh);ctx.fill();
   ctx.fillStyle=shade(c.hair,-6);ell(px+look,ey,s*.04,hh*.82);ctx.fill();
   ctx.fillStyle=ink;ell(px+look,ey,s*.022,hh*.55);ctx.fill();
   ctx.fillStyle='#fff';ell(px+look-s*.014,ey-hh*.3,s*.013,s*.013);ctx.fill();
   ctx.strokeStyle=ink;ctx.lineWidth=Math.max(1.8,s*.02);ctx.beginPath();
   ctx.arc(px,ey,s*.06,Math.PI*1.12,Math.PI*1.88);ctx.stroke();}}
 if(c.acc==='glasses'){ctx.strokeStyle='#374151';ctx.lineWidth=Math.max(2,s*.02);
  for(const d of[-1,1]){rr(x+d*ex-s*.095,ey-s*.085,s*.19,s*.17,s*.05);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(x-s*.035,ey-s*.02);ctx.lineTo(x+s*.035,ey-s*.02);ctx.stroke();}
 /* 코/입 */
 ctx.strokeStyle='rgba(160,100,60,.7)';ctx.lineWidth=Math.max(1.6,s*.016);
 ctx.beginPath();ctx.moveTo(x,ey+s*.05);ctx.quadraticCurveTo(x+s*.02,ey+s*.1,x,ey+s*.12);ctx.stroke();
 const my=cy-s*.08;ctx.strokeStyle='#9a3412';ctx.lineWidth=Math.max(2.2,s*.026);ctx.beginPath();
 if(emo===1){ctx.arc(x,my-s*.02,s*.085,Math.PI*.12,Math.PI*.88);}
 else if(emo===2){ctx.moveTo(x-s*.07,my+s*.03);ctx.quadraticCurveTo(x,my-s*.03,x+s*.07,my+s*.03);}
 else if(emo===3){ctx.arc(x,my+s*.07,s*.06,Math.PI*1.15,Math.PI*1.85);}
 else if(emo===4){ctx.fillStyle='#7c2d12';ell(x,my+s*.02,s*.045,s*.06);ctx.fill();}
 else if(emo===5){ctx.moveTo(x-s*.075,my);ctx.lineTo(x+s*.075,my);}
 else if(emo===6){ctx.arc(x+s*.02,my-s*.015,s*.055,Math.PI*.15,Math.PI*.8);}
 else{ctx.arc(x,my-s*.03,s*.06,Math.PI*.2,Math.PI*.8);}
 if(emo!==4)ctx.stroke();
 if(emo===1||emo===6){ctx.fillStyle='rgba(244,114,182,'+(emo===6?.55:.35)+')';
  ell(x-s*.2,ey+s*.09,s*.075,s*.04);ctx.fill();ell(x+s*.2,ey+s*.09,s*.075,s*.04);ctx.fill();}
 if(emo===3){ctx.fillStyle='rgba(125,211,252,.85)';
  ell(x-ex,ey+s*.1,s*.02,s*.035);ctx.fill();}
 /* 화풍 오버레이 */
 ctx.save();ctx.beginPath();ctx.rect(x-s*.52,cy-s*.9,s*1.04,s*1.5);ctx.clip();
 if(kind==='halftone'){ctx.fillStyle='rgba(60,45,30,.16)';
  for(let yy=cy-s*.88;yy<cy+s*.55;yy+=7)for(let xx=x-s*.5;xx<x+s*.52;xx+=7){
   ell(xx+((yy/7|0)%2)*3.5,yy,1.5,1.5);ctx.fill();}
  ctx.fillStyle='rgba(214,178,120,.20)';ctx.fillRect(x-s*.52,cy-s*.9,s*1.04,s*1.5);}
 else if(kind==='parchment'){ctx.fillStyle='rgba(196,144,74,.20)';
  ctx.fillRect(x-s*.52,cy-s*.9,s*1.04,s*1.5);
  ctx.strokeStyle='rgba(101,67,33,.55)';ctx.lineWidth=2;
  ell(x,cy-s*.3,s*.3,s*.35);ctx.stroke();bustPath(x,cy,s,1);ctx.stroke();}
 else if(kind==='stained'){const cols=['rgba(239,68,68,.14)','rgba(59,130,246,.14)',
   'rgba(245,158,11,.14)','rgba(34,197,94,.14)'];
  for(let i=0;i<4;i++){ctx.fillStyle=cols[i];
   ctx.beginPath();ctx.moveTo(x,cy-s*.3);
   ctx.arc(x,cy-s*.3,s*.85,i*Math.PI/2+.4,(i+1)*Math.PI/2+.4);ctx.closePath();ctx.fill();}
  ctx.strokeStyle='rgba(20,16,30,.65)';ctx.lineWidth=2.4;
  ell(x,cy-s*.3,s*.3,s*.35);ctx.stroke();bustPath(x,cy,s,1);ctx.stroke();}
 else if(kind==='flash'){ctx.fillStyle='rgba(176,132,74,.34)';
  ctx.fillRect(x-s*.52,cy-s*.9,s*1.04,s*1.5);
  ctx.fillStyle=rg(x,cy-s*.2,s*.8,[[0,'rgba(0,0,0,0)'],[1,'rgba(40,24,8,.55)']]);
  ctx.fillRect(x-s*.52,cy-s*.9,s*1.04,s*1.5);}
 ctx.restore();ctx.restore();}
function shade(hex,amt){const n=parseInt(hex.slice(1),16);
 let r=(n>>16)+amt,g=((n>>8)&255)+amt,b=(n&255)+amt;
 r=clamp(r,0,255);g=clamp(g,0,255);b=clamp(b,0,255);
 return '#'+((r<<16)|(g<<8)|b).toString(16).padStart(6,'0');}


/* ================= #019 재료 스프라이트 (벡터 코드 그림) ================= */
const ING=[
 {name:'계란말이',color:'#fbbf24'},{name:'연어',color:'#fb7185'},
 {name:'새우튀김',color:'#f97316'},{name:'브로콜리',color:'#22c55e'},
 {name:'토마토',color:'#ef4444'},{name:'김밥',color:'#292524'},
 {name:'유부초밥',color:'#d97706'},{name:'문어소시지',color:'#f43f5e'},
 {name:'치즈',color:'#facc15'},{name:'아보카도',color:'#65a30d'},
 {name:'단무지',color:'#eab308'},{name:'꿀떡',color:'#f9a8d4'},
 {name:'상한 생선',color:'#84cc16'},{name:'고추 폭탄',color:'#dc2626'},
 {name:'황금 주먹밥',color:'#f59e0b'}];
function drawIngredient(type,x,y,s,rot){
 ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);const u=s/30;
 ctx.lineJoin='round';
 if(type===0){ctx.fillStyle=lg(0,-16*u,0,16*u,[[0,'#fde68a'],[1,'#f59e0b']]);
  rr(-24*u,-16*u,48*u,32*u,10*u);ctx.fill();
  ctx.strokeStyle='#b45309';ctx.lineWidth=3*u;ctx.beginPath();
  ctx.arc(0,0,10*u,0,TAU*1.6);ctx.stroke();ctx.beginPath();ctx.arc(0,0,4.5*u,0,TAU);ctx.stroke();}
 else if(type===1){ctx.fillStyle=lg(-24*u,0,24*u,0,[[0,'#fda4af'],[1,'#f43f5e']]);
  rr(-26*u,-15*u,52*u,30*u,14*u);ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=4*u;
  for(let i=-1;i<=1;i++){ctx.beginPath();ctx.moveTo(i*15*u-6*u,-13*u);
   ctx.quadraticCurveTo(i*15*u+4*u,0,i*15*u-6*u,13*u);ctx.stroke();}}
 else if(type===2){ctx.strokeStyle='#ea580c';ctx.lineWidth=13*u;ctx.lineCap='round';
  ctx.beginPath();ctx.arc(2*u,2*u,17*u,Math.PI*.7,Math.PI*2.05);ctx.stroke();
  ctx.strokeStyle='#fdba74';ctx.lineWidth=6*u;
  ctx.beginPath();ctx.arc(2*u,2*u,17*u,Math.PI*.85,Math.PI*1.9);ctx.stroke();
  ctx.fillStyle='#dc2626';ctx.beginPath();ctx.moveTo(-14*u,-14*u);
  ctx.lineTo(-30*u,-26*u);ctx.lineTo(-26*u,-6*u);ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.5)';
  for(let i=0;i<7;i++){ell(rand(-18,18)*u,rand(-14,14)*u,2*u,2*u);ctx.fill();}}
 else if(type===3){ctx.fillStyle='#bbf7d0';rr(-6*u,2*u,12*u,24*u,5*u);ctx.fill();
  const blobs=[[-15,-8,15],[0,-18,18],[16,-7,15],[-7,-2,14],[9,0,13]];
  for(const b of blobs){ctx.fillStyle=rg(b[0]*u-4*u,b[1]*u-5*u,b[2]*u*1.4,
   [[0,'#4ade80'],[1,'#15803d']]);ell(b[0]*u,b[1]*u,b[2]*u,b[2]*u*.9);ctx.fill();}
  ctx.fillStyle='rgba(220,252,231,.8)';
  for(let i=0;i<9;i++){ell(rand(-20,20)*u,rand(-26,2)*u,2.2*u,2.2*u);ctx.fill();}}
 else if(type===4){ctx.fillStyle=rg(-8*u,-10*u,38*u,[[0,'#fca5a5'],[1,'#dc2626']]);
  ell(0,2*u,25*u,23*u);ctx.fill();
  ctx.fillStyle='#16a34a';for(let i=0;i<5;i++){const a=-Math.PI/2+(i-2)*.55;
   ctx.beginPath();ctx.moveTo(0,-18*u);ctx.lineTo(Math.cos(a)*17*u,-18*u+Math.sin(a)*10*u);
   ctx.lineTo(Math.cos(a+.3)*7*u,-15*u);ctx.closePath();ctx.fill();}
  ctx.fillStyle='rgba(255,255,255,.65)';ell(-10*u,-8*u,6*u,9*u);ctx.fill();}
 else if(type===5){ctx.fillStyle='#1c1917';ell(0,0,26*u,26*u);ctx.fill();
  ctx.fillStyle='#fff7ed';ell(0,0,21*u,21*u);ctx.fill();
  ctx.fillStyle='#fbbf24';ell(-6*u,-4*u,7*u,7*u);ctx.fill();
  ctx.fillStyle='#22c55e';ell(8*u,3*u,6*u,6*u);ctx.fill();
  ctx.fillStyle='#fb7185';ell(-2*u,9*u,6*u,6*u);ctx.fill();
  ctx.fillStyle='#f97316';rr(2*u,-13*u,9*u,7*u,3*u);ctx.fill();}
 else if(type===6){ctx.fillStyle=lg(0,-22*u,0,22*u,[[0,'#f59e0b'],[1,'#b45309']]);
  ctx.beginPath();ctx.moveTo(0,-24*u);ctx.quadraticCurveTo(24*u,-6*u,20*u,16*u);
  ctx.quadraticCurveTo(0,26*u,-20*u,16*u);ctx.quadraticCurveTo(-24*u,-6*u,0,-24*u);ctx.fill();
  ctx.fillStyle='#fff7ed';ell(0,-12*u,13*u,8*u);ctx.fill();
  ctx.fillStyle='#22c55e';ell(-4*u,-13*u,3*u,2*u);ctx.fill();ell(5*u,-11*u,3*u,2*u);ctx.fill();}
 else if(type===7){ctx.fillStyle=lg(0,-24*u,0,10*u,[[0,'#fb7185'],[1,'#e11d48']]);
  ell(0,-8*u,19*u,18*u);ctx.fill();
  ctx.strokeStyle='#e11d48';ctx.lineWidth=7*u;ctx.lineCap='round';
  for(let i=0;i<4;i++){const lx=-15*u+i*10*u;ctx.beginPath();ctx.moveTo(lx,6*u);
   ctx.quadraticCurveTo(lx-4*u,18*u,lx+(i%2?6:-6)*u,24*u);ctx.stroke();}
  ctx.fillStyle='#fff';ell(-7*u,-12*u,4.5*u,5.5*u);ctx.fill();ell(7*u,-12*u,4.5*u,5.5*u);ctx.fill();
  ctx.fillStyle='#292524';ell(-7*u,-11*u,2.2*u,2.8*u);ctx.fill();ell(7*u,-11*u,2.2*u,2.8*u);ctx.fill();
  ctx.strokeStyle='#881337';ctx.lineWidth=2.4*u;ctx.beginPath();
  ctx.arc(0,-2*u,5*u,Math.PI*.15,Math.PI*.85);ctx.stroke();}
 else if(type===8){ctx.fillStyle=lg(0,-18*u,0,18*u,[[0,'#fde047'],[1,'#eab308']]);
  ctx.beginPath();ctx.moveTo(-27*u,15*u);ctx.lineTo(27*u,15*u);ctx.lineTo(0,-20*u);
  ctx.closePath();ctx.fill();
  ctx.fillStyle='rgba(202,138,4,.55)';
  ell(-9*u,6*u,5*u,4*u);ctx.fill();ell(8*u,9*u,6*u,4.5*u);ctx.fill();ell(1*u,-6*u,4*u,3.4*u);ctx.fill();}
 else if(type===9){ctx.fillStyle='#365314';ell(0,0,22*u,27*u);ctx.fill();
  ctx.fillStyle=lg(0,-24*u,0,24*u,[[0,'#d9f99d'],[1,'#84cc16']]);
  ell(0,0,18*u,23*u);ctx.fill();
  ctx.fillStyle=rg(-3*u,6*u,14*u,[[0,'#a16207'],[1,'#713f12']]);
  ell(0,8*u,9*u,10*u);ctx.fill();
  ctx.fillStyle='rgba(255,255,255,.5)';ell(-8*u,-14*u,4*u,7*u);ctx.fill();}
 else if(type===10){for(let i=0;i<3;i++){ctx.save();ctx.translate((i-1)*13*u,(i%2)*6*u-3*u);
   ctx.rotate((i-1)*.5);ctx.fillStyle=lg(0,-20*u,0,20*u,[[0,'#fef08a'],[1,'#eab308']]);
   ell(0,0,10*u,21*u);ctx.fill();ctx.strokeStyle='rgba(161,98,7,.6)';ctx.lineWidth=2*u;
   ell(0,0,6*u,15*u);ctx.stroke();ctx.restore();}}
 else if(type===11){const cols=['#f9a8d4','#fff7ed','#bbf7d0'];
  for(let i=0;i<3;i++){ctx.fillStyle=rg((i-1)*17*u-4*u,-8*u,22*u,
   [[0,'#ffffff'],[1,cols[i]]]);ell((i-1)*17*u,2*u,15*u,14*u);ctx.fill();}
  ctx.strokeStyle='#b45309';ctx.lineWidth=3*u;ctx.beginPath();
  ctx.moveTo(-30*u,14*u);ctx.lineTo(30*u,14*u);ctx.stroke();}
 else if(type===12){ctx.fillStyle=lg(-28*u,0,28*u,0,[[0,'#a3b18a'],[1,'#588157']]);
  ctx.beginPath();ctx.moveTo(-28*u,0);ctx.quadraticCurveTo(-6*u,-20*u,16*u,-8*u);
  ctx.lineTo(30*u,-18*u);ctx.lineTo(28*u,0);ctx.lineTo(30*u,18*u);ctx.lineTo(16*u,8*u);
  ctx.quadraticCurveTo(-6*u,20*u,-28*u,0);ctx.fill();
  ctx.fillStyle='#fff';ell(-16*u,-5*u,5*u,5*u);ctx.fill();
  ctx.strokeStyle='#1a2e05';ctx.lineWidth=2.4*u;
  ctx.beginPath();ctx.moveTo(-19*u,-8*u);ctx.lineTo(-13*u,-2*u);
  ctx.moveTo(-13*u,-8*u);ctx.lineTo(-19*u,-2*u);ctx.stroke();
  ctx.strokeStyle='rgba(101,163,13,.9)';ctx.lineWidth=3*u;
  for(let i=0;i<3;i++){ctx.beginPath();const sx=(-4+i*10)*u;
   ctx.moveTo(sx,-24*u);ctx.quadraticCurveTo(sx+6*u,-34*u,sx,-42*u);ctx.stroke();}
  ctx.fillStyle='#365314';ell(-24*u,6*u,6*u,4*u);ctx.fill();}
 else if(type===13){ctx.fillStyle=rg(-8*u,-12*u,42*u,[[0,'#f87171'],[1,'#b91c1c']]);
  ctx.beginPath();ctx.moveTo(-8*u,-16*u);ctx.quadraticCurveTo(26*u,-10*u,20*u,16*u);
  ctx.quadraticCurveTo(14*u,34*u,-12*u,26*u);ctx.quadraticCurveTo(-28*u,8*u,-8*u,-16*u);ctx.fill();
  ctx.strokeStyle='#15803d';ctx.lineWidth=6*u;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-8*u,-16*u);ctx.quadraticCurveTo(-4*u,-30*u,8*u,-32*u);ctx.stroke();
  ctx.fillStyle='#fbbf24';txt('💣',2*u,4*u,20*u,'#fff');}
 else{ctx.fillStyle=lg(0,-26*u,0,24*u,[[0,'#fef3c7'],[1,'#f59e0b']]);
  ctx.beginPath();ctx.moveTo(0,-27*u);ctx.quadraticCurveTo(27*u,8*u,22*u,20*u);
  ctx.quadraticCurveTo(0,28*u,-22*u,20*u);ctx.quadraticCurveTo(-27*u,8*u,0,-27*u);ctx.fill();
  ctx.fillStyle='#292524';rr(-11*u,2*u,22*u,20*u,4*u);ctx.fill();
  ctx.fillStyle='#fff';txt('★',0,-8*u,17*u,'#b45309');
  ctx.strokeStyle='rgba(245,158,11,.8)';ctx.lineWidth=2.4*u;
  for(let i=0;i<6;i++){const a=i/6*TAU+G.t*2;
   ctx.beginPath();ctx.moveTo(Math.cos(a)*30*u,Math.sin(a)*30*u);
   ctx.lineTo(Math.cos(a)*37*u,Math.sin(a)*37*u);ctx.stroke();}}
 ctx.restore();}


window.GameSprites={drawIngredient:drawIngredient,drawPortrait:drawPortrait,
 ingredients:ING,chars:CFG.chars,emotions:EMOTIONS,
 setCtx:function(c){ctx=c;},tick:function(t){G.t=t;}};
window.GameFX=window.GameFX||{};

})();
