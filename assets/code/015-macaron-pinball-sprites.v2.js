'use strict';
/* 015-macaron-pinball v2 code sprites — GameSpritesV2, tint/filter 지원, 외부 요청 0 */
(function(global){
const DATA={"chars": [{"name": "마리", "role": "파티시에", "hair": "#8b4a2b", "skin": "#ffe3c8", "outfit": "#fff7ed", "accent": "#f472b6", "hairStyle": 3}, {"name": "슈가", "role": "설탕 요정", "hair": "#fbcfe8", "skin": "#fff1f2", "outfit": "#f9a8d4", "accent": "#ffffff", "hairStyle": 4}, {"name": "코코", "role": "쇼콜라티에", "hair": "#3f2a1d", "skin": "#c98a5e", "outfit": "#78350f", "accent": "#fbbf24", "hairStyle": 2}, {"name": "레몬", "role": "배달 라이더", "hair": "#facc15", "skin": "#ffe9c9", "outfit": "#65a30d", "accent": "#fef08a", "hairStyle": 1}, {"name": "바닐라", "role": "전설의 할머니", "hair": "#f3f4f6", "skin": "#f2c79b", "outfit": "#7c2d12", "accent": "#fde68a", "hairStyle": 3}, {"name": "피오", "role": "피스타치오 왕자", "hair": "#84cc16", "skin": "#ffe3c8", "outfit": "#365314", "accent": "#d9f99d", "hairStyle": 5}], "style": "macaron"};
const EMOTIONS=["평온", "기쁨", "분노", "슬픔", "놀람", "윙크", "결의"];
function seeded(seed){let s=seed*9973+12345;return()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff;};}
const FLAVORS=[['딸기','#f9a8d4','#be185d'],['피스타치오','#bef264','#3f6212'],['레몬','#fde68a','#a16207'],['초콜릿','#b08968','#451a03'],['블루베리','#c4b5fd','#5b21b6'],['민트','#99f6e4','#115e59']];
function drawMacaronShape(x,cx,cy,r,fi,flash){
  const f=FLAVORS[fi%6];
  x.save();x.translate(cx,cy);
  x.fillStyle='rgba(0,0,0,.14)';x.beginPath();x.ellipse(3,r*.72,r*.94,r*.3,0,0,7);x.fill();
  const shell=(yy,h,col)=>{const g=x.createLinearGradient(0,yy-h,0,yy+h);g.addColorStop(0,flash?'#ffffff':col);g.addColorStop(1,f[2]);
    x.fillStyle=g;x.beginPath();x.ellipse(0,yy,r,h,0,0,7);x.fill();
    x.strokeStyle='rgba(120,72,40,.45)';x.lineWidth=2.4;x.stroke();};
  shell(r*.34,r*.52,f[1]);
  /* ruffled feet */
  x.fillStyle='#fff7ed';for(let i=0;i<14;i++){const a=i/14*Math.PI*2;x.beginPath();x.arc(Math.cos(a)*r*.92,Math.sin(a)*r*.2+2,r*.13,0,7);x.fill();}
  x.fillStyle='#fffdf5';x.beginPath();x.ellipse(0,2,r*.96,r*.3,0,0,7);x.fill();
  shell(-r*.34,r*.56,f[1]);
  /* sugar gloss + sprinkles */
  x.fillStyle='rgba(255,255,255,.72)';x.beginPath();x.ellipse(-r*.34,-r*.58,r*.42,r*.16,-.45,0,7);x.fill();
  const cols=['#f472b6','#fbbf24','#34d399','#60a5fa','#fff'];
  for(let i=0;i<12;i++){x.save();x.rotate(i*2.4);x.translate(r*.55,0);x.rotate(i);x.fillStyle=cols[i%5];x.fillRect(-5,-1.6,10,3.2);x.restore();}
  x.restore();
}
function drawPortrait(ctx,cx,cy,size,ci,ei){
  const ch=DATA.chars[ci%6],em=EMOTIONS[ei%7],astro=DATA.style==='astro';
  const rnd=seeded(ci*17+ei*3+1);
  ctx.save();ctx.translate(cx,cy);ctx.scale(size/200,size/200);
  /* backdrop */
  ctx.beginPath();ctx.arc(0,0,96,0,7);ctx.clip();
  const bg=ctx.createLinearGradient(0,-100,0,100);
  if(astro){bg.addColorStop(0,'#0b1238');bg.addColorStop(1,'#1e1b4b');}else{bg.addColorStop(0,'#fff7ed');bg.addColorStop(1,'#fbcfe8');}
  ctx.fillStyle=bg;ctx.fillRect(-100,-100,200,200);
  if(astro){ /* star chart + neon orbit */
    ctx.strokeStyle='rgba(103,232,249,.35)';ctx.lineWidth=1;
    for(let i=0;i<5;i++){ctx.beginPath();ctx.arc(0,10,34+i*15,0,7);ctx.stroke();}
    const pts=[];for(let i=0;i<26;i++){const px=-95+rnd()*190,py=-95+rnd()*150;pts.push([px,py]);ctx.fillStyle=rnd()>.7?'#ffd166':'#e0f2fe';ctx.beginPath();ctx.arc(px,py,rnd()*2+.6,0,7);ctx.fill();}
    ctx.strokeStyle='rgba(255,209,102,.75)';ctx.lineWidth=1.4;ctx.beginPath();
    for(let i=0;i<6;i++){const p=pts[(ci*4+i)%pts.length];i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]);}ctx.stroke();
    for(let k=0;k<2;k++){ctx.save();ctx.rotate(-.5+k*.9);ctx.strokeStyle=k?'rgba(244,114,182,.85)':'rgba(103,232,249,.9)';ctx.lineWidth=2.4;ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=9;ctx.beginPath();ctx.ellipse(0,8,88,30,0,0,7);ctx.stroke();ctx.restore();}
  }else{ /* pastel crayon + sugar gloss */
    const cols=['#f9a8d4','#fde68a','#a7f3d0','#bfdbfe','#ddd6fe'];
    for(let i=0;i<34;i++){ctx.strokeStyle=cols[i%5];ctx.globalAlpha=.5;ctx.lineWidth=5;ctx.lineCap='round';const y=-95+i*6;ctx.beginPath();ctx.moveTo(-100,y);for(let x=-100;x<=100;x+=20)ctx.lineTo(x,y+(rnd()-.5)*7);ctx.stroke();}
    ctx.globalAlpha=1;
    for(let i=0;i<42;i++){ctx.save();ctx.translate(-92+rnd()*184,-92+rnd()*184);ctx.rotate(rnd()*3);ctx.fillStyle=cols[i%5];ctx.fillRect(-5,-1.6,10,3.2);ctx.restore();}
    ctx.fillStyle='rgba(255,255,255,.5)';ctx.beginPath();ctx.ellipse(-42,-58,52,20,-.5,0,7);ctx.fill();
  }
  /* body / outfit */
  ctx.fillStyle=ch.outfit;ctx.beginPath();ctx.moveTo(-58,100);ctx.quadraticCurveTo(-52,42,-24,34);ctx.lineTo(24,34);ctx.quadraticCurveTo(52,42,58,100);ctx.closePath();ctx.fill();
  ctx.strokeStyle=astro?'rgba(103,232,249,.8)':'rgba(120,72,40,.55)';ctx.lineWidth=astro?1.6:3;ctx.stroke();
  ctx.fillStyle=ch.accent;ctx.beginPath();ctx.moveTo(-16,36);ctx.lineTo(0,58);ctx.lineTo(16,36);ctx.lineTo(8,34);ctx.lineTo(0,46);ctx.lineTo(-8,34);ctx.closePath();ctx.fill();
  ctx.beginPath();ctx.arc(0,72,7,0,7);ctx.fillStyle=ch.accent;ctx.fill();ctx.fillStyle='rgba(255,255,255,.75)';ctx.beginPath();ctx.arc(-2,69,2.4,0,7);ctx.fill();
  /* neck + face */
  ctx.fillStyle=ch.skin;ctx.fillRect(-9,22,18,18);
  ctx.beginPath();ctx.ellipse(0,-6,40,46,0,0,7);ctx.fill();
  ctx.strokeStyle=astro?'rgba(125,215,255,.65)':'rgba(120,72,40,.5)';ctx.lineWidth=astro?1.4:2.6;ctx.stroke();
  ctx.fillStyle=ch.skin;[-41,41].forEach(ex=>{ctx.beginPath();ctx.ellipse(ex,-2,7,10,0,0,7);ctx.fill();});
  /* hair by style */
  ctx.fillStyle=ch.hair;const hs=ch.hairStyle;
  if(hs===0){ctx.beginPath();ctx.ellipse(0,-30,46,34,0,Math.PI,0);ctx.quadraticCurveTo(52,40,38,66);ctx.lineTo(26,20);ctx.lineTo(-26,20);ctx.lineTo(-38,66);ctx.quadraticCurveTo(-52,40,-46,-30);ctx.fill();}
  else if(hs===1){ctx.beginPath();ctx.moveTo(-42,-18);for(let i=0;i<7;i++){ctx.lineTo(-42+i*14,-52-(i%2)*14);ctx.lineTo(-35+i*14,-30);}ctx.lineTo(42,-14);ctx.quadraticCurveTo(0,-38,-42,-18);ctx.fill();}
  else if(hs===2){ctx.beginPath();ctx.ellipse(0,-26,45,36,0,Math.PI,0);ctx.lineTo(44,34);ctx.quadraticCurveTo(20,22,18,-8);ctx.lineTo(-18,-8);ctx.quadraticCurveTo(-20,22,-44,34);ctx.closePath();ctx.fill();}
  else if(hs===3){ctx.beginPath();ctx.arc(0,-56,17,0,7);ctx.fill();ctx.beginPath();ctx.ellipse(0,-34,43,28,0,Math.PI,0);ctx.quadraticCurveTo(30,-52,0,-50);ctx.quadraticCurveTo(-30,-52,-43,-34);ctx.fill();}
  else if(hs===4){[-46,46].forEach(tx=>{ctx.beginPath();ctx.ellipse(tx,6,15,42,tx<0?.25:-.25,0,7);ctx.fill();ctx.fillStyle=ch.accent;ctx.beginPath();ctx.arc(tx*.82,-30,7,0,7);ctx.fill();ctx.fillStyle=ch.hair;});ctx.beginPath();ctx.ellipse(0,-34,43,27,0,Math.PI,0);ctx.quadraticCurveTo(0,-54,-43,-34);ctx.fill();}
  else{ctx.beginPath();ctx.moveTo(-44,30);ctx.quadraticCurveTo(-48,-58,0,-62);ctx.quadraticCurveTo(48,-58,44,30);ctx.lineTo(30,8);ctx.quadraticCurveTo(28,-34,0,-36);ctx.quadraticCurveTo(-28,-34,-30,8);ctx.closePath();ctx.fill();ctx.fillStyle=ch.accent;ctx.beginPath();ctx.arc(0,-58,6,0,7);ctx.fill();}
  /* accessory */
  ctx.fillStyle=ch.accent;
  if(astro){ctx.save();ctx.shadowColor=ch.accent;ctx.shadowBlur=8;ctx.beginPath();ctx.arc(30,-44,4,0,7);ctx.fill();ctx.restore();}
  else{ctx.beginPath();ctx.ellipse(-30,-44,11,6,-.5,0,7);ctx.fill();ctx.fillStyle='rgba(255,255,255,.8)';ctx.beginPath();ctx.ellipse(-33,-46,4,2,-.5,0,7);ctx.fill();}
  /* brows + eyes by emotion */
  const browY=em==='놀람'?-24:-18, tilt=em==='분노'?7:(em==='슬픔'?-6:2);
  ctx.strokeStyle='#3b2a20';ctx.lineWidth=3;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-26,browY+tilt);ctx.lineTo(-8,browY-tilt*.4);ctx.stroke();
  ctx.beginPath();ctx.moveTo(26,browY+tilt);ctx.lineTo(8,browY-tilt*.4);ctx.stroke();
  function eye(ex,closed,wink){
    if(closed||wink){ctx.strokeStyle='#2b1c12';ctx.lineWidth=3.4;ctx.beginPath();ctx.arc(ex,-4,8,Math.PI*1.08,Math.PI*1.92);ctx.stroke();return;}
    ctx.fillStyle='#fff';ctx.beginPath();ctx.ellipse(ex,-4,8.5,em==='놀람'?11:9.5,0,0,7);ctx.fill();
    ctx.fillStyle=astro?'#0ea5e9':'#7c2d12';ctx.beginPath();ctx.ellipse(ex,-3,4.6,6.4,0,0,7);ctx.fill();
    ctx.fillStyle='#111827';ctx.beginPath();ctx.ellipse(ex,-3,2.3,3.6,0,0,7);ctx.fill();
    ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(ex-1.6,-6,1.6,0,7);ctx.fill();
    ctx.strokeStyle='#2b1c12';ctx.lineWidth=2.6;ctx.beginPath();ctx.arc(ex,-5,8.5,Math.PI*1.05,Math.PI*1.95);ctx.stroke();
  }
  eye(-17,em==='기쁨',false);eye(17,em==='기쁨',em==='윙크');
  /* nose, blush, mouth */
  ctx.strokeStyle='rgba(150,90,60,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(1,4);ctx.quadraticCurveTo(4,9,0,11);ctx.stroke();
  ctx.fillStyle=astro?'rgba(244,114,182,.35)':'rgba(244,114,182,.55)';
  [-27,27].forEach(bx=>{ctx.beginPath();ctx.ellipse(bx,9,8,4.6,0,0,7);ctx.fill();});
  ctx.strokeStyle='#8a3b2e';ctx.fillStyle='#8a3b2e';ctx.lineWidth=3;
  if(em==='기쁨'||em==='윙크'){ctx.beginPath();ctx.arc(0,14,11,.15*Math.PI,.85*Math.PI);ctx.closePath();ctx.fill();ctx.fillStyle='#fda4af';ctx.beginPath();ctx.ellipse(0,21,6,3,0,0,7);ctx.fill();}
  else if(em==='분노'){ctx.beginPath();ctx.arc(0,30,9,1.15*Math.PI,1.85*Math.PI);ctx.stroke();
    ctx.strokeStyle='#ef4444';ctx.lineWidth=3;[[-34,-34],[34,-34]].forEach(p=>{ctx.beginPath();ctx.moveTo(p[0]-6,p[1]);ctx.lineTo(p[0]+6,p[1]);ctx.moveTo(p[0],p[1]-6);ctx.lineTo(p[0],p[1]+6);ctx.stroke();});}
  else if(em==='슬픔'){ctx.beginPath();ctx.arc(0,29,8,1.2*Math.PI,1.8*Math.PI);ctx.stroke();
    ctx.fillStyle='rgba(96,165,250,.9)';[-17,17].forEach(tx=>{ctx.beginPath();ctx.ellipse(tx,8,3,6,0,0,7);ctx.fill();});}
  else if(em==='놀람'){ctx.beginPath();ctx.ellipse(0,20,6,8,0,0,7);ctx.fill();}
  else if(em==='결의'){ctx.beginPath();ctx.moveTo(-8,20);ctx.lineTo(8,20);ctx.stroke();
    ctx.fillStyle=ch.accent;ctx.save();ctx.shadowColor=ch.accent;ctx.shadowBlur=astro?10:0;ctx.beginPath();ctx.arc(36,-16,3.4,0,7);ctx.arc(-36,-22,2.6,0,7);ctx.fill();ctx.restore();}
  else{ctx.beginPath();ctx.arc(0,13,8,.2*Math.PI,.8*Math.PI);ctx.stroke();}
  ctx.restore();
  /* frame ring */
  ctx.save();ctx.translate(cx,cy);ctx.strokeStyle=astro?'rgba(103,232,249,.9)':'rgba(244,114,182,.9)';ctx.lineWidth=Math.max(2,size*.016);
  if(astro){ctx.shadowColor=ctx.strokeStyle;ctx.shadowBlur=size*.05;}
  ctx.beginPath();ctx.arc(0,0,size*.485,0,7);ctx.stroke();ctx.restore();
}

