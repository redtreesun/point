/* 020-spell-shelf v2 — 스프라이트 추출본 (게임 파일과 동일 코드)
   window.GameSprites: 초상화(6인×감정7종×화풍)/원소 마도서/요괴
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
const CFG={"num": "020", "gid": "020-spell-shelf", "title": "스펠 셰ルフ", "subtitle": "SPELL SHELF v2 · 물리 투척 마도서 조합", "saveV2": "point.020.spell-shelf.v2", "saveV1": ["point.020.spell-shelf.v1", "point.020.spell_shelf.v1"], "accent": "#7c3aed", "accent2": "#4c1d95", "styleKind": ["parchment", "stained"], "styleNames": ["양피지", "스테인드글라스", "회상"], "paperName": "왕립 도서관 연대기", "codexTitle": "조합 마법 도감", "trueCodex": 12, "chars": [{"name": "리아", "role": "사서 · 주인공", "skin": "#ffe3c2", "hair": "#4338ca", "hairStyle": 4, "cloth": "#312e81", "accent": "#fbbf24", "acc": "glasses"}, {"name": "노아", "role": "견습 사서", "skin": "#ffd9b8", "hair": "#65a30d", "hairStyle": 3, "cloth": "#166534", "accent": "#fde68a", "acc": "scarf"}, {"name": "오르딘", "role": "대마법사", "skin": "#f2c9a4", "hair": "#e7e5e4", "hairStyle": 2, "cloth": "#581c87", "accent": "#c084fc", "acc": "hat", "beard": true}, {"name": "페이", "role": "책 정령", "skin": "#fff7ed", "hair": "#2dd4bf", "hairStyle": 0, "cloth": "#0f766e", "accent": "#f59e0b", "acc": "ribbon"}, {"name": "세라", "role": "라이벌 사서", "skin": "#ffe0bd", "hair": "#e5e7eb", "hairStyle": 1, "cloth": "#9f1239", "accent": "#fda4af", "acc": "earring"}, {"name": "후트", "role": "서고 부엉이", "skin": "#fef3c7", "hair": "#92400e", "hairStyle": 5, "cloth": "#92400e", "accent": "#fbbf24", "acc": "ears"}], "bgm": {"bpm": 104, "root": 220.0, "wave": "sine", "scale": [0, 3, 7, 10, 12, 10, 7, 3, 5, 8, 12, 15, 12, 8, 7, 3]}};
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


/* ================= #020 원소/마도서/요괴 스프라이트 ================= */
const ELEM=[
 {name:'불',color:'#ef4444',dark:'#991b1b',sym:'🔥'},
 {name:'물',color:'#3b82f6',dark:'#1e40af',sym:'💧'},
 {name:'바람',color:'#2dd4bf',dark:'#0f766e',sym:'🍃'},
 {name:'대지',color:'#a16207',dark:'#713f12',sym:'🪨'},
 {name:'빛',color:'#facc15',dark:'#a16207',sym:'✨'},
 {name:'어둠',color:'#8b5cf6',dark:'#4c1d95',sym:'🌙'}];
const PAIRS=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)PAIRS.push([i,j]);
const COMBO_NAMES={'0-1':'증기 폭발','0-2':'화염폭풍','0-3':'용암 분출','0-4':'태양 섬광',
 '0-5':'지옥불','1-2':'해일 소용돌이','1-3':'진흙 늪','1-4':'무지개 분수','1-5':'심연의 안개',
 '2-3':'모래 폭풍','2-4':'천상의 바람','2-5':'유령 폭풍','3-4':'수정 정원',
 '3-5':'그림자 지진','4-5':'새벽의 극의'};
function pairIndex(a,b){const lo=Math.min(a,b),hi=Math.max(a,b);
 return PAIRS.findIndex(p=>p[0]===lo&&p[1]===hi);}
function drawBook(elem,x,y,s,rot,power){
 const e=ELEM[elem];ctx.save();ctx.translate(x,y);ctx.rotate(rot||0);
 const w=s*1.5,h=s*1.9;
 ctx.fillStyle='rgba(0,0,0,.35)';rr(-w/2+3,-h/2+5,w,h,5);ctx.fill();
 ctx.fillStyle='#fef9e7';rr(-w/2+4,-h/2+3,w-4,h-6,4);ctx.fill();
 ctx.strokeStyle='rgba(160,130,80,.6)';ctx.lineWidth=1.4;
 for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(w/2-9,-h/2+9+i*(h-18)/4);
  ctx.lineTo(w/2-3,-h/2+9+i*(h-18)/4);ctx.stroke();}
 ctx.fillStyle=lg(-w/2,-h/2,w/2,h/2,[[0,shade(e.color,24)],[1,e.dark]]);
 rr(-w/2,-h/2,w-7,h,6);ctx.fill();
 ctx.fillStyle=e.dark;rr(-w/2,-h/2,9,h,5);ctx.fill();
 ctx.strokeStyle='rgba(251,191,36,.9)';ctx.lineWidth=2;
 rr(-w/2+7,-h/2+7,w-21,h-14,4);ctx.stroke();
 ctx.fillStyle=rg(0,-4,s*.75,[[0,'rgba(255,255,255,.95)'],[1,'rgba(255,255,255,.15)']]);
 ell(-3,-4,s*.52,s*.52);ctx.fill();
 txt(e.sym,-3,-3,s*.72,'#fff');
 txt(ELEM[elem].name,-3,h/2-13,11,'#fff','center',900);
 if(power>1){ctx.fillStyle='#fbbf24';ell(w/2-8,-h/2+2,11,11);ctx.fill();
  txt('×'+power,w/2-8,-h/2+3,11,'#451a03','center',900);}
 ctx.restore();}
