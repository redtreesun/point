/* =====================================================================
 * POINT STUDIO 뮤즈 #078 괴담 수집가 ULTRA v2.0 — 독립 코드 아트 모듈
 *   assets/code/078-ghost-tale-hunter-sprites.v2.js   (v1.0: 078-ghost-tale-hunter-sprites.js 는 보존)
 *   원본 게임: games/078-ghost-tale-hunter-v2.html 의 아트/조명 코드 추출본 (Canvas 2D, 외부 요청 0)
 *
 *   window.GameArtV2 로 등록:
 *     - 초상화 10인 + 테이프-0 카세트 (감정 11종): drawPortrait(ctx, who, emo, t, cx, cy, scale)
 *     - 주인공 서우: drawSeo(ctx, x, y, {r,face,walk,moving,dash,hurt,aim}, t)
 *     - 원혼 6종: drawGhost(ctx, kind 0..5, x, y, r, face, walk, t, hurt)
 *     - 보스 7종 상징물: drawBoss(ctx, kind 0..6, x, y, r, face, t, hurt)
 *     - 7개 장소 배경 레이어: paintVenue / paintVenueAccents / paintStoryBg / VENUES / wallRects / drawObstacle
 *     - 손전등 FX: FlashlightFX (rayHit · visibilityPolygon · paintLightmap · beamTint · drawDust · litAt)
 *     - 포스트: PostFX (하프톤·필름 그레인·스캔라인·글리치·반전 스냅샷)
 *   데모: assets/demos/078-ghost-tale-hunter-v2-demo.html
 * ===================================================================== */
(function(global){
'use strict';
const VERSION='v2.0';
/* ---------- 유틸 ---------- */
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
const rand=(a,b)=>a+Math.random()*(b-a), irand=(a,b)=>Math.floor(rand(a,b+1));
const choice=a=>a[Math.floor(Math.random()*a.length)];
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1);
const angTo=(x1,y1,x2,y2)=>Math.atan2(y2-y1,x2-x1);
function angDiff(a,b){let d=(b-a)%(Math.PI*2);if(d>Math.PI)d-=Math.PI*2;if(d<-Math.PI)d+=Math.PI*2;return d;}
const easeOut=t=>1-Math.pow(1-t,3), easeInOut=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;
const easeBack=t=>{const c=1.70158;return 1+(c+1)*Math.pow(t-1,3)+c*Math.pow(t-1,2);};
function hexRGB(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');const n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];}
function mix(c1,c2,t){const a=hexRGB(c1),b=hexRGB(c2);return `rgb(${a.map((v,i)=>Math.round(lerp(v,b[i],t))).join(',')})`;}
function rgba(c,a){const v=hexRGB(c);return `rgba(${v[0]},${v[1]},${v[2]},${a})`;}
function seeded(s){let x=s*9301+49297;return()=>{x=(x*9301+49297)%233280;return x/233280;};}

/* ---------- 글로우 스프라이트 캐시 ---------- */
const _glowCache={};
function glowSprite(col){if(_glowCache[col])return _glowCache[col];
 const cv=document.createElement('canvas');cv.width=cv.height=128;const g=cv.getContext('2d');
 const gr=g.createRadialGradient(64,64,2,64,64,64);
 gr.addColorStop(0,rgba(col,1));gr.addColorStop(.35,rgba(col,.55));gr.addColorStop(1,rgba(col,0));
 g.fillStyle=gr;g.fillRect(0,0,128,128);_glowCache[col]=cv;return cv;}
function drawGlow(c,x,y,r,col,a){const sp=glowSprite(col);c.save();c.globalCompositeOperation='lighter';
 c.globalAlpha=a===undefined?1:a;c.drawImage(sp,x-r,y-r,r*2,r*2);c.restore();}

/* ---------- 필름 그레인 · 하프톤 타일 ---------- */
const _grainTiles=[],_halfTiles={};
function grainTile(i){if(_grainTiles[i])return _grainTiles[i];
 const n=96,cv=document.createElement('canvas');cv.width=cv.height=n;const g=cv.getContext('2d');
 const im=g.createImageData(n,n),d=im.data;const r=seeded(77+i*131);
 for(let k=0;k<n*n;k++){const v=r()<.5?0:255;d[k*4]=d[k*4+1]=d[k*4+2]=v;d[k*4+3]=Math.floor(r()*90);}
 g.putImageData(im,0,0);_grainTiles[i]=cv;return cv;}
function halfTile(size,dot){const key=size+'_'+dot;if(_halfTiles[key])return _halfTiles[key];
 const cv=document.createElement('canvas');cv.width=cv.height=size;const g=cv.getContext('2d');
 g.fillStyle='rgba(0,0,0,.9)';g.beginPath();g.arc(size/2,size/2,dot,0,Math.PI*2);g.fill();
 _halfTiles[key]=cv;return cv;}
function halftoneOverlay(c,x,y,w,h,tile,dot,alpha){const pat=c.createPattern(halfTile(tile,dot),'repeat');
 c.save();c.globalAlpha=alpha;c.fillStyle=pat;c.fillRect(x,y,w,h);c.restore();}

/* ---------- 7개 장소 벽체 정의 (정규화 좌표) ---------- */
const VENUES=[
 {id:'school',walls:[
  {u:.07,v:.20,w:.15,h:.115,kind:'locker'},{u:.78,v:.20,w:.15,h:.115,kind:'locker'},
  {u:.42,v:.16,w:.16,h:.085,kind:'podium'},
  {u:.19,v:.52,w:.15,h:.095,kind:'desk'},{u:.66,v:.52,w:.15,h:.095,kind:'desk'},
  {u:.43,v:.70,w:.14,h:.085,kind:'desk'}]},
 {id:'tunnel',walls:[
  {u:.12,v:.36,w:.20,h:.105,kind:'car'},
  {u:.46,v:.20,w:.065,h:.075,kind:'pillar'},{u:.46,v:.66,w:.065,h:.075,kind:'pillar'},
  {u:.74,v:.30,w:.13,h:.085,kind:'barrier'},{u:.70,v:.62,w:.13,h:.085,kind:'barrier'}]},
 {id:'subway0',walls:[
  {u:.55,v:.15,w:.36,h:.19,kind:'train'},
  {u:.10,v:.32,w:.06,h:.065,kind:'pillar'},{u:.28,v:.32,w:.06,h:.065,kind:'pillar'},
  {u:.10,v:.68,w:.06,h:.065,kind:'pillar'},{u:.28,v:.68,w:.06,h:.065,kind:'pillar'},
  {u:.08,v:.49,w:.17,h:.06,kind:'turnstile'}]},
 {id:'pier',walls:[
  {u:.12,v:.22,w:.12,h:.10,kind:'crate'},{u:.24,v:.29,w:.08,h:.08,kind:'crate'},
  {u:.48,v:.30,w:.05,h:.055,kind:'post'},{u:.48,v:.67,w:.05,h:.055,kind:'post'},
  {u:.68,v:.20,w:.20,h:.125,kind:'boat'},{u:.66,v:.67,w:.14,h:.09,kind:'crate'}]},
 {id:'ward',walls:[
  {u:.08,v:.22,w:.17,h:.08,kind:'bed'},{u:.08,v:.42,w:.17,h:.08,kind:'bed'},
  {u:.75,v:.22,w:.17,h:.08,kind:'bed'},{u:.75,v:.42,w:.17,h:.08,kind:'bed'},
  {u:.41,v:.16,w:.18,h:.09,kind:'station'},{u:.44,v:.52,w:.12,h:.06,kind:'curtain'},
  {u:.30,v:.70,w:.05,h:.05,kind:'pillar'},{u:.65,v:.70,w:.05,h:.05,kind:'pillar'}]},
 {id:'studio',walls:[
  {u:.07,v:.19,w:.14,h:.10,kind:'shelf'},{u:.07,v:.58,w:.14,h:.12,kind:'shelf'},
  {u:.36,v:.31,w:.07,h:.07,kind:'tripod'},{u:.58,v:.31,w:.07,h:.07,kind:'tripod'},
  {u:.45,v:.64,w:.18,h:.10,kind:'table'},{u:.78,v:.20,w:.13,h:.10,kind:'shutter'}]},
 {id:'archive',walls:[
  {u:.08,v:.20,w:.22,h:.07,kind:'shelf'},{u:.08,v:.39,w:.22,h:.07,kind:'shelf'},
  {u:.70,v:.20,w:.22,h:.07,kind:'shelf'},{u:.70,v:.39,w:.22,h:.07,kind:'shelf'},
  {u:.40,v:.19,w:.20,h:.07,kind:'catalog'},{u:.40,v:.66,w:.20,h:.08,kind:'table'},
  {u:.16,v:.64,w:.10,h:.07,kind:'shelf'},{u:.76,v:.64,w:.10,h:.07,kind:'shelf'}]}
];
function wallRects(ch,W,H){return VENUES[ch%7].walls.map(w=>({x:w.u*W,y:w.v*H,w:w.w*W,h:w.h*H,kind:w.kind}));}

/* ---------- 장애물(벽체) 드로잉: 장소별 아키텍처 ---------- */
function drawObstacle(c,k,x,y,w,h,ch,seed){
 const r=seeded((seed||1)*37+((x+y)|0));
 const cx=x+w/2,cy=y+h/2;
 c.save();
 // 공통 그림자/바닥 접지
 c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(cx,y+h+3,w*.52,5,0,0,Math.PI*2);c.fill();
 const ink='rgba(6,6,10,.9)';
 if(k==='locker'){
  c.fillStyle='#3a3d44';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);
  const cols=Math.max(2,Math.round(w/26));
  for(let i=0;i<cols;i++){const lx=x+i*(w/cols);
   c.strokeStyle='rgba(0,0,0,.65)';c.strokeRect(lx+1,y+2,w/cols-2,h-4);
   c.fillStyle='rgba(255,255,255,.06)';c.fillRect(lx+2,y+3,w/cols-4,h/2-3);
   c.fillStyle='#8b9099';c.fillRect(lx+w/cols-7,y+h*.45,4,7);
   c.fillStyle='#c8102e';c.font='900 '+(h*.16|0)+'px system-ui';c.textAlign='center';
   c.fillText(String(irand(1,6)),lx+w/cols/2+h*.31,y+h*.32);}
  c.fillStyle='rgba(255,255,255,.08)';c.fillRect(x,y,w,3);
 } else if(k==='desk'){
  c.fillStyle='#4a4038';c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.moveTo(x,y+4);c.lineTo(x+w,y+4);c.lineTo(x+w-6,y+h*.42);c.lineTo(x+6,y+h*.42);c.closePath();c.fill();c.stroke();
  c.fillStyle='#2e2823';c.fillRect(x+8,y+h*.42,w-16,h*.16);c.strokeRect(x+8,y+h*.42,w-16,h*.16);
  c.strokeStyle='#2b2b2b';c.lineWidth=3;
  for(const sx of [x+10,x+w-10]){c.beginPath();c.moveTo(sx,y+h*.56);c.lineTo(sx,y+h);c.stroke();}
  c.strokeStyle='rgba(255,255,255,.14)';c.lineWidth=1.5;c.beginPath();c.moveTo(x+8,y+5);c.lineTo(x+w-8,y+5);c.stroke();
 } else if(k==='podium'){
  c.fillStyle='#38322e';c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.moveTo(x+6,y+h);c.lineTo(x+14,y+4);c.lineTo(x+w-14,y+4);c.lineTo(x+w-6,y+h);c.closePath();c.fill();c.stroke();
  c.fillStyle='#5a5048';c.fillRect(x+10,y-4,w-20,9);c.strokeRect(x+10,y-4,w-20,9);
  c.fillStyle='rgba(200,16,46,.85)';c.fillRect(cx-2,y+10,4,h-16);
  c.fillStyle='#e8e4dc';c.fillRect(x+18,y+12,w*.3,h*.16);c.fillRect(x+w-18-w*.3,y+12,w*.3,h*.16);
 } else if(k==='pillar'){
  const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#23242a');g.addColorStop(.45,'#4a4d55');g.addColorStop(1,'#191a1f');
  c.fillStyle=g;c.fillRect(x,y,w,h);c.strokeStyle=ink;c.strokeRect(x,y,w,h);
  c.fillStyle='rgba(200,16,46,.55)';c.fillRect(x,y+h*.44,w,h*.12);
  c.fillStyle='rgba(0,0,0,.35)';for(let i=1;i<4;i++)c.fillRect(x,y+h*i/4,w,1.5);
 } else if(k==='car'){
  c.fillStyle='#26282e';c.strokeStyle=ink;c.lineWidth=2;
  c.beginPath();c.moveTo(x,y+h*.62);c.quadraticCurveTo(x+4,y+h*.3,x+w*.22,y+h*.28);
  c.lineTo(x+w*.34,y+4);c.lineTo(x+w*.72,y+4);c.lineTo(x+w*.86,y+h*.3);
  c.quadraticCurveTo(x+w,y+h*.36,x+w,y+h*.66);c.lineTo(x+w,y+h*.86);c.lineTo(x,y+h*.86);c.closePath();c.fill();c.stroke();
  c.fillStyle='#12141a';c.beginPath();c.moveTo(x+w*.24,y+h*.3);c.lineTo(x+w*.34,y+7);c.lineTo(x+w*.7,y+7);c.lineTo(x+w*.8,y+h*.3);c.closePath();c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.08)';c.beginPath();c.moveTo(x+w*.36,y+8);c.lineTo(x+w*.5,y+8);c.lineTo(x+w*.36,y+h*.28);c.closePath();c.fill();
  for(const wx of [x+w*.22,x+w*.78]){c.fillStyle='#0b0b0d';c.beginPath();c.arc(wx,y+h*.86,h*.17,Math.PI,0);c.fill();c.strokeStyle='#3c3f46';c.lineWidth=2;c.stroke();}
  c.fillStyle='#c8102e';c.fillRect(x+w*.06,y+h*.6,w*.08,h*.1);
 } else if(k==='barrier'){
  c.fillStyle='#3f3a33';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y+2,w,h-6);c.strokeRect(x,y+2,w,h-6);
  c.save();c.beginPath();c.rect(x,y+2,w,h-6);c.clip();
  c.fillStyle='#c9a227';for(let i=-1;i<8;i++){c.beginPath();c.moveTo(x+i*w/6,y+h);c.lineTo(x+i*w/6+h*.5,y);c.lineTo(x+i*w/6+h*.5+h*.36,y);c.lineTo(x+i*w/6+h*.36,y+h);c.closePath();c.fill();}
  c.fillStyle='rgba(0,0,0,.45)';c.fillRect(x,y+2,w,h-6);c.restore();
  c.strokeStyle='#2c2c2c';c.lineWidth=3;for(const sx of [x+8,x+w-8]){c.beginPath();c.moveTo(sx,y+h-4);c.lineTo(sx,y+h);c.stroke();}
 } else if(k==='train'){
  c.fillStyle='#2b2e36';c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.roundRect(x,y,w,h,10);c.fill();c.stroke();
  c.fillStyle='#13151b';const wins=4;
  for(let i=0;i<wins;i++){const ww=w/wins;const wx=x+ww*i+6;
   c.beginPath();c.roundRect(wx,y+h*.16,ww-12,h*.4,5);c.fill();
   c.fillStyle='rgba(255,255,255,.07)';c.beginPath();c.moveTo(wx+3,y+h*.56);c.lineTo(wx+ww*.45,y+h*.16);c.lineTo(wx+ww*.65,y+h*.16);c.lineTo(wx+3,y+h*.4);c.closePath();c.fill();c.fillStyle='#13151b';}
  c.fillStyle='#c8102e';c.fillRect(x+8,y+h-10,w-16,4);
  c.fillStyle='#d8d8d8';c.font='900 '+(h*.16|0)+'px system-ui';c.textAlign='left';c.fillText('0',x+12,y+h*.84);
  c.fillStyle='#f0f0f0';c.font='800 '+(h*.1|0)+'px system-ui';c.fillText('0호선 · GHOST LINE',x+30,y+h*.83);
 } else if(k==='turnstile'){
  c.fillStyle='#34373f';c.strokeStyle=ink;c.lineWidth=2;
  const n=3,ww=w/n;for(let i=0;i<n;i++){const tx=x+i*ww;
   c.fillStyle='#3e424b';c.fillRect(tx+2,y,w/ n-4,h);c.strokeRect(tx+2,y,ww-4,h);
   c.fillStyle='#c8102e';c.fillRect(tx+6,y+2,ww-12,3);
   c.strokeStyle='#9aa0aa';c.lineWidth=2.5;c.beginPath();c.moveTo(tx+ww-3,y+h*.4);c.lineTo(tx+ww+9,y+h*.25);c.stroke();}
 } else if(k==='crate'){
  c.fillStyle='#4a3a2a';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;
  c.beginPath();c.moveTo(x,y);c.lineTo(x+w,y+h);c.moveTo(x+w,y);c.lineTo(x,y+h);c.stroke();
  c.strokeStyle='rgba(255,255,255,.12)';c.lineWidth=1.5;c.strokeRect(x+3,y+3,w-6,h-6);
  c.fillStyle='rgba(200,16,46,.75)';c.font='900 '+(h*.2|0)+'px system-ui';c.textAlign='center';c.fillText('鹽',cx,cy+h*.08);
 } else if(k==='post'){
  const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#2a1e16');g.addColorStop(.5,'#5c4634');g.addColorStop(1,'#1e150f');
  c.fillStyle=g;c.beginPath();c.roundRect(x,y,w,h*1.5,4);c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
  c.strokeStyle='#9a8a70';c.lineWidth=2.5;c.beginPath();c.ellipse(cx,y+h*.55,w*1.1,h*.22,0,0,Math.PI*2);c.stroke();
  c.beginPath();c.ellipse(cx,y+h*.86,w*1.1,h*.22,0,0,Math.PI*2);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(cx,y+4,w*.22,0,Math.PI*2);c.fill();
 } else if(k==='boat'){
  c.fillStyle='#23262d';c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.moveTo(x,y+h*.72);c.quadraticCurveTo(x+w*.1,y+h,x+w*.5,y+h);
  c.quadraticCurveTo(x+w*.9,y+h,x+w,y+h*.6);c.lineTo(x+w*.92,y+h*.42);c.lineTo(x+w*.1,y+h*.46);c.closePath();c.fill();c.stroke();
  c.fillStyle='#2e323b';c.fillRect(x+w*.28,y+h*.12,w*.38,h*.36);c.strokeRect(x+w*.28,y+h*.12,w*.38,h*.36);
  c.fillStyle='#101218';c.fillRect(x+w*.33,y+h*.18,w*.12,h*.12);c.fillRect(x+w*.48,y+h*.18,w*.12,h*.12);
  c.strokeStyle='#40444c';c.lineWidth=2;c.beginPath();c.moveTo(x+w*.47,y+h*.12);c.lineTo(x+w*.47,y);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.moveTo(x+w*.47,y);c.lineTo(x+w*.62,y+4);c.lineTo(x+w*.47,y+9);c.closePath();c.fill();
 } else if(k==='bed'){
  c.fillStyle='#3c4048';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.roundRect(x,y+h*.18,w,h*.78,4);c.fill();c.stroke();
  c.fillStyle='#d8d8d8';c.beginPath();c.roundRect(x+w*.04,y+h*.08,w*.22,h*.36,4);c.fill();c.stroke();
  c.fillStyle='#8f939b';c.beginPath();c.roundRect(x+w*.24,y+h*.28,w*.74,h*.5,5);c.fill();c.stroke();
  c.strokeStyle='#6a6e76';c.lineWidth=2;c.beginPath();c.moveTo(x,y+h*.1);c.lineTo(x,y+h*.98);c.moveTo(x+w,y+h*.1);c.lineTo(x+w,y+h*.98);c.stroke();
  c.fillStyle='rgba(200,16,46,.5)';c.fillRect(x+w*.3,y+h*.52,w*.5,2);
 } else if(k==='station'){
  c.fillStyle='#2f333b';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.roundRect(x,y+6,w,h,4);c.fill();c.stroke();
  c.fillStyle='#4a4f59';c.fillRect(x-4,y,w+8,7);c.strokeRect(x-4,y,w+8,7);
  c.fillStyle='#e8e8e8';c.font='900 '+(h*.26|0)+'px system-ui';c.textAlign='center';c.fillText('NURSE',cx,y+h*.72);
  c.fillStyle='#c8102e';c.beginPath();c.arc(x+w*.16,y+h*.62,h*.13,0,Math.PI*2);c.fill();
  c.fillStyle='#c8102e';c.fillRect(cx-2,y+12,4,h*.34);c.fillRect(cx-h*.17,y+12+h*.17-2,h*.34,4);
 } else if(k==='curtain'){
  c.fillStyle='#9fa4ac';c.strokeStyle=ink;c.lineWidth=2;
  for(let i=0;i<6;i++){const cx2=x+i*(w/6)+w/12;c.beginPath();c.ellipse(cx2,y+h/2,w/12,h/2,0,0,Math.PI*2);c.fill();c.stroke();}
  c.fillStyle='rgba(0,0,0,.3)';for(let i=0;i<6;i++)c.fillRect(x+i*(w/6)+1,y+2,2,h-4);
  c.fillStyle='#c8102e';c.fillRect(x,y,w,3);
 } else if(k==='shelf'){
  c.fillStyle='#2a2119';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);
  const rows=2;for(let ry=0;ry<rows;ry++){const yy=y+3+ry*(h-6)/rows;
   c.fillStyle='rgba(0,0,0,.5)';c.fillRect(x+3,yy,(w-6),(h-6)/rows-3);
   let bx=x+5;while(bx<x+w-8){const bw=rand(4,9);const bh=(h-6)/rows-rand(5,12);
    c.fillStyle=choice(['#6a6a70','#8a8a90','#4a4a52','#b8b4a8','#7a2a33']);c.fillRect(bx,yy+((h-6)/rows-3-bh),bw,bh);bx+=bw+1;}}
  c.fillStyle='rgba(255,255,255,.07)';c.fillRect(x,y,w,3);
 } else if(k==='tripod'){
  c.strokeStyle='#55585f';c.lineWidth=3;c.lineCap='round';
  c.beginPath();c.moveTo(cx,y+h*.4);c.lineTo(x+3,y+h);c.moveTo(cx,y+h*.4);c.lineTo(x+w-3,y+h);c.moveTo(cx,y+h*.4);c.lineTo(cx,y+h);c.stroke();
  c.fillStyle='#1c1d22';c.beginPath();c.roundRect(x+w*.16,y+h*.04,w*.68,h*.42,3);c.fill();c.strokeStyle=ink;c.lineWidth=2;c.stroke();
  c.fillStyle='#3c4048';c.beginPath();c.arc(cx,y+h*.25,h*.13,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='rgba(255,255,255,.2)';c.beginPath();c.arc(cx-h*.04,y+h*.22,h*.04,0,Math.PI*2);c.fill();
 } else if(k==='table'){
  c.fillStyle='#33291f';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y+4,w,h*.5);c.strokeRect(x,y+4,w,h*.5);
  c.fillStyle='rgba(255,255,255,.09)';c.fillRect(x+2,y+6,w-4,3);
  c.strokeStyle='#221b14';c.lineWidth=4;for(const sx of [x+8,x+w-8]){c.beginPath();c.moveTo(sx,y+h*.5);c.lineTo(sx,y+h);c.stroke();}
  for(let i=0;i<3;i++){c.fillStyle='rgba(240,240,235,.75)';c.save();c.translate(x+10+i*w*.28,y+8);c.rotate(rand(-.3,.3));c.fillRect(0,0,w*.2,h*.26);c.restore();}
 } else if(k==='shutter'){
  c.fillStyle='#383b42';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);
  c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.5;for(let i=1;i<7;i++){c.beginPath();c.moveTo(x,y+i*h/7);c.lineTo(x+w,y+i*h/7);c.stroke();}
  c.fillStyle='rgba(200,16,46,.8)';c.fillRect(x+w*.22,y+h*.3,w*.56,h*.14);
  c.fillStyle='#f0f0f0';c.font='900 '+(h*.12|0)+'px system-ui';c.textAlign='center';c.fillText('사진관',cx,y+h*.41);
 } else if(k==='catalog'){
  c.fillStyle='#2e241b';c.strokeStyle=ink;c.lineWidth=2;c.fillRect(x,y,w,h);c.strokeRect(x,y,w,h);
  const cols=5,rows=2;for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){
   const dx2=x+3+i*(w-6)/cols,dy2=y+3+j*(h-6)/rows,dw=(w-6)/cols-2,dh=(h-6)/rows-2;
   c.fillStyle='#4a3a2c';c.fillRect(dx2,dy2,dw,dh);c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=1;c.strokeRect(dx2,dy2,dw,dh);
   c.fillStyle='#b8b0a0';c.fillRect(dx2+dw*.28,dy2+dh*.36,dw*.44,dh*.2);}
 }
 c.restore();
}