function drawBallS(x,cx,cy,s,tint){const r=s*.34;
  const g=x.createRadialGradient(cx-6,cy-7,2,cx,cy,r);
  g.addColorStop(0,'#ffffff');g.addColorStop(.45,'#fbcfe8');g.addColorStop(1,tint||'#be185d');
  x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
  x.strokeStyle='rgba(131,24,67,.6)';x.lineWidth=2;x.stroke();
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.ellipse(cx-6,cy-8,5,3.4,-.6,0,7);x.fill();
  x.fillStyle='#fbbf24';x.beginPath();x.arc(cx+5,cy+5,3,0,7);x.fill();}
function drawFlipperS(x,cx,cy,s,tint){x.save();x.translate(cx,cy);x.rotate(.45);x.lineCap='round';
  x.strokeStyle='rgba(0,0,0,.15)';x.lineWidth=s*.26;x.beginPath();x.moveTo(-s*.42,6);x.lineTo(s*.42,6);x.stroke();
  const g=x.createLinearGradient(-s*.42,0,s*.42,0);g.addColorStop(0,'#fff7ed');g.addColorStop(1,tint||'#f472b6');
  x.strokeStyle=g;x.lineWidth=s*.24;x.beginPath();x.moveTo(-s*.42,0);x.lineTo(s*.42,0);x.stroke();
  x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=s*.06;x.beginPath();x.moveTo(-s*.42,-s*.06);x.lineTo(s*.42,-s*.06);x.stroke();
  x.fillStyle='#fff';x.beginPath();x.arc(-s*.42,0,s*.11,0,7);x.fill();
  x.fillStyle=tint||'#f472b6';x.beginPath();x.arc(-s*.42,0,s*.06,0,7);x.fill();x.restore();}