function drawTarget(kind,x,y,s,weak,shield,hpFrac,t){
 ctx.save();ctx.translate(x,y);
 const wob=Math.sin((t||0)*4+x)*2;ctx.translate(0,wob*.4);
 const bodyCols=['#78716c','#57534e','#44403c','#6d28d9'];
 ctx.fillStyle=rg(-s*.3,-s*.4,s*1.5,[[0,shade(bodyCols[kind%4],36)],[1,bodyCols[kind%4]]]);
 ell(0,0,s,s*.92);ctx.fill();
 /* 먼지 털 */
 ctx.strokeStyle=bodyCols[kind%4];ctx.lineWidth=3;ctx.lineCap='round';
 for(let i=0;i<12;i++){const a=i/12*TAU+Math.sin((t||0)*3+i)*.12;
  ctx.beginPath();ctx.moveTo(Math.cos(a)*s*.92,Math.sin(a)*s*.85);
  ctx.lineTo(Math.cos(a)*s*1.14,Math.sin(a)*s*1.05);ctx.stroke();}
 /* 뿔 */
 ctx.fillStyle='#d6d3d1';
 for(const d of[-1,1]){ctx.beginPath();ctx.moveTo(d*s*.45,-s*.72);
  ctx.quadraticCurveTo(d*s*.85,-s*1.15,d*s*.95,-s*.8);
  ctx.quadraticCurveTo(d*s*.7,-s*.62,d*s*.45,-s*.72);ctx.fill();}
 /* 눈 */
 for(const d of[-1,1]){ctx.fillStyle='#fff';ell(d*s*.34,-s*.14,s*.2,s*.24);ctx.fill();
  ctx.fillStyle='#1c1917';ell(d*s*.34,-s*.1,s*.09,s*.12);ctx.fill();
  ctx.fillStyle='#fff';ell(d*s*.3,-s*.16,s*.035,s*.035);ctx.fill();}
 /* 입 (이빨) */
 ctx.fillStyle='#292524';ctx.beginPath();ctx.arc(0,s*.22,s*.34,Math.PI*.08,Math.PI*.92);ctx.fill();
 ctx.fillStyle='#fff';for(let i=0;i<4;i++){const tx=-s*.24+i*s*.16;
  ctx.beginPath();ctx.moveTo(tx,s*.3);ctx.lineTo(tx+s*.07,s*.48);ctx.lineTo(tx+s*.14,s*.3);
  ctx.closePath();ctx.fill();}
 /* 방패 링 */
 ctx.strokeStyle=ELEM[shield].color;ctx.lineWidth=4;
 ctx.globalAlpha=.65+.3*Math.sin((t||0)*5+x);
 ctx.setLineDash([10,7]);ell(0,0,s*1.22,s*1.14);ctx.stroke();
 ctx.setLineDash([]);ctx.globalAlpha=1;
 ctx.restore();
 /* 약점 아이콘 + HP */
 ctx.fillStyle='rgba(10,8,20,.78)';ell(x,y-s*1.62,15,15);ctx.fill();
 ctx.strokeStyle=ELEM[weak].color;ctx.lineWidth=2.4;ell(x,y-s*1.62,15,15);ctx.stroke();
 txt(ELEM[weak].sym,x,y-s*1.6,15,'#fff');
 if(hpFrac<1){ctx.fillStyle='rgba(255,255,255,.25)';rr(x-24,y+s*1.3,48,7,4);ctx.fill();
  ctx.fillStyle=hpFrac>.4?'#4ade80':'#ef4444';rr(x-24,y+s*1.3,48*clamp(hpFrac,0,1),7,4);ctx.fill();}}


window.GameSprites={drawBook:drawBook,drawTarget:drawTarget,drawPortrait:drawPortrait,
 elements:ELEM,pairs:PAIRS,comboNames:COMBO_NAMES,chars:CFG.chars,emotions:EMOTIONS,
 setCtx:function(c){ctx=c;},tick:function(t){G.t=t;}};
window.GameFX=window.GameFX||{};

})();