/* ---------- 장소별 색조/분위기 ---------- */
const VENUE_TONE=[
 {sky1:'#101116',sky2:'#1b1d24',floor:'#16171c',accent:'#c8102e',far:'#0a0b0f'},
 {sky1:'#0c0c10',sky2:'#17181d',floor:'#121317',accent:'#ff3b30',far:'#08080b'},
 {sky1:'#0c0d12',sky2:'#181a22',floor:'#13141a',accent:'#c8102e',far:'#07070a'},
 {sky1:'#0b1014',sky2:'#1a2228',floor:'#12171b',accent:'#c8102e',far:'#070b0e'},
 {sky1:'#0d1112',sky2:'#1a2223',floor:'#131919',accent:'#e01e36',far:'#070a0a'},
 {sky1:'#0f0d0c',sky2:'#1e1a18',floor:'#151210',accent:'#c8102e',far:'#090706'},
 {sky1:'#0c0a0c',sky2:'#1b161a',floor:'#120f12',accent:'#c8102e',far:'#070608'}
];

/* ---------- 장소별 배경 (게임플레이 정적 배경 · 오프스크린 캐시용) ---------- */
function paintVenue(c,ch,w,h){
 const T=VENUE_TONE[ch%7];const r=seeded(910+ch*53);
 c.save();
 // 알베도 보정: 라이트맵(multiply)에서 밝은 곳이 또렷이 드러나도록 누아르 명암비 확보
 try{c.filter='brightness(3.3) contrast(1.03)';}catch(e){}
 // 기본 하늘/벽 그라데이션
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,T.sky1);g.addColorStop(.55,T.sky2);g.addColorStop(1,T.floor);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 // 먼 실루엣 층
 c.save();
 if(ch===0){ // 폐교: 3층 교사 건물 · 부서진 창문
  c.fillStyle=T.far;c.fillRect(w*.02,h*.03,w*.96,h*.44);
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){const wx=w*.06+i*w*.13,wy=h*.07+j*h*.12;
   c.fillStyle=r()<.35?'rgba(200,16,46,.28)':'rgba(160,170,190,.13)';c.fillRect(wx,wy,w*.08,h*.075);
   c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=2;c.strokeRect(wx,wy,w*.08,h*.075);
   c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+w*.08,wy+h*.075);c.moveTo(wx+w*.08,wy);c.lineTo(wx,wy+h*.075);c.stroke();}
  c.fillStyle='rgba(200,16,46,.5)';c.fillRect(w*.4,h*.30,w*.2,h*.035);
  c.fillStyle='#e8e8e8';c.font='900 '+(h*.022|0)+'px system-ui';c.textAlign='center';c.fillText('서강분교',w*.5,h*.325);
 } else if(ch===1){ // 터널: 아치 입구 · 원근 리브 · 차선
  for(let i=0;i<5;i++){const t=i/5;c.strokeStyle=`rgba(120,125,135,${.28-t*.04})`;c.lineWidth=2+ (1-t)*5;
   c.beginPath();c.ellipse(w*.5,h*.52,w*(.28+t*.38),h*(.2+t*.3),0,Math.PI,Math.PI*2);c.stroke();}
  c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(w*.5,h*.52,w*.28,h*.2,0,Math.PI,Math.PI*2);c.fill();
  c.fillStyle='rgba(200,16,46,.34)';for(let i=0;i<8;i++){const ty=h*.16+i*h*.035;c.fillRect(w*.5-2+((i%2)?10:-10),ty,4,10);}
 } else if(ch===2){ // 0호선: 지하 터널 · 기둥 승강장 · 선로
  c.fillStyle=T.far;c.fillRect(0,h*.05,w,h*.35);
  c.fillStyle='rgba(200,16,46,.42)';c.fillRect(w*.55,h*.09,w*.36,h*.05);
  c.fillStyle='#f0f0f0';c.font='900 '+(h*.026|0)+'px system-ui';c.textAlign='center';c.fillText('0 호 선  ·  GHOST LINE',w*.73,h*.123);
  c.strokeStyle='rgba(180,185,195,.22)';c.lineWidth=2;c.beginPath();c.moveTo(0,h*.50);c.lineTo(w,h*.50);c.stroke();
  c.strokeStyle='rgba(200,16,46,.35)';c.lineWidth=3;c.setLineDash([14,12]);c.beginPath();c.moveTo(0,h*.92);c.lineTo(w,h*.92);c.stroke();c.setLineDash([]);
 } else if(ch===3){ // 안개 부두: 바다 수평선 · 먼 등대 · 목선 실루엣
  const mg=c.createLinearGradient(0,h*.10,0,h*.46);mg.addColorStop(0,'rgba(150,165,175,.20)');mg.addColorStop(1,'rgba(150,165,175,0)');
  c.fillStyle=mg;c.fillRect(0,h*.10,w,h*.36);
  c.fillStyle=T.far;c.fillRect(0,h*.43,w,h*.10);
  c.fillStyle='#0a0d10';c.fillRect(w*.84,h*.22,w*.025,h*.22);
  c.fillStyle='rgba(200,16,46,.7)';c.beginPath();c.arc(w*.852,h*.225,4,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(20,24,28,.9)';c.lineWidth=3;c.beginPath();c.moveTo(w*.1,h*.42);c.lineTo(w*.26,h*.42);c.lineTo(w*.22,h*.46);c.lineTo(w*.13,h*.46);c.closePath();c.stroke();
  c.beginPath();c.moveTo(w*.18,h*.42);c.lineTo(w*.18,h*.34);c.stroke();
 } else if(ch===4){ // 5호 병동: 복도 · 문 · 창
  c.fillStyle=T.far;c.fillRect(0,h*.06,w,h*.42);
  for(let i=0;i<5;i++){const dx2=w*(.06+i*.2);
   c.fillStyle='rgba(190,195,200,.13)';c.fillRect(dx2,h*.14,w*.12,h*.28);c.strokeStyle='rgba(0,0,0,.75)';c.lineWidth=2;c.strokeRect(dx2,h*.14,w*.12,h*.28);
   c.fillStyle='rgba(224,30,54,.4)';c.fillRect(dx2+w*.05,h*.137,w*.025,h*.02);}
  c.fillStyle='#e8e8e8';c.font='900 '+(h*.026|0)+'px system-ui';c.textAlign='center';c.fillText('5 호  병 동',w*.5,h*.10);
 } else if(ch===5){ // 골목 사진관: 좁은 골목 · 간판 · 빨랫줄 사진들
  c.fillStyle=T.far;c.fillRect(0,h*.02,w*.30,h*.48);c.fillRect(w*.7,h*.02,w*.3,h*.48);
  c.fillStyle='#23201d';c.fillRect(w*.30,h*.10,w*.4,h*.36);
  c.fillStyle='rgba(200,16,46,.6)';c.fillRect(w*.36,h*.16,w*.28,h*.07);
  c.fillStyle='#f5f5f5';c.font='900 '+(h*.036|0)+'px system-ui';c.textAlign='center';c.fillText('사 진 관',w*.5,h*.213);
  c.strokeStyle='rgba(200,200,200,.35)';c.lineWidth=1.5;c.beginPath();c.moveTo(w*.02,h*.12);c.quadraticCurveTo(w*.5,h*.17,w*.98,h*.10);c.stroke();
  for(let i=0;i<7;i++){const t=i/7,px=lerp(w*.06,w*.94,t),py=h*.12+Math.sin(t*Math.PI)*h*.035+2;
   c.fillStyle='rgba(225,225,220,.7)';c.fillRect(px-6,py,12,15);c.strokeStyle='rgba(0,0,0,.6)';c.strokeRect(px-6,py,12,15);}
 } else { // 기록관: 거대 서가 벽 · 시계 3:00 · 부유하는 종이
  c.fillStyle=T.far;c.fillRect(0,0,w,h*.47);
  for(let i=0;i<12;i++){const sx=w*i/12;c.fillStyle='rgba(255,255,255,.045)';c.fillRect(sx+2,h*.04,w/12-5,h*.4);
   for(let j=0;j<9;j++){c.fillStyle=`rgba(${160+r()*60|0},${150+r()*50|0},${140+r()*40|0},.18)`;const bh=h*.03+r()*h*.02;c.fillRect(sx+4+j%2*3,h*.05+j*h*.044,Math.max(3,w/12-9),bh);}}
  // 시계
  c.fillStyle='#15131a';c.beginPath();c.arc(w*.5,h*.15,h*.085,0,Math.PI*2);c.fill();
  c.strokeStyle='rgba(232,228,220,.8)';c.lineWidth=3;c.stroke();
  c.lineWidth=2;for(let i=0;i<12;i++){const a=i/12*Math.PI*2;c.beginPath();c.moveTo(w*.5+Math.cos(a)*h*.066,h*.15+Math.sin(a)*h*.066);c.lineTo(w*.5+Math.cos(a)*h*.076,h*.15+Math.sin(a)*h*.076);c.stroke();}
  c.lineWidth=3.5;c.beginPath();c.moveTo(w*.5,h*.15);c.lineTo(w*.5,h*.15-h*.06);c.stroke();
  c.beginPath();c.moveTo(w*.5,h*.15);c.lineTo(w*.5+h*.05,h*.15);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(w*.5,h*.15,4,0,Math.PI*2);c.fill();
  // 바닥 붉은 봉인 원
  c.strokeStyle='rgba(200,16,46,.42)';c.lineWidth=3;c.beginPath();c.ellipse(w*.5,h*.80,w*.30,h*.11,0,0,Math.PI*2);c.stroke();
  c.lineWidth=1.5;c.setLineDash([8,10]);c.beginPath();c.ellipse(w*.5,h*.80,w*.24,h*.085,0,0,Math.PI*2);c.stroke();c.setLineDash([]);
 }
 c.restore();
 // 바닥 면 (원근 격자 + 얼룩)
 const fg=c.createLinearGradient(0,h*.42,0,h);fg.addColorStop(0,mix(T.floor,'#ffffff',.06));fg.addColorStop(1,mix(T.floor,'#000000',.25));
 c.fillStyle=fg;c.fillRect(0,h*.44,w,h*.56);
 c.strokeStyle='rgba(255,255,255,.05)';c.lineWidth=1;
 for(let i=0;i<9;i++){const yy=h*(.46+i*.065);c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
 const vpx=w/2;for(let i=-5;i<=5;i++){c.beginPath();c.moveTo(vpx+i*w*.09,h*.44);c.lineTo(vpx+i*w*.24,h);c.stroke();}
 // 바닥 얼룩/하프톤 점
 for(let i=0;i<70;i++){const gx=r()*w,gy=h*(.45+r()*.55);c.fillStyle=r()<.16?`rgba(200,16,46,${.10+r()*.16})`:'rgba(0,0,0,.22)';
  c.beginPath();c.ellipse(gx,gy,2+r()*10,1+r()*4,r()*3,0,Math.PI*2);c.fill();}
 // 장애물(벽체)
 const walls=wallRects(ch,w,h);
 walls.forEach((wr,i)=>drawObstacle(c,wr.kind,wr.x,wr.y,wr.w,wr.h,ch,i+1));
 c.restore();
 // 전경 비네트(정적)
 const vg=c.createRadialGradient(w/2,h*.46,Math.min(w,h)*.30,w/2,h*.5,Math.max(w,h)*.72);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.5)');
 c.fillStyle=vg;c.fillRect(0,0,w,h);
 halftoneOverlay(c,0,0,w,h,5,1.15,.16);
}