function drawTowerS(x,cx,cy,s,tint){for(let i=0;i<4;i++)drawMacaronShape(x,cx,cy+s*.36-i*s*.25,s*(.42-i*.07),i,false);
  if(tint){x.globalAlpha=.25;x.fillStyle=tint;x.beginPath();x.arc(cx,cy,s*.5,0,7);x.fill();x.globalAlpha=1;}}
const SPRITES={ball:drawBallS,flipper:drawFlipperS,tower:drawTowerS,
  macaron0:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,0,false),
  macaron1:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,1,false),
  macaron2:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,2,false),
  macaron3:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,3,false),
  macaron4:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,4,false),
  macaron5:(x,cx,cy,s,t)=>drawMacaronShape(x,cx,cy,s*.48,5,false)};
function draw(ctx,name,cx,cy,size,opts){opts=opts||{};ctx.save();if(opts.filter)ctx.filter=opts.filter;if(name==='fairy'||name==='portrait'){drawPortrait(ctx,cx,cy,size,opts.char||0,opts.emotion||0);}else if(SPRITES[name]){SPRITES[name](ctx,cx,cy,size,opts.tint||null);if(opts.tint&&name.indexOf('macaron')===0){ctx.globalAlpha=.3;ctx.fillStyle=opts.tint;ctx.beginPath();ctx.arc(cx,cy,size*.48,0,7);ctx.fill();}}ctx.restore();}
global.GameSpritesV2={version:'v2',game:'015-macaron-pinball',names:Object.keys(SPRITES).concat(['portrait']),emotions:EMOTIONS,chars:DATA.chars,draw:draw,drawPortrait:drawPortrait};
if(typeof module!=='undefined'&&module.exports)module.exports=global.GameSpritesV2;
})(typeof window!=='undefined'?window:globalThis);