/* ---------- 장소별 동적 발광/분위기 (가산 합성 · 매 프레임) ---------- */
function paintVenueAccents(c,ch,w,h,t){
 c.save();c.globalCompositeOperation='lighter';
 if(ch===0){ // 붉은 비상등 깜빡임 + 창문 달빛
  const fl=.55+.45*Math.abs(Math.sin(t*1.7));
  drawGlow(c,w*.5,h*.318,w*.22,'#c8102e',.32*fl);
  c.fillStyle=`rgba(200,16,46,${.6*fl})`;c.fillRect(w*.40,h*.30,w*.20,h*.035);
 } else if(ch===1){ // 터널 경고등 + 차량 비상등
  const fl=Math.sin(t*4)>0?1:.15;
  drawGlow(c,w*.12,h*.12,w*.35,'#ff3b30',.28*(Math.sin(t*2.2)*.5+.5));
  drawGlow(c,w*.24,h*.405,w*.09,'#ffb347',.22*fl);
  c.fillStyle=`rgba(255,60,40,${.65*fl})`;c.fillRect(w*.18,h*.44,w*.045,h*.018);
 } else if(ch===2){ // 0호선 조명 가물거림 + 전광판
  const fl=(Math.sin(t*9)>-.6?1:.3)*(.7+.3*Math.sin(t*1.3));
  drawGlow(c,w*.7,h*.46,w*.5,'#dfe3ea',.16*fl);
  drawGlow(c,w*.73,h*.115,w*.24,'#c8102e',.30*(Math.sin(t*3.1)>.9?.4:1));
  c.fillStyle=`rgba(200,16,46,${.55*fl})`;c.fillRect(w*.55,h*.09,w*.36,h*.05);
 } else if(ch===3){ // 부두 붉은 등롱 + 안개
  for(const [lx,ly] of [[w*.855,h*.225],[w*.48,h*.30],[w*.16,h*.26]]){const fl=.7+.3*Math.sin(t*1.9+lx);
   drawGlow(c,lx,ly,w*.09,'#e0303a',.34*fl);}
  const fg=c.createLinearGradient(0,h*.36,0,h*.52);fg.addColorStop(0,'rgba(150,165,175,0)');fg.addColorStop(.5,'rgba(150,165,175,.16)');fg.addColorStop(1,'rgba(150,165,175,0)');
  c.fillStyle=fg;c.fillRect(0,h*.36,w,h*.18);
 } else if(ch===4){ // 수술실 붉은 램프 + 병동 야간등
  const fl=.6+.4*Math.sin(t*1.4);
  drawGlow(c,w*.5,h*.21,w*.22,'#e01e36',.30*fl);
  drawGlow(c,w*.5,h*.10,w*.35,'#cfd6dc',.14);
 } else if(ch===5){ // 암실 붉은 등 + 번쩍이는 카메라
  const fl=.65+.35*Math.sin(t*2.3);
  drawGlow(c,w*.845,h*.25,w*.14,'#e01e36',.45*fl);
  if(Math.sin(t*1.1)>.985)drawGlow(c,w*.395,h*.345,w*.3,'#ffffff',.8);
 } else { // 기록관 촛불/봉인
  const fl=.7+.3*Math.sin(t*2.7);
  drawGlow(c,w*.5,h*.80,w*.34,'#c8102e',.26*fl);
  drawGlow(c,w*.5,h*.15,w*.15,'#e8e0d0',.14*fl);
  // 부유하는 종이 몇 장
  for(let i=0;i<5;i++){const px=w*(.15+((i*0.19+t*.014)%0.72)),py=h*(.30+Math.sin(t*.7+i*2)*.06+i*.02);
   c.save();c.translate(px,py);c.rotate(Math.sin(t*.9+i)*.5);c.fillStyle='rgba(232,228,218,.22)';c.fillRect(-7,-9,14,18);c.restore();}
 }
 c.restore();
}


/* =====================================================================
   초상화 (스토리 컷신) — who × 감정(emo)
   ===================================================================== */
const WHO={
 narrator:{name:'',narr:true},
 seowoo:{name:'서우',role:'민속학 수사관'},
 tape0:{name:'테이프-0',role:'녹음기 속 조수',ghost:true},
 haneul:{name:'하늘',role:'서강분교 출석부 소녀',ghost:true},
 taesik:{name:'태식',role:'북악 지하차도 막장 인부',ghost:true},
 mansu:{name:'만수',role:'0호선 막차 기관사',ghost:true},
 deoksu:{name:'덕수',role:'안개 부두 뱃사공',ghost:true},
 miran:{name:'미란',role:'5호 병동 야간 간호사',ghost:true},
 gwangseok:{name:'광석',role:'골목 사진관 주인',ghost:true},
 seoyeon:{name:'서연',role:'첫 번째 괴담 수집가 · 일곱 번째 괴담',ghost:true},
 director:{name:'노 관장',role:'기록관 관장'}
};
const PCFG={
 seowoo:{skin:'#e6d6c8',hair:'#14141a',hs:'bob',coat:'#25252d',coat2:'#3a3a46',acc:'#c8102e',accs:'scarf recorder'},
 haneul:{skin:'#d8d3cf',hair:'#0c0c10',hs:'long',coat:'#232a40',coat2:'#39415c',acc:'#c8102e',accs:'ribbon nametag',child:1,ghost:1},
 taesik:{skin:'#c6ae98',hair:'#1c1c1b',hs:'helmet',coat:'#33332e',coat2:'#4a4a42',acc:'#d9a520',accs:'stubble vest',ghost:1},
 mansu:{skin:'#cbb6a1',hair:'#9a9a9a',hs:'cap',coat:'#1b2130',coat2:'#2c3550',acc:'#c8102e',accs:'mustache band',ghost:1},
 deoksu:{skin:'#bda690',hair:'#d0d0d0',hs:'rainhat',coat:'#2a3134',coat2:'#3d474b',acc:'#c8102e',accs:'beard',ghost:1},
 miran:{skin:'#e0d2ce',hair:'#241c22',hs:'bun',coat:'#dfe1e4',coat2:'#b9bdc4',acc:'#c8102e',accs:'mask nurse',ghost:1},
 gwangseok:{skin:'#cbb49e',hair:'#5e5e5e',hs:'flatcap',coat:'#3a3229',coat2:'#54483b',acc:'#c8102e',accs:'glasses camera',ghost:1},
 seoyeon:{skin:'#e2d5ce',hair:'#131318',hs:'bob',coat:'#4a2a33',coat2:'#6b3b46',acc:'#c8102e',accs:'ribbon cassette',child:1,ghost:1},
 director:{skin:'#bfb0a0',hair:'#cfcfcf',hs:'slick',coat:'#17171c',coat2:'#2a2a33',acc:'#c8102e',accs:'glasses tie'}
};

/* 감정별 눈·눈썹·입 */
function drawEmoFace(c,emo,t,base){
 const ink='#14141a';const ex=base.eyeX||22,ey=base.eyeY||2,er=base.eyeR||8;
 c.save();c.lineCap='round';c.lineJoin='round';
 const ghost=(emo==='corrupt'||emo==='glitch');
 // 눈
 for(const s of [-1,1]){
  const x=s*ex;
  if(emo==='smile'||emo==='warm'){c.strokeStyle=ink;c.lineWidth=3.2;c.beginPath();c.arc(x,ey+2,er*.9,Math.PI*1.1,Math.PI*1.9);c.stroke();}
  else if(ghost){
   c.fillStyle='#0a0a0d';c.beginPath();c.ellipse(x,ey,er*1.15,er*1.3,0,0,Math.PI*2);c.fill();
   c.fillStyle='#e01e36';c.beginPath();c.arc(x+ (Math.sin(t*2+s)*1.5),ey,er*.42,0,Math.PI*2);c.fill();
   c.fillStyle='#ffb0b0';c.beginPath();c.arc(x-2,ey-2,1.6,0,Math.PI*2);c.fill();
  } else if(emo==='shock'){
   c.fillStyle='#fafafa';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.arc(x,ey,er*1.25,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=ink;c.beginPath();c.arc(x,ey,er*.4,0,Math.PI*2);c.fill();
  } else {
   const narrow=emo==='focus'||emo==='resolve'||emo==='angry'?er*.62:er*(emo==='sad'?1.05:1);
   c.fillStyle='#fafafa';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.ellipse(x,ey,er*.92,narrow,0,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#2a2018';c.beginPath();c.ellipse(x+(base.look||0),ey+ (emo==='sad'?1:0),er*.52,narrow*.78,0,0,Math.PI*2);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(x-2.2+ (base.look||0),ey-2.4,1.8,0,Math.PI*2);c.fill();
  }
 }
 // 눈썹
 c.strokeStyle=ink;c.lineWidth=3;c.lineCap='round';
 const by=ey-er*1.75;
 if(emo==='angry'||emo==='corrupt'){c.beginPath();c.moveTo(-ex-er,by+2);c.lineTo(-ex+er*.5,by+er*.7);c.moveTo(ex+er,by+2);c.lineTo(ex-er*.5,by+er*.7);c.stroke();}
 else if(emo==='sad'||emo==='warn'){c.beginPath();c.moveTo(-ex-er,by+er*.6);c.lineTo(-ex+er*.4,by+1);c.moveTo(ex+er,by+er*.6);c.lineTo(ex-er*.4,by+1);c.stroke();}
 else if(emo==='focus'||emo==='resolve'){c.beginPath();c.moveTo(-ex-er,by+er*.2);c.lineTo(-ex+er*.6,by+er*.5);c.moveTo(ex+er,by+er*.2);c.lineTo(ex-er*.6,by+er*.5);c.stroke();}
 else if(emo==='shock'){c.beginPath();c.moveTo(-ex-er,by-er*.5);c.lineTo(-ex+er*.5,by-er*.6);c.moveTo(ex+er,by-er*.5);c.lineTo(ex-er*.5,by-er*.6);c.stroke();}
 else {c.beginPath();c.moveTo(-ex-er*.9,by+er*.15);c.quadraticCurveTo(-ex,by-er*.3,-ex+er*.7,by+er*.15);c.moveTo(ex+er*.9,by+er*.15);c.quadraticCurveTo(ex,by-er*.3,ex-er*.7,by+er*.15);c.stroke();}
 // 입
 const my=base.mouthY||40;
 c.lineWidth=3.2;c.strokeStyle=ink;
 if(emo==='smile'||emo==='warm'){c.beginPath();c.arc(0,my-4,12,.15*Math.PI,.85*Math.PI);c.stroke();}
 else if(emo==='sad'){c.beginPath();c.arc(0,my+6,10,Math.PI*1.15,Math.PI*1.85);c.stroke();}
 else if(emo==='shock'){c.fillStyle='#1c1014';c.beginPath();c.ellipse(0,my+2,6,9,0,0,Math.PI*2);c.fill();c.stroke();}
 else if(emo==='angry'||emo==='corrupt'){c.fillStyle='#1a0c10';c.beginPath();c.moveTo(-16,my);c.lineTo(16,my);c.lineTo(11,my+10);c.lineTo(-11,my+10);c.closePath();c.fill();c.stroke();
  c.fillStyle='#f0f0f0';for(let i=-2;i<=2;i++)c.fillRect(i*5-2,my+1,4,4);}
 else if(emo==='focus'||emo==='resolve'){c.beginPath();c.moveTo(-9,my+3);c.lineTo(9,my+3);c.stroke();}
 else if(emo==='warn'){c.beginPath();c.moveTo(-11,my+2);c.quadraticCurveTo(-5,my-2,0,my+2);c.quadraticCurveTo(5,my+6,11,my+2);c.stroke();}
 else {c.beginPath();c.moveTo(-8,my+2);c.lineTo(8,my+2);c.stroke();}
 // 눈물 · 땀
 if(emo==='sad'){c.fillStyle='rgba(180,225,255,.85)';c.beginPath();c.ellipse(-ex-2,ey+er+8+Math.sin(t*3)*2,2.4,4,0,0,Math.PI*2);c.fill();}
 if(emo==='warn'){c.fillStyle='rgba(200,235,255,.85)';c.beginPath();c.moveTo(er*2.3,by-4);c.quadraticCurveTo(er*2.9,by+6,er*2.3,by+10);c.quadraticCurveTo(er*1.8,by+6,er*2.3,by-4);c.fill();}
 // 붉은 글로우(원귀)
 if(ghost){c.globalCompositeOperation='lighter';for(const s of [-1,1])drawGlow(c,s*ex,ey,er*2.6,'#e01e36',.35);}
 c.restore();
}

/* 인간형 초상화 (로컬 좌표: 머리 중심 0,0 · 단위 1 ≈ 1px, 호출부에서 스케일) */
function drawHumanPortrait(c,who,emo,t){
 const C=PCFG[who];if(!C)return;
 const child=C.child?0.86:1;
 const ink='#0f0f14';
 c.save();c.lineCap='round';c.lineJoin='round';
 // 어깨/코트
 const cy=child*58;
 const cg=c.createLinearGradient(0,cy,0,cy+190);cg.addColorStop(0,mix(C.coat,'#ffffff',.16));cg.addColorStop(.5,C.coat);cg.addColorStop(1,mix(C.coat,'#000000',.4));
 c.fillStyle=cg;c.strokeStyle=ink;c.lineWidth=3;
 const sw=96*child;
 c.beginPath();c.moveTo(-sw,250);c.quadraticCurveTo(-sw-4,cy+22,-sw*.42,cy);c.lineTo(sw*.42,cy);c.quadraticCurveTo(sw+4,cy+22,sw,250);c.closePath();c.fill();c.stroke();
 // 옷깃
 c.fillStyle=C.coat2;
 c.beginPath();c.moveTo(-sw*.42,cy);c.lineTo(-12,cy+62);c.lineTo(-46,cy+56);c.lineTo(-sw*.62,cy+14);c.closePath();c.fill();c.stroke();
 c.beginPath();c.moveTo(sw*.42,cy);c.lineTo(12,cy+62);c.lineTo(46,cy+56);c.lineTo(sw*.62,cy+14);c.closePath();c.fill();c.stroke();
 // 안쪽 셔츠
 c.fillStyle='#d8d8d8';c.beginPath();c.moveTo(-12,cy+62);c.lineTo(0,cy+118);c.lineTo(12,cy+62);c.closePath();c.fill();
 // 액세서리: 스카프
 if(C.accs.includes('scarf')){c.fillStyle=C.acc;c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.roundRect(-46*child,cy-8,92*child,26,10);c.fill();c.stroke();
  const sw2=Math.sin(t*2.2)*4;
  c.beginPath();c.moveTo(30*child,cy+12);c.quadraticCurveTo(46+sw2,cy+56,34+sw2,cy+98);c.lineTo(52+sw2,cy+96);c.quadraticCurveTo(62+sw2,cy+50,44*child,cy+12);c.closePath();c.fill();c.stroke();}
 // 넥타이
 if(C.accs.includes('tie')){c.fillStyle=C.acc;c.beginPath();c.moveTo(-7,cy+62);c.lineTo(7,cy+62);c.lineTo(11,cy+130);c.lineTo(0,cy+146);c.lineTo(-11,cy+130);c.closePath();c.fill();c.stroke();}
 // 조끼(작업복)
 if(C.accs.includes('vest')){c.fillStyle='rgba(200,16,46,.75)';c.fillRect(-sw*.8,cy+70,sw*1.6,14);c.fillRect(-sw*.7,cy+92,sw*.22,60);c.fillRect(sw*.48,cy+92,sw*.22,60);}
 // 목
 c.fillStyle=mix(C.skin,'#000000',.12);c.strokeStyle=ink;c.lineWidth=3;
 c.beginPath();c.roundRect(-15*child,cy-16,30*child,26,8);c.fill();c.stroke();
 // 머리 뒤 머리카락(장발)
 if(C.hs==='long'||C.hs==='bob'){c.fillStyle=C.hair;c.strokeStyle=ink;c.lineWidth=3;
  if(C.hs==='long'){c.beginPath();c.moveTo(-52*child,-8);c.quadraticCurveTo(-62*child,70,-40*child,120);c.lineTo(40*child,120);c.quadraticCurveTo(62*child,70,52*child,-8);c.closePath();c.fill();c.stroke();}
  else{c.beginPath();c.moveTo(-50*child,-6);c.quadraticCurveTo(-58*child,34,-42*child,52);c.lineTo(42*child,52);c.quadraticCurveTo(58*child,34,50*child,-6);c.closePath();c.fill();c.stroke();}}
 // 귀
 c.fillStyle=mix(C.skin,'#000000',.08);c.strokeStyle=ink;c.lineWidth=2.5;
 for(const s of [-1,1]){c.beginPath();c.ellipse(s*45*child,6,8,13,0,0,Math.PI*2);c.fill();c.stroke();}
 // 얼굴 (둥근 사각 턱)
 c.fillStyle=C.skin;c.strokeStyle=ink;c.lineWidth=3;
 c.beginPath();c.moveTo(-44*child,-20);c.quadraticCurveTo(-46*child,-56,-0*child,-58*child);c.quadraticCurveTo(46*child,-56,44*child,-20);
 c.quadraticCurveTo(46*child,30,20*child,52*child);c.quadraticCurveTo(0,62*child,0,62*child);c.quadraticCurveTo(0,62*child,-20*child,52*child);c.quadraticCurveTo(-46*child,30,-44*child,-20);c.closePath();c.fill();c.stroke();
 // 볼 홍조/그림자
 c.fillStyle='rgba(0,0,0,.08)';c.beginPath();c.ellipse(26*child,26,16,8,.2,0,Math.PI*2);c.fill();
 // 머리카락 앞
 c.fillStyle=C.hair;c.strokeStyle=ink;c.lineWidth=3;
 if(C.hs==='bob'){c.beginPath();c.moveTo(-48*child,-18);c.quadraticCurveTo(-54*child,-64,0,-64*child);c.quadraticCurveTo(54*child,-64,48*child,-18);
   c.quadraticCurveTo(36*child,-40,18*child,-36);c.quadraticCurveTo(0,-52,-16*child,-38);c.quadraticCurveTo(-34*child,-44,-48*child,-18);c.closePath();c.fill();c.stroke();}
 else if(C.hs==='long'){c.beginPath();c.moveTo(-50*child,-14);c.quadraticCurveTo(-54*child,-66,0,-66*child);c.quadraticCurveTo(54*child,-66,50*child,-14);
   c.quadraticCurveTo(40*child,-30,30*child,-44);c.lineTo(26*child,-14);c.lineTo(16*child,-44);c.lineTo(4*child,-12);c.lineTo(-8*child,-44);c.lineTo(-20*child,-14);c.lineTo(-30*child,-44);c.quadraticCurveTo(-40*child,-30,-50*child,-14);c.closePath();c.fill();c.stroke();}
 else if(C.hs==='bun'){c.beginPath();c.moveTo(-47*child,-20);c.quadraticCurveTo(-52*child,-62,0,-62*child);c.quadraticCurveTo(52*child,-62,47*child,-20);c.quadraticCurveTo(36*child,-42,0,-44);c.quadraticCurveTo(-36*child,-42,-47*child,-20);c.closePath();c.fill();c.stroke();
   c.beginPath();c.arc(0,-70*child,20*child,0,Math.PI*2);c.fill();c.stroke();}
 else if(C.hs==='slick'){c.beginPath();c.moveTo(-46*child,-22);c.quadraticCurveTo(-52*child,-60,0,-60*child);c.quadraticCurveTo(52*child,-60,46*child,-22);c.quadraticCurveTo(24*child,-46,-46*child,-22);c.closePath();c.fill();c.stroke();}
 else if(C.hs==='flatcap'||C.hs==='cap'){ // 모자
   c.beginPath();c.ellipse(-2,-58*child,54*child,24*child,0,Math.PI,0);c.closePath();c.fill();c.stroke();
   if(C.hs==='flatcap'){c.fillStyle=mix(C.hair,'#000',.2);c.beginPath();c.ellipse(30*child,-50*child,40*child,9,0.08,0,Math.PI);c.fill();c.stroke();}
   else{c.fillStyle='#101014';c.beginPath();c.ellipse(34*child,-48*child,42*child,10,0.05,0,Math.PI);c.fill();c.stroke();
    c.fillStyle=C.acc;c.fillRect(-30*child,-78*child,60*child,12);c.strokeStyle=ink;c.strokeRect(-30*child,-78*child,60*child,12);}
   c.fillStyle=C.hair;c.beginPath();c.moveTo(-46*child,-30);c.lineTo(-42*child,-20);c.lineTo(42*child,-20);c.lineTo(46*child,-30);c.closePath();c.fill();}
 else if(C.hs==='helmet'){ // 안전모 + 램프
   c.fillStyle='#d9a520';c.strokeStyle=ink;c.lineWidth=3;c.beginPath();c.arc(0,-38*child,50*child,Math.PI,0);c.lineTo(52*child,-30);c.lineTo(-52*child,-30);c.closePath();c.fill();c.stroke();
   c.fillStyle='#f2d37a';c.fillRect(-6,-84*child,12,40*child);
   c.fillStyle='#1c1c20';c.beginPath();c.arc(0,-74*child,14*child,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#fff3b0';c.beginPath();c.arc(0,-74*child,6*child,0,Math.PI*2);c.fill();}
 else if(C.hs==='rainhat'){ // 삿갓
   c.fillStyle='#8a7a58';c.strokeStyle=ink;c.lineWidth=3;
   c.beginPath();c.moveTo(0,-104*child);c.lineTo(86*child,-16);c.quadraticCurveTo(0,-30,-86*child,-16);c.closePath();c.fill();c.stroke();
   c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1.5;for(let i=-3;i<=3;i++){c.beginPath();c.moveTo(0,-104*child);c.lineTo(i*24*child,-20);c.stroke();}
   c.fillStyle=C.hair;c.beginPath();c.moveTo(-42*child,-26);c.lineTo(-38*child,-14);c.lineTo(38*child,-14);c.lineTo(42*child,-26);c.closePath();c.fill();}
 // 눈/코/입
 drawEmoFace(c,SCALE_EMO(emo),t,{eyeX:21*child,eyeY:4,mouthY:38*child,eyeR:8.6*child,look:(who==='seowoo'?1:0)});
 // 코
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2.2;c.beginPath();c.moveTo(2,14);c.lineTo(-2,22);c.lineTo(4,23);c.stroke();
 // 액세서리: 안경
 if(C.accs.includes('glasses')){c.strokeStyle=ink;c.lineWidth=2.6;
  c.beginPath();c.arc(-21*child,4,16*child,0,Math.PI*2);c.stroke();c.beginPath();c.arc(21*child,4,16*child,0,Math.PI*2);c.stroke();
  c.beginPath();c.moveTo(-5*child,4);c.lineTo(5*child,4);c.stroke();
  c.fillStyle='rgba(220,230,240,.14)';c.beginPath();c.arc(-21*child,4,15*child,0,Math.PI*2);c.fill();c.beginPath();c.arc(21*child,4,15*child,0,Math.PI*2);c.fill();}
 // 액세서리: 수염
 if(C.accs.includes('beard')){c.fillStyle=C.hair;c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.moveTo(-26*child,40*child);c.quadraticCurveTo(0,78*child,26*child,40*child);c.quadraticCurveTo(14*child,58*child,0,56*child);c.quadraticCurveTo(-14*child,58*child,-26*child,40*child);c.closePath();c.fill();c.stroke();}
 if(C.accs.includes('mustache')){c.fillStyle=C.hair;c.beginPath();c.roundRect(-20*child,28*child,40*child,9*child,4);c.fill();}
 if(C.accs.includes('stubble')){c.fillStyle='rgba(20,20,20,.28)';c.beginPath();c.ellipse(0,44*child,26*child,14*child,0,0,Math.PI*2);c.fill();}
 // 액세서리: 리본
 if(C.accs.includes('ribbon')){c.fillStyle=C.acc;c.strokeStyle=ink;c.lineWidth=2.5;
  c.save();c.translate(36*child,-44*child);c.rotate(.4);
  c.beginPath();c.moveTo(0,0);c.lineTo(-16,-11);c.lineTo(-16,11);c.closePath();c.fill();c.stroke();
  c.beginPath();c.moveTo(0,0);c.lineTo(18,-9);c.lineTo(18,11);c.closePath();c.fill();c.stroke();c.restore();}
 // 액세서리: 이름표
 if(C.accs.includes('nametag')){c.fillStyle='#f0f0f0';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.roundRect(-16*child,cy+74,32*child,18,4);c.fill();c.stroke();
  c.fillStyle='#c8102e';c.fillRect(-12*child,cy+79,24*child,3);c.fillStyle='#333';c.fillRect(-10*child,cy+85,20*child,3);}
 // 액세서리: 녹음기
 if(C.accs.includes('recorder')){c.fillStyle='#1e1e24';c.strokeStyle=ink;c.lineWidth=2.5;
  c.beginPath();c.roundRect(-sw*.46,cy+78,54,34,6);c.fill();c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(-sw*.46+14,cy+95,5,0,Math.PI*2);c.fill();
  c.fillStyle='#9aa0aa';c.fillRect(-sw*.46+24,cy+86,22,6);c.fillRect(-sw*.46+24,cy+96,22,6);}
 // 액세서리: 카메라 목걸이
 if(C.accs.includes('camera')){c.strokeStyle='#1a1a1a';c.lineWidth=3;c.beginPath();c.moveTo(-30*child,cy+4);c.quadraticCurveTo(0,cy+80,30*child,cy+4);c.stroke();
  c.fillStyle='#17171c';c.beginPath();c.roundRect(-26,cy+72,52,34,5);c.fill();c.strokeStyle=ink;c.stroke();
  c.fillStyle='#3c4048';c.beginPath();c.arc(0,cy+89,11,0,Math.PI*2);c.fill();c.stroke();}
 // 액세서리: 마스크(턱에 내린 수술 마스크)
 if(C.accs.includes('mask')){c.fillStyle='#cfd6dc';c.strokeStyle=ink;c.lineWidth=2;c.beginPath();c.roundRect(-22*child,46*child,44*child,22*child,6);c.fill();c.stroke();}
 if(C.accs.includes('nurse')){c.fillStyle='#f5f5f5';c.strokeStyle=ink;c.lineWidth=2.5;c.beginPath();c.roundRect(-30*child,-72*child,60*child,20,5);c.fill();c.stroke();
  c.fillStyle='#c8102e';c.fillRect(-3,-66*child,6,12);c.fillRect(-7,-62*child,14,4);}
 // 테이프-0 카세트(서연 액세서리)
 if(C.accs.includes('cassette')){c.fillStyle='#1a1a20';c.strokeStyle=ink;c.lineWidth=2.5;c.beginPath();c.roundRect(-30,cy+84,60,36,6);c.fill();c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(-12,cy+102,5,0,Math.PI*2);c.fill();c.beginPath();c.arc(12,cy+102,5,0,Math.PI*2);c.fill();
  c.fillStyle='#e8e8e8';c.font='900 11px system-ui';c.textAlign='center';c.fillText('0',0,cy+92+22);}
 // 원귀(저승) 톤: 창백한 덧칠
 if(C.ghost&&(emo==='corrupt'||emo==='glitch')){c.fillStyle='rgba(8,8,12,.28)';c.beginPath();c.ellipse(0,-10,52*child,66*child,0,0,Math.PI*2);c.fill();}
 c.restore();
}
function SCALE_EMO(e){return e||'calm';}

/* 테이프-0: 카세트와 스펙트럴 파형 */
function drawTape0Portrait(c,emo,t){
 const ink='#0e0e12';c.save();
 const glitch=emo==='glitch';
 const tilt=Math.sin(t*1.4)*.03;
 c.rotate(-.16+tilt);
 // 히스 오라
 drawGlow(c,0,10,230,emo==='warm'?'#ffb347':emo==='sad'?'#7a8aa0':'#c8102e',glitch?.55:.3);
 // 카세트 몸체
 const gr=c.createLinearGradient(0,-110,0,110);gr.addColorStop(0,'#3a3a44');gr.addColorStop(.5,'#22222a');gr.addColorStop(1,'#121216');
 c.fillStyle=gr;c.strokeStyle='#f0f0f0';c.lineWidth=4;
 c.beginPath();c.roundRect(-170,-100,340,200,18);c.fill();c.stroke();
 // 라벨
 c.fillStyle='#e8e4d8';c.beginPath();c.roundRect(-150,-80,300,62,6);c.fill();
 c.fillStyle='#c8102e';c.fillRect(-150,-36,300,10);
 c.fillStyle='#141418';c.font='900 30px "Courier New",monospace';c.textAlign='left';c.fillText('TAPE-0',-138,-46);
 c.font='700 13px "Courier New",monospace';c.fillText('괴담 수집 · 새벽 3:00',-140,-22);
 // 창
 c.fillStyle='#0c0c10';c.beginPath();c.roundRect(-110,-6,220,76,10);c.fill();c.strokeStyle='#55555f';c.lineWidth=3;c.stroke();
 // 릴
 for(const [rx,ph] of [[-56,0],[56,Math.PI]]){
  c.fillStyle='#2a2a32';c.beginPath();c.arc(rx,32,30,0,Math.PI*2);c.fill();
  c.strokeStyle='#d0d0d8';c.lineWidth=2.5;c.beginPath();c.arc(rx,32,30,0,Math.PI*2);c.stroke();
  c.save();c.translate(rx,32);c.rotate(t*(emo==='warm'?2.2:3.6)+ph);
  c.fillStyle='#c8102e';for(let i=0;i<6;i++){c.rotate(Math.PI/3);c.fillRect(-3,-27,6,12);}
  c.fillStyle='#e8e8e8';c.beginPath();c.arc(0,0,8,0,Math.PI*2);c.fill();c.restore();
 }
 // 스펙트럴 파형 (머리 위)
 c.strokeStyle=emo==='warm'?'#ffd28a':emo==='sad'?'#9fb4c7':'#ff5566';c.lineWidth=3;c.beginPath();
 for(let i=0;i<=60;i++){const x=-150+i*5;const amp=emo==='warm'?14:emo==='glitch'?38:22;const y=-128+Math.sin(i*.6+t*8)*amp*(Math.sin(i*.21+t*2)*.5+.5);i?c.lineTo(x,y):c.moveTo(x,y);}
 c.stroke();
 // 상태 LED
 c.fillStyle=(Math.sin(t*6)>0)?'#ff3044':'#5a0a12';c.beginPath();c.arc(140,60,7,0,Math.PI*2);c.fill();
 if(glitch){c.fillStyle='rgba(255,255,255,.14)';for(let i=0;i<7;i++){const y=-100+Math.random()*200;c.fillRect(-170+Math.random()*40,y,120+Math.random()*140,3);}}
 c.restore();
}

/* 스토리 배경 (시네마틱 · 매 프레임 벡터) */
function paintStoryBg(c,bg,w,h,t){
 const id=bg;
 const rid=({prologue:0,school:0,tunnel:1,subway0:2,pier:3,ward:4,studio:5,archive:6,void:6})[id]??0;
 const T=VENUE_TONE[rid];
 if(id==='void'){c.fillStyle='#050507';c.fillRect(0,0,w,h);
  drawGlow(c,w*.5,h*.45,w*.6,'#c8102e',.18);halftoneOverlay(c,0,0,w,h,5,1.15,.22);return;}
 c.save();
 // 기본 하늘
 const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,T.sky1);g.addColorStop(.6,T.sky2);g.addColorStop(1,T.floor);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 const r=seeded(31+rid*97);
 if(id==='prologue'){
  // 비 오는 새벽 골목 · 기록관 입구 · 3시의 시계탑
  c.fillStyle='#0b0b10';c.fillRect(0,h*.05,w*.22,h*.9);c.fillRect(w*.78,h*.02,w*.22,h*.93);
  for(let i=0;i<10;i++){const wy=h*(.10+i*.085);c.fillStyle=r()<.3?'rgba(224,30,54,.25)':'rgba(220,225,235,.08)';c.fillRect(w*.03,h*.09+i*h*.09,w*.05,h*.055);c.fillRect(w*.84,h*.11+i*h*.09,w*.05,h*.055);}
  c.fillStyle='#15151b';c.fillRect(w*.24,h*.18,w*.52,h*.62);
  c.fillStyle='#0e0e13';c.beginPath();c.moveTo(w*.22,h*.18);c.lineTo(w*.5,h*.06);c.lineTo(w*.78,h*.18);c.closePath();c.fill();
  // 시계 3:00
  c.fillStyle='#1c1a20';c.beginPath();c.arc(w*.5,h*.26,h*.075,0,Math.PI*2);c.fill();c.strokeStyle='#e8e4dc';c.lineWidth=3;c.stroke();
  c.lineWidth=3;c.beginPath();c.moveTo(w*.5,h*.26);c.lineTo(w*.5,h*.26-h*.055);c.stroke();c.beginPath();c.moveTo(w*.5,h*.26);c.lineTo(w*.5+h*.05,h*.26);c.stroke();
  c.fillStyle='#c8102e';c.beginPath();c.arc(w*.5,h*.26,4,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(200,16,46,.85)';c.fillRect(w*.29,h*.42,w*.42,h*.075);
  c.fillStyle='#f5f5f5';c.font='900 '+(h*.036|0)+'px system-ui';c.textAlign='center';c.fillText('민속기록관',w*.5,h*.472);
  // 가로등 빛
  drawGlow(c,w*.18,h*.22,w*.3,'#ffd28a',.3+.05*Math.sin(t*7));
  c.fillStyle='#22222a';c.fillRect(w*.175,h*.22,4,h*.55);
  // 빗줄기
  c.strokeStyle='rgba(200,210,225,.28)';c.lineWidth=1.4;
  for(let i=0;i<46;i++){const x=r()*w,y=((r()*h)+t*420*(0.7+r()*.6))%h,len=14+r()*22;c.beginPath();c.moveTo(x,y);c.lineTo(x-len*.22,y+len);c.stroke();}
  // 바닥 반사
  c.fillStyle='rgba(200,16,46,.12)';c.fillRect(w*.34,h*.94,w*.32,h*.03);
 } else if(id==='school'){
  c.fillStyle='#0a0b0f';c.fillRect(w*.04,h*.10,w*.92,h*.5);
  for(let i=0;i<6;i++)for(let j=0;j<2;j++){const wx=w*.08+i*w*.15,wy=h*.15+j*h*.17;
   c.fillStyle=(i===2&&j===1)?'rgba(224,30,54,.42)':'rgba(190,200,215,.12)';c.fillRect(wx,wy,w*.09,h*.11);
   c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=2;c.strokeRect(wx,wy,w*.09,h*.11);
   c.beginPath();c.moveTo(wx,wy);c.lineTo(wx+w*.09,wy+h*.11);c.moveTo(wx+w*.09,wy);c.lineTo(wx,wy+h*.11);c.stroke();}
  c.fillStyle='rgba(224,30,54,.55)';c.fillRect(w*.4,h*.40,w*.2,h*.05);c.fillStyle='#fff';c.font='900 '+(h*.026|0)+'px system-ui';c.textAlign='center';c.fillText('폐교 · 서강분교',w*.5,h*.436);
  drawGlow(c,w*.5,h*.42,w*.26,'#c8102e',.25+.12*Math.sin(t*1.8));
  // 운동장 바닥 · 그네 실루엣
  c.fillStyle='#111318';c.fillRect(0,h*.62,w,h*.38);
  c.strokeStyle='#06070a';c.lineWidth=4;c.beginPath();c.moveTo(w*.76,h*.96);c.lineTo(w*.8,h*.66);c.lineTo(w*.96,h*.66);c.lineTo(w*.99,h*.96);c.stroke();
  c.lineWidth=2;c.beginPath();c.moveTo(w*.84,h*.66);c.lineTo(w*.84+Math.sin(t*.9)*4,h*.82);c.moveTo(w*.92,h*.66);c.lineTo(w*.92+Math.sin(t*.9)*4,h*.82);c.stroke();
  c.fillStyle='#08080b';c.fillRect(w*.81,h*.82,w*.05,h*.02);c.fillRect(w*.89,h*.82,w*.05,h*.02);
 } else if(id==='tunnel'){
  // 터널 관 내부 · 원근 아치 · 천장 균열 · 경고등
  for(let i=0;i<7;i++){const tt=i/7,rr=1-tt;c.strokeStyle=`rgba(150,155,165,${.16+tt*.22})`;c.lineWidth=2+tt*8;
   c.beginPath();c.ellipse(w*.5,h*.52,w*(.96-tt*.72),h*(.62-tt*.48),0,Math.PI,Math.PI*2);c.stroke();}
  c.fillStyle='#07080b';c.beginPath();c.ellipse(w*.5,h*.52,w*.24,h*.14,0,0,Math.PI*2);c.fill();
  c.fillStyle='#0d0f14';c.fillRect(0,h*.52,w,h*.48);
  c.strokeStyle='rgba(200,200,200,.3)';c.lineWidth=4;c.setLineDash([26,22]);c.beginPath();c.moveTo(w*.5,h*.98);c.lineTo(w*.5,h*.55);c.stroke();c.setLineDash([]);
  // 천장 얼굴 실루엣
  c.fillStyle='rgba(200,205,210,.10)';c.beginPath();c.ellipse(w*.5,h*.16,w*.16,h*.09,0,0,Math.PI*2);c.fill();
  c.fillStyle='rgba(224,30,54,.6)';c.beginPath();c.arc(w*.44,h*.155,5,0,Math.PI*2);c.fill();c.beginPath();c.arc(w*.56,h*.155,5,0,Math.PI*2);c.fill();
  drawGlow(c,w*.5,h*.13,w*.3,'#ff3b30',.22+.14*Math.sin(t*2.1));
  drawGlow(c,w*.5,h*.52,w*.2,'#ff3b30',.22);
 } else if(id==='subway0'){
  c.fillStyle='#090a0e';c.fillRect(0,h*.06,w,h*.46);
  c.fillStyle='rgba(200,16,46,.55)';c.fillRect(w*.3,h*.12,w*.4,h*.075);
  c.fillStyle='#fff';c.font='900 '+(h*.045|0)+'px system-ui';c.textAlign='center';c.fillText('0 호 선',w*.5,h*.178);
  // 기둥들
  for(const px of [w*.12,w*.32,w*.68,w*.88]){c.fillStyle='#1a1c22';c.fillRect(px,h*.12,w*.045,h*.5);c.fillStyle='rgba(224,30,54,.5)';c.fillRect(px,h*.34,w*.045,h*.03);}
  // 승강장 바닥 + 선로
  c.fillStyle='#111318';c.fillRect(0,h*.58,w,h*.42);
  c.fillStyle='rgba(200,16,46,.24)';c.fillRect(0,h*.585,w,h*.012);
  c.strokeStyle='rgba(180,185,195,.22)';c.lineWidth=4;c.beginPath();c.moveTo(0,h*.86);c.lineTo(w,h*.86);c.stroke();
  // 막차 실루엣
  c.fillStyle='#1a1d25';c.beginPath();c.roundRect(w*.56,h*.42,w*.42,h*.24,12);c.fill();
  c.fillStyle='rgba(255,240,200,.22)';for(let i=0;i<4;i++)c.fillRect(w*.59+i*w*.095,h*.46,w*.075,h*.09);
  drawGlow(c,w*.56,h*.54,w*.1,'#fff3b0',.4+.08*Math.sin(t*11));
  drawGlow(c,w*.5,h*.4,w*.55,'#c8102e',.12+.05*Math.sin(t*2));
 } else if(id==='pier'){
  // 안개 바다 · 목교 · 배 · 등롱
  c.fillStyle='#0c1114';c.fillRect(0,h*.06,w,h*.30);
  c.fillStyle='#0a0d10';c.fillRect(0,h*.36,w,h*.10);
  drawGlow(c,w*.76,h*.22,w*.22,'#e8e4d8',.22+.05*Math.sin(t*1.4));
  c.fillStyle='#e8e4d8';c.beginPath();c.arc(w*.76,h*.22,h*.06,0,Math.PI*2);c.fill();
  c.fillStyle='#0c1114';c.beginPath();c.arc(w*.74,h*.20,h*.055,0,Math.PI*2);c.fill();
  // 물결
  c.strokeStyle='rgba(170,190,200,.16)';c.lineWidth=2;
  for(let i=0;i<8;i++){const yy=h*.44+i*h*.03;c.beginPath();for(let x=0;x<=w;x+=12){const y=yy+Math.sin(x*.03+t*(1+i*.1)+i)*3;x?c.lineTo(x,y):c.moveTo(x,y);}c.stroke();}
  // 목교
  c.fillStyle='#1d1610';c.beginPath();c.moveTo(w*.30,h*.72);c.lineTo(w*.72,h*.72);c.lineTo(w*.9,h);c.lineTo(w*.08,h);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;for(let i=0;i<7;i++){const tt=i/7,yy=lerp(h*.72,h,tt);c.beginPath();c.moveTo(w*(.16-tt*.05),yy);c.lineTo(w*(.84+tt*.05),yy);c.stroke();}
  // 사공의 배
  c.fillStyle='#070a0d';c.beginPath();c.moveTo(w*.06,h*.52);c.quadraticCurveTo(w*.2,h*.60,w*.34,h*.56);c.lineTo(w*.32,h*.50);c.lineTo(w*.08,h*.50);c.closePath();c.fill();
  c.fillStyle='#070a0d';c.fillRect(w*.18,h*.40,5,h*.12);c.beginPath();c.arc(w*.19,h*.39,8,0,Math.PI*2);c.fill();
  // 붉은 등롱
  for(const [lx,ly] of [[w*.34,h*.48],[w*.70,h*.70]]){drawGlow(c,lx,ly,w*.12,'#e0303a',.5+.12*Math.sin(t*2+lx));c.fillStyle='#e0303a';c.beginPath();c.ellipse(lx,ly,9,13,0,0,Math.PI*2);c.fill();}
  // 안개 띠
  for(let i=0;i<4;i++){const fx=((t*(8+i*3))%(w*1.6))-w*.3;const gg=c.createLinearGradient(fx,0,fx+w*.55,0);gg.addColorStop(0,'rgba(160,178,190,0)');gg.addColorStop(.5,'rgba(160,178,190,.14)');gg.addColorStop(1,'rgba(160,178,190,0)');c.fillStyle=gg;c.fillRect(fx,h*(.40+i*.10),w*.55,h*.12);}
 } else if(id==='ward'){
  c.fillStyle='#0a0f10';c.fillRect(0,0,w,h*.64);
  // 복도 원근 + 천장등
  c.fillStyle='rgba(210,225,225,.10)';c.fillRect(w*.42,h*.10,w*.16,h*.06);
  drawGlow(c,w*.5,h*.13,w*.32,'#dfe8e8',.3+.1*Math.sin(t*13));
  for(const px of [w*.1,w*.26,w*.74,w*.9]){c.fillStyle='#13191a';c.fillRect(px,h*.16,w*.08,h*.34);c.strokeStyle='rgba(0,0,0,.7)';c.lineWidth=2;c.strokeRect(px,h*.16,w*.08,h*.34);
   c.fillStyle='rgba(224,30,54,.5)';c.fillRect(px+w*.03,h*.15,w*.02,h*.02);}
  c.fillStyle='#111819';c.fillRect(0,h*.50,w,h*.5);
  c.strokeStyle='rgba(224,30,54,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,h*.50);c.lineTo(w,h*.50);c.stroke();
  // 수술실 붉은 램프
  drawGlow(c,w*.5,h*.30,w*.24,'#e01e36',.35+.15*Math.sin(t*1.6));
  c.fillStyle='#1a0c10';c.beginPath();c.ellipse(w*.5,h*.27,w*.06,h*.03,0,0,Math.PI*2);c.fill();
  c.fillStyle='#e01e36';c.beginPath();c.arc(w*.5,h*.30,h*.02,0,Math.PI*2);c.fill();
  // 침대 실루엣
  c.fillStyle='#070b0c';c.fillRect(w*.06,h*.62,w*.26,h*.05);c.fillRect(w*.68,h*.62,w*.26,h*.05);
  // 커튼
  c.fillStyle='rgba(200,208,210,.15)';for(let i=0;i<5;i++)c.beginPath(),c.ellipse(w*.36+i*w*.028,h*.70,h*.025,h*.16,0,0,Math.PI*2),c.fill();
 } else if(id==='studio'){
  c.fillStyle='#0b0908';c.fillRect(0,0,w,h);
  c.fillStyle='#16120f';c.fillRect(w*.08,h*.08,w*.84,h*.56);
  // 사진관 간판
  c.fillStyle='rgba(200,16,46,.85)';c.fillRect(w*.30,h*.12,w*.4,h*.09);
  c.fillStyle='#f5f5f5';c.font='900 '+(h*.05|0)+'px system-ui';c.textAlign='center';c.fillText('골목 사진관',w*.5,h*.187);
  // 벽에 걸린 사진들
  for(let i=0;i<6;i++){const fx=w*(.14+i*.13),fy=h*(.30+(i%2)*.12);c.fillStyle='rgba(228,224,214,.8)';c.fillRect(fx,fy,w*.08,h*.10);
   c.fillStyle='#30323a';c.fillRect(fx+3,fy+3,w*.08-6,h*.10-8);c.fillStyle='rgba(255,255,255,.14)';c.beginPath();c.arc(fx+w*.04,fy+h*.045,h*.018,0,Math.PI*2);c.fill();
   if(i===2){c.fillStyle='rgba(224,30,54,.7)';c.fillRect(fx+3,fy+3,w*.08-6,3);}}
  // 암실 붉은 문
  c.fillStyle='#1a0a0d';c.fillRect(w*.72,h*.36,w*.16,h*.44);
  drawGlow(c,w*.8,h*.54,w*.2,'#e01e36',.5+.14*Math.sin(t*2.2));
  c.fillStyle='#e01e36';c.beginPath();c.arc(w*.8,h*.44,h*.02,0,Math.PI*2);c.fill();
  // 카메라 플래시 섬광 연출
  if(Math.sin(t*1.3)>.93){const a=(Math.sin(t*1.3)-.93)/.07;drawGlow(c,w*.36,h*.52,w*.36,'#ffffff',a*.7);}
  c.fillStyle='#13100d';c.fillRect(0,h*.64,w,h*.36);
  c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=2;for(let i=0;i<6;i++){const yy=h*(.68+i*.055);c.beginPath();c.moveTo(0,yy);c.lineTo(w,yy);c.stroke();}
 } else { // archive
  c.fillStyle='#08070a';c.fillRect(0,0,w,h);
  // 거대 서가 (양쪽 원근)
  for(const side of [0,1]){const x0=side?w*.62:0,x1=side?w:w*.38;
   c.fillStyle='#120f14';c.fillRect(x0,0,x1-x0,h*.66);
   for(let i=0;i<6;i++){const sx=x0+(x1-x0)*i/6;c.fillStyle='rgba(255,255,255,.05)';c.fillRect(sx+2,h*.04,(x1-x0)/6-4,h*.58);
    for(let j=0;j<8;j++){c.fillStyle=`rgba(${170+r()*50|0},${160+r()*40|0},${150+r()*40|0},.17)`;c.fillRect(sx+4,h*.05+j*h*.07,Math.max(3,(x1-x0)/6-8),h*.05);}}}
  // 중앙 통로 + 시계
  c.fillStyle='#050406';c.fillRect(w*.38,0,w*.24,h);
  drawGlow(c,w*.5,h*.20,w*.2,'#e8e0d0',.25+.06*Math.sin(t*2));
  c.fillStyle='#17151c';c.beginPath();c.arc(w*.5,h*.20,h*.085,0,Math.PI*2);c.fill();c.strokeStyle='#e8e4dc';c.lineWidth=3;c.stroke();
  c.lineWidth=3;c.beginPath();c.moveTo(w*.5,h*.20);c.lineTo(w*.5,h*.20-h*.06);c.stroke();c.beginPath();c.moveTo(w*.5,h*.20);c.lineTo(w*.5+h*.055,h*.20);c.stroke();
  c.fillStyle='#e01e36';c.beginPath();c.arc(w*.5,h*.20,5,0,Math.PI*2);c.fill();
  // 바닥 봉인 원 + 붉은 빛
  c.fillStyle='#100d12';c.fillRect(0,h*.66,w,h*.34);
  drawGlow(c,w*.5,h*.82,w*.4,'#c8102e',.3+.12*Math.sin(t*2.4));
  c.strokeStyle='rgba(224,30,54,.6)';c.lineWidth=4;c.beginPath();c.ellipse(w*.5,h*.82,w*.28,h*.10,0,0,Math.PI*2);c.stroke();
  c.lineWidth=2;c.setLineDash([10,12]);c.beginPath();c.ellipse(w*.5,h*.82,w*.22,h*.075,0,0,Math.PI*2);c.stroke();c.setLineDash([]);
  // 떠다니는 기록 카드들
  for(let i=0;i<16;i++){const px=(r()*w+Math.sin(t*.5+i)*20+t*(4+i%3))%(w+40)-20,py=h*(.12+r()*.66)+Math.sin(t*(.8+i*.05)+i)*10;
   c.save();c.translate(px,py);c.rotate(Math.sin(t*.7+i)*.7+i);c.fillStyle='rgba(232,228,216,.34)';c.fillRect(-10,-13,20,26);
   c.fillStyle='rgba(20,18,16,.5)';for(let k=0;k<3;k++)c.fillRect(-7,-8+k*6,14- k*2,2);c.restore();}
 }
 c.restore();
 // 공통 비네트 + 하프톤
 const vg=c.createRadialGradient(w/2,h*.44,Math.min(w,h)*.32,w/2,h*.5,Math.max(w,h)*.75);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.62)');
 c.fillStyle=vg;c.fillRect(0,0,w,h);
 halftoneOverlay(c,0,0,w,h,5,1.2,.2);
}

/* ---------- 스토리 프레임: 배경 + 초상화 + 증거 스탬프 + 글리치 ---------- */
const GameArt={
 drawStoryFrame(c,W,H,cut,t,switchT,dpr){
  c.setTransform(dpr||1,0,0,dpr||1,0,0);
  c.globalCompositeOperation='source-over';c.globalAlpha=1;
  paintStoryBg(c,cut.bg||'void',W,H,t);
  const who=cut.who||'narrator';
  const emo=cut.emo||'calm';
  if(who!=='narrator'){
   const s=Math.min(W/420,H/620)*0.98;
   const cx=W*0.54,cy=H*0.50;
   c.save();c.translate(cx,cy);c.scale(s,s);
   // 등장 슬라이드/플리커
   const enter=clamp(switchT/.32,0,1);
   c.globalAlpha=enter;
   c.translate((1-easeOut(enter))*(who==='tape0'?0:40*(cut.side==='left'?-1:1)),0);
   // 뒤 원형 비네트 링
   c.strokeStyle=who==='tape0'?'rgba(200,16,46,.45)':'rgba(255,255,255,.22)';c.lineWidth=2.5;
   c.beginPath();c.arc(0,-8,196,0,Math.PI*2);c.stroke();
   c.strokeStyle='rgba(255,255,255,.10)';c.setLineDash([5,9]);c.beginPath();c.arc(0,-8,214,0,Math.PI*2);c.stroke();c.setLineDash([]);
   if(who==='tape0')drawTape0Portrait(c,emo,t);
   else if(PCFG[who])drawHumanPortrait(c,who,emo,t);
   c.restore();
  } else {
   // 나레이터: 붉은 먼지 입자
   c.save();c.globalCompositeOperation='lighter';
   for(let i=0;i<14;i++){const px=(i*97+t*12+(i%3)*31)%W,py=(i*53+Math.sin(t*.7+i)*20+H*.1)%(H*.8);
    drawGlow(c,px,py,10+i%5*3,'#e01e36',.10+.06*Math.sin(t+i));}
   c.restore();
  }
  // 증거 파일 스탬프
  if(cut.ev){
   const st=t-.25;
   if(st>0){
    const sc=easeBack(clamp(st/.22,0,1));const rot=-.14+Math.sin(t*2)*.01;
    c.save();c.translate(W*.5,H*(who==='narrator'?.34:.20));c.rotate(rot);c.scale(sc,sc);
    c.globalAlpha=clamp(st/.2,0,1);
    c.fillStyle='rgba(10,6,8,.78)';c.fillRect(-150,-42,300,84);
    c.strokeStyle='#e01e36';c.lineWidth=5;c.strokeRect(-150,-42,300,84);
    c.lineWidth=2;c.strokeRect(-142,-34,284,68);
    c.fillStyle='#e01e36';c.textAlign='center';
    c.font='900 13px system-ui';c.fillText('증  거  파  일',0,-14);
    c.font='900 23px system-ui';c.fillText(cut.ev,0,16);
    c.restore();
   }
  }
  // 컷 전환 효과
  const gl=clamp(1-switchT/.28,0,1);
  if(gl>0){c.fillStyle=`rgba(0,0,0,${gl*.85})`;c.fillRect(0,0,W,H);}
  if(switchT<.42&&(cut.fx==='glitch'||cut.emo==='glitch')){
   c.fillStyle='rgba(255,255,255,.06)';const rr=seeded(Math.floor(t*40));
   for(let i=0;i<10;i++){const yy=rr()*H;c.fillRect(0,yy,W,1+rr()*3);}
   c.save();c.globalCompositeOperation='lighter';c.globalAlpha=.3;c.fillStyle='#e01e36';c.fillRect(0,0,W,4);c.restore();
  }
  // 스캔라인 + 비그레인
  c.save();c.globalAlpha=.07;c.fillStyle='#000';for(let y=0;y<H;y+=3)c.fillRect(0,y,W,1);c.restore();
  c.save();c.globalAlpha=.09;c.globalCompositeOperation='overlay';
  const gt=grainTile(Math.floor(t*24)%4);const pat=c.createPattern(gt,'repeat');
  if(pat.setTransform)pat.setTransform(new DOMMatrix().translate((t*997)%96,(t*613)%96));
  c.fillStyle=pat;c.fillRect(0,0,W,H);c.restore();
 }
};

/* ---------- 인게임 등신 캐릭터 (서우 · 원혼 6종 · 보스 7종) ---------- */
function drawSeo(c,x,y,o,t){o=o||{};const r=o.r||16,bob=o.dash?0:Math.abs(Math.sin(o.walk||0))*r*.1;
  const hurt=!!o.hurt;
  c.save();c.translate(x,y-bob);c.scale(o.face||1,1);
  if(o.dash)c.globalAlpha=.55;
  // 그림자
  c.fillStyle='rgba(0,0,0,.45)';c.beginPath();c.ellipse(0,r*1.5,r*1.1,r*.34,0,0,Math.PI*2);c.fill();
  // 다리
  const sw=o.moving?Math.sin(o.walk||0)*r*.5:0;
  c.fillStyle='#17171d';c.strokeStyle='rgba(0,0,0,.9)';c.lineWidth=1.5;
  for(const s of[-1,1]){const lx=s*r*.3+(s>0?sw:-sw)*.6;c.beginPath();c.roundRect(lx-r*.16,r*.55,r*.32,r*.7,r*.1);c.fill();c.stroke();}
  // 트렌치코트 몸통
  const gr=c.createLinearGradient(0,-r*.6,0,r*.8);gr.addColorStop(0,'#4a4a56');gr.addColorStop(.5,'#2c2c35');gr.addColorStop(1,hurt?'#8a1a24':'#1b1b22');
  c.fillStyle=gr;c.strokeStyle='rgba(0,0,0,.9)';c.lineWidth=2;
  c.beginPath();c.moveTo(-r*.62,r*.7);c.quadraticCurveTo(-r*.66,-r*.34,-r*.34,-r*.56);c.lineTo(r*.34,-r*.56);
  c.quadraticCurveTo(r*.66,-r*.34,r*.62,r*.7);c.lineTo(r*.2,r*.78);c.lineTo(0,r*.6);c.lineTo(-r*.2,r*.78);c.closePath();c.fill();c.stroke();
  // 벨트 + 라펠
  c.fillStyle='#c8102e';c.fillRect(-r*.58,r*.18,r*1.16,r*.16);
  c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=1.5;c.beginPath();c.moveTo(-r*.3,-r*.52);c.lineTo(0,r*.1);c.lineTo(r*.3,-r*.52);c.stroke();
  // 붉은 스카프 (물리 흔들림)
  c.fillStyle='#c8102e';c.beginPath();c.roundRect(-r*.4,-r*.64,r*.8,r*.24,r*.1);c.fill();
  const tail=Math.sin(t*7)*r*.14;
  c.beginPath();c.moveTo(-r*.34,-r*.5);c.quadraticCurveTo(-r*.7+tail,-r*.1,-r*.5+tail,r*.28);c.lineTo(-r*.28+tail,r*.24);c.quadraticCurveTo(-r*.42,-r*.05,-r*.16,-r*.48);c.closePath();c.fill();
  // 머리
  c.fillStyle=hurt?'#ffb3b3':'#e6d6c8';c.strokeStyle='rgba(0,0,0,.9)';c.lineWidth=2;
  c.beginPath();c.arc(0,-r*1.12,r*.56,0,Math.PI*2);c.fill();c.stroke();
  // 단발머리
  c.fillStyle='#14141a';c.beginPath();c.arc(0,-r*1.2,r*.6,Math.PI*1.02,Math.PI*2.02);
  c.quadraticCurveTo(r*.42,-r*1.62,r*.14,-r*1.4);c.quadraticCurveTo(-r*.1,-r*1.66,-r*.38,-r*1.36);c.quadraticCurveTo(-r*.58,-r*1.5,-r*.6,-r*1.2);c.closePath();c.fill();
  // 눈 (작게)
  c.fillStyle='#14141a';c.beginPath();c.arc(-r*.2,-r*1.1,r*.07,0,Math.PI*2);c.fill();c.beginPath();c.arc(r*.22,-r*1.1,r*.07,0,Math.PI*2);c.fill();
  // 손전등 든 팔 (조준 방향)
  const aim=o.aim||0,la=Math.cos(aim)>=0?'#3c3c46':'#24242c';
  const hx=Math.cos(aim)*r*.9,hy=-r*.2+Math.sin(aim)*r*.9;
  c.strokeStyle='#2c2c35';c.lineWidth=r*.28;c.lineCap='round';c.beginPath();c.moveTo(r*.36,-r*.3);c.lineTo(hx,hy);c.stroke();
  c.fillStyle='#e6d6c8';c.beginPath();c.arc(hx,hy,r*.16,0,Math.PI*2);c.fill();
  c.restore();
 }
function drawGhostFigure(c,k,x,y,r,face,walk,t,hurt){const bob=Math.sin(t*3+(walk||0))*r*.08;
  c.save();c.translate(x,y-bob);c.scale(face||1,1);
  const ink='rgba(4,4,8,.9)',pale=hurt>0?'#ffd0d0':'#c9c9d2',dark=hurt>0?'#e88a8a':'#1a1a22';
  c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.ellipse(0,r*1.35,r*1.05,r*.3,0,0,Math.PI*2);c.fill();
  c.strokeStyle=ink;c.lineWidth=2;c.lineJoin='round';c.lineCap='round';
  if(k===0){ // 복도소녀: 흰 원피스 + 책가방 + 긴 머리
   c.fillStyle=dark;c.beginPath();c.roundRect(-r*.7,-r*.2,r*.55,r*.9,4);c.fill();c.stroke();
   c.fillStyle=pale;c.beginPath();c.moveTo(-r*.55,r*.9);c.lineTo(-r*.36,-r*.4);c.lineTo(r*.36,-r*.4);c.lineTo(r*.55,r*.9);c.closePath();c.fill();c.stroke();
   c.fillStyle='rgba(200,16,46,.75)';c.fillRect(-r*.4,-r*.36,r*.8,r*.16);
   c.fillStyle=pale;c.beginPath();c.arc(0,-r*1.05,r*.52,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#0c0c12';c.beginPath();c.moveTo(-r*.56,-r*1.1);c.quadraticCurveTo(-r*.6,-r*1.66,0,-r*1.68);c.quadraticCurveTo(r*.6,-r*1.66,r*.56,-r*1.1);
   c.lineTo(r*.5,-r*.5);c.lineTo(r*.3,-r*1.0);c.lineTo(-r*.3,-r*1.0);c.lineTo(-r*.5,-r*.5);c.closePath();c.fill();
   c.strokeStyle=dark;c.lineWidth=r*.16;c.beginPath();c.moveTo(-r*.5,r*.1);c.lineTo(-r*.86,r*.6);c.moveTo(r*.5,r*.1);c.lineTo(r*.86,r*.6);c.stroke();
  } else if(k===1){ // 천장얼굴: 거대한 창백한 얼굴 + 다리
   c.fillStyle=dark;for(const s of[-1,1]){c.beginPath();c.moveTo(s*r*.5,0);c.lineTo(s*r*1.15,r*1.3);c.lineTo(s*r*.86,r*1.32);c.lineTo(s*r*.3,r*.2);c.closePath();c.fill();c.stroke();}
   c.fillStyle=pale;c.beginPath();c.ellipse(0,-r*.1,r*1.3,r*1.05,0,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#0a0a10';c.beginPath();c.ellipse(-r*.5,-r*.2,r*.3,r*.4,-.2,0,Math.PI*2);c.fill();c.beginPath();c.ellipse(r*.5,-r*.2,r*.3,r*.4,.2,0,Math.PI*2);c.fill();
   c.beginPath();c.ellipse(0,r*.42,r*.46,r*.26,0,0,Math.PI*2);c.fill();
   c.fillStyle='#e8e8f0';for(let i=-2;i<=2;i++)c.fillRect(i*r*.16-r*.05,r*.24,r*.1,r*.14);
  } else if(k===2){ // 거울쌍둥이: 두 겹 실루엣
   for(const s of[-1,1]){c.save();c.translate(s*r*.34,0);c.globalAlpha=.85;
    c.fillStyle=s<0?pale:dark;c.beginPath();c.moveTo(-r*.4,r*.9);c.lineTo(-r*.26,-r*.36);c.lineTo(r*.26,-r*.36);c.lineTo(r*.4,r*.9);c.closePath();c.fill();c.stroke();
    c.fillStyle=pale;c.beginPath();c.arc(0,-r*1.0,r*.44,0,Math.PI*2);c.fill();c.stroke();
    c.fillStyle=dark;c.beginPath();c.arc(0,-r*1.14,r*.44,Math.PI,0);c.closePath();c.fill();
    c.strokeStyle=dark;c.lineWidth=r*.14;c.beginPath();c.moveTo(s<0?r*.26:-r*.26,-r*.2);c.lineTo(s<0?r*.9:-r*.9,-r*.6);c.stroke();
    c.restore();}
  } else if(k===3){ // 사진속남자: 코트 + 중절모 + 카메라
   c.fillStyle=dark;c.beginPath();c.moveTo(-r*.72,r*1.0);c.quadraticCurveTo(-r*.76,-r*.3,-r*.4,-r*.52);c.lineTo(r*.4,-r*.52);c.quadraticCurveTo(r*.76,-r*.3,r*.72,r*1.0);c.closePath();c.fill();c.stroke();
   c.fillStyle=pale;c.beginPath();c.arc(0,-r*1.06,r*.48,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=dark;c.beginPath();c.ellipse(0,-r*1.46,r*.66,r*.16,0,0,Math.PI*2);c.fill();c.beginPath();c.roundRect(-r*.4,-r*1.78,r*.8,r*.38,r*.1);c.fill();c.stroke();
   c.fillStyle='#2c2c34';c.beginPath();c.roundRect(-r*.46,-r*.5,r*.92,r*.56,r*.08);c.fill();c.stroke();
   c.fillStyle=pale;c.beginPath();c.arc(r*.06,-r*.22,r*.22,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#0a0a10';c.beginPath();c.arc(r*.06,-r*.22,r*.1,0,Math.PI*2);c.fill();
  } else if(k===4){ // 막차승객: 웅크린 사람 + 서류가방
   c.fillStyle=dark;c.beginPath();c.moveTo(-r*.66,r*.9);c.quadraticCurveTo(-r*.8,-r*.1,-r*.3,-r*.42);c.lineTo(r*.36,-r*.3);c.quadraticCurveTo(r*.74,r*.1,r*.62,r*.9);c.closePath();c.fill();c.stroke();
   c.fillStyle=pale;c.beginPath();c.arc(r*.1,-r*.92,r*.44,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle=dark;c.beginPath();c.arc(r*.1,-r*1.06,r*.46,Math.PI,0);c.closePath();c.fill();c.beginPath();c.ellipse(r*.36,-r*1.02,r*.3,r*.1,0,0,Math.PI*2);c.fill();
   c.fillStyle='#3a3229';c.beginPath();c.roundRect(-r*1.0,r*.1,r*.56,r*.46,r*.06);c.fill();c.stroke();
   c.strokeStyle=dark;c.lineWidth=r*.14;c.beginPath();c.moveTo(-r*.5,r*.14);c.lineTo(-r*.44,-r*.12);c.stroke();
  } else { // 우물귀신: 물에 젖은 긴 머리 여인 + 물방울
   c.fillStyle=dark;c.beginPath();c.moveTo(-r*.5,r*.92);c.lineTo(-r*.3,-r*.4);c.lineTo(r*.3,-r*.4);c.lineTo(r*.5,r*.92);c.closePath();c.fill();c.stroke();
   c.fillStyle=pale;c.beginPath();c.arc(0,-r*1.02,r*.5,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#07070c';c.beginPath();c.moveTo(-r*.54,-r*1.06);c.quadraticCurveTo(-r*.58,-r*1.62,0,-r*1.64);c.quadraticCurveTo(r*.58,-r*1.62,r*.54,-r*1.06);
   c.lineTo(r*.4,r*.1);c.lineTo(r*.18,-r*.8);c.lineTo(0,-r*.1);c.lineTo(-r*.2,-r*.8);c.lineTo(-r*.4,r*.1);c.closePath();c.fill();
   c.strokeStyle='rgba(160,200,220,.5)';c.lineWidth=1.6;
   for(let i=0;i<4;i++){const dy=((t*40+i*17)%30);c.beginPath();c.moveTo(-r*.6+i*r*.36,r*.2+dy);c.lineTo(-r*.6+i*r*.36,r*.2+dy+5);c.stroke();}
  }
  c.restore();}
function drawBossFigure(c,kind,x,y,r,face,t,hurt){const k=kind;const bob=Math.sin(t*2.4)*r*.05;
  c.save();c.translate(x,y-bob);c.scale(face||1,1);
  const ink='rgba(2,2,6,.95)',pale=hurt>0?'#ffd0d0':'#d2d2da',dark='#0e0e15';
  c.fillStyle='rgba(0,0,0,.55)';c.beginPath();c.ellipse(0,r*1.3,r*1.15,r*.32,0,0,Math.PI*2);c.fill();
  // 긴 그림자 로브
  c.fillStyle=dark;c.strokeStyle=ink;c.lineWidth=2.6;
  c.beginPath();c.moveTo(-r*.86,r*1.15);c.quadraticCurveTo(-r*.96,-r*.2,-r*.5,-r*.62);c.lineTo(r*.5,-r*.62);c.quadraticCurveTo(r*.96,-r*.2,r*.86,r*1.15);c.closePath();c.fill();c.stroke();
  // 깃 자락
  c.fillStyle='#1c1c26';for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(i*r*.3,r*.8);c.lineTo(i*r*.34+r*.12,r*1.2);c.lineTo(i*r*.34-r*.08,r*1.2);c.closePath();c.fill();}
  // 머리 + 긴 머리카락
  c.fillStyle=pale;c.beginPath();c.arc(0,-r*1.0,r*.56,0,Math.PI*2);c.fill();c.stroke();
  c.fillStyle='#06060b';c.beginPath();c.moveTo(-r*.62,-r*1.04);c.quadraticCurveTo(-r*.66,-r*1.72,0,-r*1.74);c.quadraticCurveTo(r*.66,-r*1.72,r*.62,-r*1.04);
  c.quadraticCurveTo(r*.56,-r*.4,r*.66,r*.2+r*.5);c.lineTo(r*.4,r*.1);c.lineTo(r*.44,-r*.86);c.lineTo(r*.2,-r*1.04);c.lineTo(r*.08,-r*.72);c.lineTo(-r*.08,-r*1.04);c.lineTo(-r*.2,-r*.72);c.lineTo(-r*.44,-r*1.04);c.lineTo(-r*.4,r*.1);c.lineTo(-r*.66,r*.2+r*.5);c.quadraticCurveTo(-r*.56,-r*.4,-r*.62,-r*1.04);c.closePath();c.fill();
  // 팔
  c.strokeStyle=dark;c.lineWidth=r*.3;c.lineCap='round';
  const sw=Math.sin(t*2.2)*r*.2;
  c.beginPath();c.moveTo(-r*.72,-r*.2);c.lineTo(-r*1.05,r*.4+sw);c.stroke();
  c.beginPath();c.moveTo(r*.72,-r*.2);c.lineTo(r*1.05,r*.4-sw);c.stroke();
  c.fillStyle=pale;c.beginPath();c.arc(-r*1.05,r*.44+sw,r*.14,0,Math.PI*2);c.fill();c.beginPath();c.arc(r*1.05,r*.44-sw,r*.14,0,Math.PI*2);c.fill();
  // 장소별 상징물
  c.strokeStyle=ink;c.lineWidth=2.2;c.lineJoin='round';
  if(k===0){ // 출석부 + 붉은 연필
   c.fillStyle='#e8e4d8';c.beginPath();c.moveTo(-r*.55,r*.1);c.lineTo(r*.55,r*.1);c.lineTo(r*.5,r*.95);c.lineTo(-r*.5,r*.95);c.closePath();c.fill();c.stroke();
   c.fillStyle='#c8102e';c.fillRect(-r*.3,r*.26,r*.6,r*.08);c.fillRect(-r*.3,r*.42,r*.44,r*.06);c.fillRect(-r*.3,r*.56,r*.52,r*.06);
   c.strokeStyle='#c8102e';c.lineWidth=r*.12;c.beginPath();c.moveTo(r*.5,r*.1);c.lineTo(r*.95,-r*.5);c.stroke();
  } else if(k===1){ // 천장 콘크리트 파편 + 균열
   c.fillStyle='#3a3d44';for(const [ox,oy,ww] of [[-r*1.0,-r*1.6,r*.7],[r*.3,-r*1.7,r*.8],[r*.9,-r*1.3,r*.5],[0,r*.78,r*.9]]){c.beginPath();c.moveTo(ox,oy);c.lineTo(ox+ww,oy+r*.12);c.lineTo(ox+ww*.8,oy+r*.32);c.lineTo(ox+ww*.1,oy+r*.26);c.closePath();c.fill();c.stroke();}
  } else if(k===2){ // 기관사 모자 + 등불
   c.fillStyle='#101018';c.beginPath();c.ellipse(0,-r*1.5,r*.62,r*.2,0,Math.PI,0);c.closePath();c.fill();c.stroke();
   c.fillStyle='#c8102e';c.fillRect(-r*.36,-r*1.62,r*.72,r*.1);
   c.fillStyle='#fff3b0';c.beginPath();c.arc(r*.5,-r*1.14,r*.2,0,Math.PI*2);c.fill();c.stroke();
  } else if(k===3){ // 삿갓 + 뱃노래 노
   c.fillStyle='#8a7a58';c.beginPath();c.moveTo(0,-r*2.1);c.lineTo(r*1.25,-r*1.3);c.quadraticCurveTo(0,-r*1.5,-r*1.25,-r*1.3);c.closePath();c.fill();c.stroke();
   c.strokeStyle='#5a4634';c.lineWidth=r*.14;c.beginPath();c.moveTo(r*.86,r*1.25);c.lineTo(r*1.15,-r*1.5);c.stroke();
   c.fillStyle='#e01e36';c.beginPath();c.ellipse(r*1.1,-r*.8,r*.2,r*.28,0,0,Math.PI*2);c.fill();c.stroke();
  } else if(k===4){ // 수술 마스크 + 무영등 링
   c.fillStyle='#cfd6dc';c.beginPath();c.roundRect(-r*.36,-r*.84,r*.72,r*.34,r*.1);c.fill();c.stroke();
   c.strokeStyle='#9aa0aa';c.lineWidth=r*.1;c.beginPath();c.arc(0,-r*1.9,r*.6,Math.PI*1.1,Math.PI*1.9);c.stroke();
   c.fillStyle='#e01e36';c.beginPath();c.arc(0,-r*1.9-r*.52,r*.12,0,Math.PI*2);c.fill();
   c.strokeStyle='#b8c0c8';c.lineWidth=r*.08;c.beginPath();c.moveTo(r*1.0,r*.4);c.lineTo(r*1.35,r*.9);c.stroke();
  } else if(k===5){ // 카메라 + 플래시
   c.fillStyle='#1c1c22';c.beginPath();c.roundRect(-r*.7,r*.0,r*1.4,r*.8,r*.1);c.fill();c.stroke();
   c.fillStyle='#3c4048';c.beginPath();c.arc(0,r*.4,r*.28,0,Math.PI*2);c.fill();c.stroke();
   c.fillStyle='#e8e8e8';c.beginPath();c.roundRect(-r*.7,-r*.26,r*.44,r*.22,r*.05);c.fill();c.stroke();
  } else { // 일곱 번째 괴담: 거대한 카세트 릴 + 서류 파편
   c.fillStyle='#1a1a22';c.beginPath();c.roundRect(-r*.62,r*.05,r*1.24,r*.72,r*.1);c.fill();c.stroke();
   for(const s of[-1,1]){c.save();c.translate(s*r*.3,r*.42);c.rotate(t*2.4*s);c.strokeStyle='#d8d8e0';c.lineWidth=r*.07;c.beginPath();c.arc(0,0,r*.2,0,Math.PI*2);c.stroke();c.fillStyle='#c8102e';for(let i=0;i<4;i++){c.rotate(Math.PI/2);c.fillRect(-r*.03,-r*.19,r*.06,r*.1);}c.restore();}
   c.fillStyle='rgba(232,228,216,.5)';for(let i=0;i<5;i++){const px=(i%2?1:-1)*(r*1.0+i*r*.16),py=-r*.9-i*r*.4+Math.sin(t*1.4+i)*r*.12;c.save();c.translate(px,py);c.rotate(Math.sin(t+i)*.6);c.fillRect(-r*.16,-r*.22,r*.32,r*.44);c.restore();}
  }
  c.restore();}
/* ---------- 레이 vs AABB (slab) ---------- */
function rayHit(px,py,dx,dy,maxD,list){
  let best=maxD;
  for(let i=0;i<list.length;i++){const w=list[i];
   let tmin=0,tmax=best;
   if(Math.abs(dx)<1e-9){if(px<w.x||px>w.x+w.w)continue;}
   else{let t1=(w.x-px)/dx,t2=(w.x+w.w-px)/dx;if(t1>t2){const t=t1;t1=t2;t2=t;}if(t1>tmin)tmin=t1;if(t2<tmax)tmax=t2;if(tmin>tmax)continue;}
   if(Math.abs(dy)<1e-9){if(py<w.y||py>w.y+w.h)continue;}
   else{let t1=(w.y-py)/dy,t2=(w.y+w.h-py)/dy;if(t1>t2){const t=t1;t1=t2;t2=t;}if(t1>tmin)tmin=t1;if(t2<tmax)tmax=t2;if(tmin>tmax)continue;}
   if(tmin>=0&&tmin<best)best=tmin;}
  return best;}

/* =====================================================================
   FlashlightFX — 레이캐스트 가시성 폴리곤 + 오프스크린 라이트맵 + 빔 연출
   ===================================================================== */
const FlashlightFX={
 rayHit(px,py,dx,dy,maxD,walls){return rayHit(px,py,dx,dy,maxD,walls||[]);},
 /* 손전등 원뿔 안 N개 레이로 가시성 폴리곤(pts)을 만든다. 벽이 빛을 막는다. */
 visibilityPolygon(ox,oy,aim,halfAngle,range,walls,N){
  walls=walls||[];N=N||42;const pts=[];
  for(let i=0;i<=N;i++){const a=aim-halfAngle+(2*halfAngle)*i/N,dx=Math.cos(a),dy=Math.sin(a);
   const h=rayHit(ox,oy,dx,dy,range,walls);pts.push([ox+dx*h,oy+dy*h]);}
  return pts;},
 /* 특정 지점이 빛 안에 있는지(각도·거리·차폐) — 0..1 */
 litAt(ox,oy,aim,halfAngle,range,x,y,walls){
  const dx=x-ox,dy=y-oy,d=Math.hypot(dx,dy);
  if(d<96)return 1;if(d>range)return 0;
  const da=Math.abs(angDiff(aim,Math.atan2(dy,dx)));if(da>halfAngle)return 0;
  const hit=rayHit(ox,oy,dx/d,dy/d,d,walls||[]);if(hit<d-4)return 0;
  return clamp(1-da/halfAngle*.55,0,1)*(1-d/range*.35);},
 /* 라이트맵 캔버스 ctx(d)에 환경광 + 원뿔(가시성 폴리곤) + 주변 환경광을 그린다.
    호출 전 d.setTransform(DPR,0,0,DPR,0,0) 가정(또는 dpr 인자). 반환: pts */
 paintLightmap(d,ox,oy,aim,halfAngle,range,walls,opts){
  opts=opts||{};const W=opts.W||d.canvas.width/(opts.dpr||1),H=opts.H||d.canvas.height/(opts.dpr||1);
  const dpr=opts.dpr||1;
  d.setTransform(1,0,0,1,0,0);d.globalCompositeOperation='source-over';d.globalAlpha=1;
  d.fillStyle=opts.ambient||'#1d1d27';d.fillRect(0,0,d.canvas.width,d.canvas.height);
  d.setTransform(dpr,0,0,dpr,0,0);d.globalCompositeOperation='lighter';
  const fl=opts.flick===undefined?1:opts.flick;
  const ba=halfAngle*fl,br=range;
  const pts=this.visibilityPolygon(ox,oy,aim,ba,br,walls,opts.N||42);
  let g=d.createRadialGradient(ox,oy,10,ox,oy,br);
  g.addColorStop(0,'rgba(255,248,224,1)');g.addColorStop(.45,'rgba(255,244,214,.86)');
  g.addColorStop(.82,'rgba(252,238,205,.52)');g.addColorStop(1,'rgba(250,232,190,.06)');
  d.fillStyle=g;d.beginPath();d.moveTo(ox,oy);for(const p of pts)d.lineTo(p[0],p[1]);d.closePath();d.fill();
  g=d.createRadialGradient(ox,oy,6,ox,oy,opts.haloR||112);
  g.addColorStop(0,'rgba(200,200,220,.62)');g.addColorStop(1,'rgba(190,190,210,0)');
  d.fillStyle=g;d.beginPath();d.arc(ox,oy,opts.haloR||112,0,Math.PI*2);d.fill();
  return pts;},
 /* 메인 캔버스(알베도)에 가산 합성으로 빛기둥 틴트 */
 beamTint(c,ox,oy,aim,halfAngle,range,pts,alpha){
  c.save();c.globalCompositeOperation='lighter';
  const tg=c.createRadialGradient(ox,oy,8,ox,oy,range);
  tg.addColorStop(0,`rgba(255,240,190,${alpha===undefined?.22:alpha})`);tg.addColorStop(1,'rgba(255,240,190,0)');
  c.fillStyle=tg;c.beginPath();c.moveTo(ox,oy);
  if(pts){for(const p of pts)c.lineTo(p[0],p[1]);}else c.arc(ox,oy,range,aim-halfAngle,aim+halfAngle);
  c.closePath();c.fill();c.restore();},
 /* 원뿔 안 부유 먼지 */
 makeDust(n){const d=[];for(let i=0;i<(n||46);i++)d.push({a:Math.random()*Math.PI*2,d:rand(.15,1),ph:rand(0,6.28),sp:rand(.2,.7),sz:rand(.8,2.4)});return d;},
 drawDust(c,dust,ox,oy,aim,halfAngle,range,walls,t){
  c.save();c.globalCompositeOperation='lighter';
  for(const m of dust){const rel=((m.a/(Math.PI*2))%1)*2-1,ang=aim+rel*halfAngle;
   const dd=clamp(m.d+Math.sin(t*m.sp+m.ph)*.04,.05,1);
   const px=ox+Math.cos(ang)*range*dd,py=oy+Math.sin(ang)*range*dd+Math.sin(t*.7+m.ph)*6;
   const lit=this.litAt(ox,oy,aim,halfAngle,range,px,py,walls);if(lit<.15)continue;
   c.fillStyle=`rgba(255,244,210,${.5*lit})`;c.beginPath();c.arc(px,py,m.sz,0,Math.PI*2);c.fill();}
  c.restore();}
};
/* =====================================================================
   PostFX — 하프톤 도트 · 필름 그레인 · 스캔라인 · VHS 글리치 스냅샷
   ===================================================================== */
const PostFX={
 _p:null,_snap:null,
 init(c){if(this._p)return;const mk=t=>c.createPattern(t,'repeat');
  this._p={half:mk(halfTile(5,1.15)),scan:(()=>{const sc=document.createElement('canvas');sc.width=4;sc.height=3;const g=sc.getContext('2d');g.fillStyle='rgba(0,0,0,.9)';g.fillRect(0,0,4,1);return mk(sc);})(),grains:[0,1,2].map(i=>mk(grainTile(i)))};},
 apply(c,W,H,t,opts){opts=opts||{};this.init(c);const P=this._p;
  c.save();c.globalAlpha=.085;c.fillStyle=P.half;c.fillRect(0,0,W,H);c.restore();
  c.save();c.globalAlpha=.07;c.fillStyle=P.scan;c.fillRect(0,0,W,H);c.restore();
  c.save();c.globalCompositeOperation='overlay';c.globalAlpha=.18;
  const gp=P.grains[(Math.random()*3)|0];if(gp.setTransform)gp.setTransform(new DOMMatrix().translate((Math.random()*96)|0,(Math.random()*96)|0));
  c.fillStyle=gp;c.fillRect(0,0,W,H);c.restore();},
 /* canvas 자체를 스냅샷해 색수차 글리치 + (옵션) 흑백 반전. g=0..1 */
 snapshotGlitch(canvas,ctx,g,invertTo){g=g||0;invertTo=invertTo||0;if(g<=0&&invertTo<=0)return;
  if(!this._snap)this._snap=document.createElement('canvas');const sc=this._snap;
  if(sc.width!==canvas.width||sc.height!==canvas.height){sc.width=canvas.width;sc.height=canvas.height;}
  const s=sc.getContext('2d');s.setTransform(1,0,0,1,0,0);s.drawImage(canvas,0,0);
  ctx.save();ctx.setTransform(1,0,0,1,0,0);
  if(g>0){const dx=2+6*g;ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.36*g;
   ctx.drawImage(sc,-dx,0);ctx.drawImage(sc,dx,0);
   ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;
   for(let i=0;i<3;i++){const y=Math.random()*canvas.height,h=6+Math.random()*22,sh=(Math.random()-.5)*40*g;
    ctx.drawImage(sc,0,y,canvas.width,h,sh,y,canvas.width,h);}
   ctx.fillStyle=`rgba(224,30,54,${.10*g})`;ctx.fillRect(0,0,canvas.width,canvas.height);}
  if(invertTo>0){ctx.globalCompositeOperation='source-over';ctx.globalAlpha=clamp(invertTo,0,1)*.88;ctx.filter='invert(1)';ctx.drawImage(sc,0,0);ctx.filter='none';}
  ctx.restore();}
};
/* ---------- 감정 목록 · 원혼/보스 · 장소 메타 ---------- */
const EMOTIONS=['calm','focus','shock','sad','resolve','smile','warm','angry','corrupt','glitch','warn'];
const EMOTION_LABEL={calm:'평온',focus:'집중',shock:'놀람',sad:'슬픔',resolve:'결의',smile:'미소',warm:'온기',angry:'분노',corrupt:'타락',glitch:'글리치',warn:'경고'};
const GHOST_NAMES=['복도소녀','천장얼굴','거울쌍둥이','사진속남자','막차승객','우물귀신'];
const GHOST_KIND=[0,1,2,3,4,5];
const BOSS_NAMES=['출석부의 아이','터널의 울음','0호선 기관사','부두의 뱃사공','수술실 그림자','사진관 주인','일곱 번째 괴담'];
const VENUE_NAMES=['사건1 · 폐교','사건2 · 터널','사건3 · 지하철 0호선','사건4 · 안개 부두','사건5 · 5호 병동','사건6 · 골목 사진관','사건7 · 새벽 3시의 기록관'];
const PORTRAIT_ORDER=['seowoo','tape0','haneul','taesik','mansu','deoksu','miran','gwangseok','seoyeon','director'];
const BACKGROUNDS=['prologue','school','tunnel','subway0','pier','ward','studio','archive','void'];
function drawPortrait(c,who,emo,t,cx,cy,scale){
 c.save();c.translate(cx,cy);c.scale(scale||1,scale||1);
 if(who==='tape0')drawTape0Portrait(c,emo||'calm',t||0);
 else if(typeof PCFG[who]!=='undefined')drawHumanPortrait(c,who,emo||'calm',t||0);
 c.restore();}

global.GameArtV2={
 VERSION, WHO, PCFG, EMOTIONS, EMOTION_LABEL, PORTRAIT_ORDER, BACKGROUNDS, GHOST_NAMES, GHOST_KIND, BOSS_NAMES, VENUE_NAMES, VENUES, VENUE_TONE,
 drawPortrait, drawSeo, drawGhost:drawGhostFigure, drawBoss:drawBossFigure,
 paintVenue, paintVenueAccents, paintStoryBg, drawObstacle, wallRects,
 glowSprite, drawGlow, grainTile, halfTile, halftoneOverlay,
 rayHit, FlashlightFX, PostFX, drawStoryFrame:GameArt.drawStoryFrame
};
})(typeof window!=='undefined'?window:this);
