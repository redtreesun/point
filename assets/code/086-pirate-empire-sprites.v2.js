/* 086-pirate-empire sprites v2 — standalone, no dependencies */
"use strict";
/* art: portraits / backgrounds / sprites (code drawing) */
const EMOTIONS=["neutral","smile","angry","sad","surprise","determined","hurt"];
const EMO_LABEL={neutral:"평온",smile:"기쁨",angry:"분노",sad:"슬픔",surprise:"놀람",determined:"결의",hurt:"고통"};
const _glowCache={};
function glowSprite(color){if(_glowCache[color])return _glowCache[color];const c=document.createElement("canvas");c.width=c.height=128;const g=c.getContext("2d");const gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,color);gr.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=gr;g.fillRect(0,0,128,128);_glowCache[color]=c;return c;}
function drawGlow(ctx,x,y,r,color,alpha){ctx.save();ctx.globalAlpha=alpha==null?.55:alpha;ctx.globalCompositeOperation="lighter";ctx.drawImage(glowSprite(color),x-r,y-r,r*2,r*2);ctx.restore();}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function drawBackground(ctx,W,H,style,bg,t,scroll){
 scroll=scroll||0;const pals={cyber:[["#020d14","#062a3a","#00e5ff"],["#0d0214","#2a063a","#e500ff"],["#02140d","#063a2a","#00ff9d"],["#140d02","#3a2a06","#ffe500"],["#140202","#3a0606","#ff3860"],["#020214","#06063a","#4e7aff"],["#0d020d","#2e0630","#ff00e5"]],
 sea:[["#0b3b4f","#146b7a","#ffd166"],["#24343d","#4a6572","#caf0f8"],["#3a1408","#7a2d12","#ffb703"],["#101826","#24304d","#90e0ef"],["#0b2a4f","#146b8a","#ffe66d"],["#1c1026","#3d1d4d","#ff5c8a"]],
 relic:[["#2b1a08","#6b4212","#ffb703"],["#241a2e","#4a3560","#e0aaff"],["#062a33","#0f5a66","#06d6a0"],["#3a1c05","#8a4d12","#ffd166"],["#1a0d1f","#4d1d3d","#ff8500"]]};
 const pal=(pals[style]||pals.cyber)[Math.abs(bg||0)%(pals[style]||pals.cyber).length];
 const gr=ctx.createLinearGradient(0,0,0,H);gr.addColorStop(0,pal[0]);gr.addColorStop(.65,pal[1]);gr.addColorStop(1,pal[0]);ctx.fillStyle=gr;ctx.fillRect(0,0,W,H);
 ctx.save();
 if(style==="cyber"){
  // parallax towers
  for(let layer=0;layer<3;layer++){ctx.fillStyle=`rgba(0,0,0,${.25+layer*.18})`;const off=(scroll*(.1+layer*.12)+layer*90)%90;for(let x=-90;x<W+90;x+=90){const bh=180+((x*7+layer*131)%180+180)%180;ctx.fillRect(x-off,H-bh-layer*30,58,bh+layer*30);ctx.fillStyle=pal[2];ctx.globalAlpha=.5;for(let wy=H-bh+16;wy<H-30;wy+=26)if(((x+wy)>>3)%3===0)ctx.fillRect(x-off+10,wy,8,4);ctx.globalAlpha=1;ctx.fillStyle=`rgba(0,0,0,${.25+layer*.18})`;}}
  // circuit traces
  ctx.strokeStyle=pal[2];ctx.globalAlpha=.35;ctx.lineWidth=2;for(let i=0;i<9;i++){const y=((i*97+ (t*22*(i%3+1))%97)%(H+80))-40;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W*.3,y);ctx.lineTo(W*.3+34,y+34);ctx.lineTo(W,y+34);ctx.stroke();ctx.fillStyle=pal[2];ctx.beginPath();ctx.arc((t*60+i*83)%W,y,3.5,0,7);ctx.fill();}
  ctx.globalAlpha=1;drawGlow(ctx,W*.78,H*.2,150,pal[2],.28);
  // CRT scanlines
  ctx.fillStyle="rgba(0,0,0,.16)";for(let y=0;y<H;y+=4)ctx.fillRect(0,y,W,1.4);
 }else if(style==="sea"){
  // parchment vignette + compass
  ctx.strokeStyle="rgba(255,209,102,.5)";ctx.lineWidth=2;ctx.beginPath();ctx.arc(W*.82,H*.16,54,0,7);ctx.stroke();ctx.beginPath();ctx.arc(W*.82,H*.16,38,0,7);ctx.stroke();
  for(let i=0;i<8;i++){const a=i*Math.PI/4+t*.05;ctx.beginPath();ctx.moveTo(W*.82,H*.16);ctx.lineTo(W*.82+Math.cos(a)*54,H*.16+Math.sin(a)*54);ctx.stroke();}
  ctx.fillStyle="rgba(255,240,200,.9)";ctx.font="bold 15px serif";ctx.textAlign="center";ctx.fillText("N",W*.82,H*.16-62);
  // woodcut islands parallax
  for(let layer=0;layer<2;layer++){ctx.fillStyle=layer?"rgba(8,30,38,.85)":"rgba(20,70,80,.6)";const off=(scroll*(.15+layer*.2))%360;for(let x=-360;x<W+360;x+=360){ctx.beginPath();ctx.ellipse(x-off+140,H*.34+layer*70,150,34+layer*10,0,Math.PI,0);ctx.fill();ctx.strokeStyle="rgba(255,255,255,.25)";for(let k=0;k<4;k++){ctx.beginPath();ctx.ellipse(x-off+140,H*.34+layer*70,150-k*26,34-k*6,0,Math.PI*1.05,Math.PI*1.95);ctx.stroke();}}}
  // woodcut waves
  ctx.strokeStyle="rgba(255,255,255,.34)";ctx.lineWidth=2.4;for(let row=0;row<16;row++){const y=H*.42+row*30+Math.sin(t*1.6+row)*3;const off=((scroll*(1+row*.06)+row*47)%72);for(let x=-72;x<W+72;x+=72){ctx.beginPath();ctx.arc(x-off+36,y,30,Math.PI*1.08,Math.PI*1.92);ctx.stroke();ctx.beginPath();ctx.arc(x-off+36,y+7,18,Math.PI*1.1,Math.PI*1.9);ctx.stroke();}}
  drawGlow(ctx,W*.2,H*.14,120,"#ffd166",.35);ctx.fillStyle="#ffe9b0";ctx.beginPath();ctx.arc(W*.2,H*.14,34,0,7);ctx.fill();
 }else{
  // sun + pillars parallax + stone blocks + sand + glyphs
  drawGlow(ctx,W*.8,H*.16,160,"#ffb703",.4);ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(W*.8,H*.16,40,0,7);ctx.fill();ctx.strokeStyle="rgba(255,183,3,.6)";for(let i=0;i<12;i++){const a=i*Math.PI/6+t*.08;ctx.beginPath();ctx.moveTo(W*.8+Math.cos(a)*48,H*.16+Math.sin(a)*48);ctx.lineTo(W*.8+Math.cos(a)*66,H*.16+Math.sin(a)*66);ctx.stroke();}
  for(let layer=0;layer<2;layer++){const off=(scroll*(.12+layer*.22))%150;ctx.fillStyle=layer?"rgba(42,28,12,.92)":"rgba(90,60,26,.55)";for(let x=-150;x<W+150;x+=150){const px=x-off;ctx.fillRect(px,H*.3,44,H*.7);ctx.fillRect(px-8,H*.3,60,20);ctx.fillRect(px-8,H*.86,60,18);ctx.fillStyle="rgba(255,220,150,.5)";ctx.font="17px serif";ctx.textAlign="center";const gl="☀☥𓂀𓆣𓅓𓋹";for(let gy=0;gy<6;gy++)ctx.fillText(gl[(gy+((x/150)|0)+layer)%gl.length],px+22,H*.42+gy*58);ctx.fillStyle=layer?"rgba(42,28,12,.92)":"rgba(90,60,26,.55)";}}
  ctx.strokeStyle="rgba(0,0,0,.28)";ctx.lineWidth=2;for(let y=H*.62;y<H;y+=44){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();for(let x=((y*3)%80);x<W;x+=80){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+44);ctx.stroke();}}
  ctx.fillStyle="rgba(255,220,150,.55)";for(let i=0;i<130;i++){const sx=(i*73+Math.sin(i)*40)%W,sy=H*.6+((i*41)%(H*.4));ctx.fillRect(sx,sy,2.4,2.4);}
  // drifting sand
  ctx.strokeStyle="rgba(255,220,150,.3)";for(let i=0;i<7;i++){const y=(i*113+t*36)%H;ctx.beginPath();ctx.moveTo(((t*70+i*90)%(W+160))-80,y);ctx.lineTo(((t*70+i*90)%(W+160))-20,y-8);ctx.stroke();}
 }
 ctx.restore();
 // vignette
 const vg=ctx.createRadialGradient(W/2,H/2,H*.32,W/2,H/2,H*.78);vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.5)");ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
}
function _portraitRaw(ctx,x,y,w,h,ch,emo,style){
 const cx=x+w/2,cy=y+h*.44,fr=w*.30;
 ctx.save();rr(ctx,x,y,w,h,18);ctx.clip();
 const gr=ctx.createLinearGradient(x,y,x,y+h);gr.addColorStop(0,ch.cloth);gr.addColorStop(1,"#0a0a14");ctx.fillStyle=gr;ctx.fillRect(x,y,w,h);
 ctx.globalAlpha=.3;ctx.strokeStyle=ch.eye;ctx.lineWidth=2;
 if(style==="cyber"){for(let i=0;i<6;i++){ctx.beginPath();ctx.moveTo(x,y+i*h/5);ctx.lineTo(x+w*.4,y+i*h/5);ctx.lineTo(x+w*.4+22,y+i*h/5+22);ctx.lineTo(x+w,y+i*h/5+22);ctx.stroke();}}
 else if(style==="sea"){for(let i=0;i<7;i++){ctx.beginPath();ctx.arc(x+w*.2+(i%3)*w*.3,y+h*.15+i*h*.13,w*.16,Math.PI,0);ctx.stroke();}}
 else{ctx.font=`${w*.11}px serif`;ctx.fillStyle=ch.eye;ctx.textAlign="center";const gl="☀☥𓂀𓆣𓋹☀";for(let i=0;i<6;i++)ctx.fillText(gl[i],x+w*(.14+(i%3)*.36),y+h*(.16+((i/3)|0)*.68));}
 ctx.globalAlpha=1;drawGlow(ctx,cx,cy,fr*2.1,ch.eye,.30);
 const bob=(emo==="smile"?Math.sin(Date.now()/300)*2:0);
 // shoulders / cloth
 ctx.fillStyle=ch.cloth;ctx.beginPath();ctx.ellipse(cx,y+h*1.02,w*.46,h*.42,0,Math.PI,0);ctx.fill();
 ctx.strokeStyle=ch.eye;ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx-w*.2,y+h*.8);ctx.lineTo(cx,y+h*.94);ctx.lineTo(cx+w*.2,y+h*.8);ctx.stroke();
 ctx.fillStyle=ch.eye;ctx.beginPath();ctx.arc(cx,y+h*.9,w*.035,0,7);ctx.fill();
 // neck + face
 ctx.fillStyle=ch.skin;ctx.fillRect(cx-fr*.28,cy+fr*.72,fr*.56,fr*.62);
 ctx.beginPath();ctx.ellipse(cx,cy+bob,fr,fr*1.14,0,0,7);ctx.fill();
 ctx.beginPath();ctx.ellipse(cx-fr,cy+bob,fr*.17,fr*.26,0,0,7);ctx.ellipse(cx+fr,cy+bob,fr*.17,fr*.26,0,0,7);ctx.fill();
 // hair
 ctx.fillStyle=ch.hair;
 if(ch.hairStyle===0){ctx.beginPath();ctx.ellipse(cx,cy-fr*.52+bob,fr*1.14,fr*.86,0,Math.PI,0);ctx.fill();ctx.fillRect(cx-fr*1.14,cy-fr*.55+bob,fr*.34,fr*1.9);ctx.fillRect(cx+fr*.8,cy-fr*.55+bob,fr*.34,fr*1.9);ctx.beginPath();ctx.ellipse(cx-fr*.42,cy-fr*.78+bob,fr*.55,fr*.4,-.5,0,7);ctx.ellipse(cx+fr*.42,cy-fr*.78+bob,fr*.55,fr*.4,.5,0,7);ctx.fill();}
 else if(ch.hairStyle===1){ctx.beginPath();ctx.ellipse(cx,cy-fr*.62+bob,fr*1.04,fr*.72,0,Math.PI,0);ctx.fill();for(let i=-2;i<=2;i++){ctx.beginPath();ctx.moveTo(cx+i*fr*.36,cy-fr*1.05+bob);ctx.lineTo(cx+i*fr*.36+fr*.2,cy-fr*1.55+bob);ctx.lineTo(cx+i*fr*.36+fr*.42,cy-fr*.95+bob);ctx.fill();}}
 else if(ch.hairStyle===2){ctx.beginPath();ctx.ellipse(cx,cy-fr*.66+bob,fr*1.02,fr*.66,0,Math.PI,0);ctx.fill();ctx.fillRect(cx-fr*1.02,cy-fr*.7+bob,fr*.22,fr*.9);}
 else{ctx.beginPath();ctx.ellipse(cx,cy-fr*.86+bob,fr*.92,fr*.42,0,Math.PI,0);ctx.fill();}
 // accessory
 ctx.strokeStyle=ch.eye;ctx.fillStyle=ch.eye;ctx.lineWidth=3;
 if(ch.acc==="antenna"){ctx.beginPath();ctx.moveTo(cx+fr*.6,cy-fr*1.15+bob);ctx.lineTo(cx+fr*.85,cy-fr*1.7+bob);ctx.stroke();drawGlow(ctx,cx+fr*.85,cy-fr*1.72+bob,fr*.32,ch.eye,.8);ctx.beginPath();ctx.arc(cx+fr*.85,cy-fr*1.72+bob,fr*.11,0,7);ctx.fill();}
 if(ch.acc==="visor"||ch.acc==="glasses"){ctx.strokeRect(cx-fr*.78,cy-fr*.28+bob,fr*.62,fr*.44);ctx.strokeRect(cx+fr*.16,cy-fr*.28+bob,fr*.62,fr*.44);ctx.beginPath();ctx.moveTo(cx-fr*.16,cy-fr*.1+bob);ctx.lineTo(cx+fr*.16,cy-fr*.1+bob);ctx.stroke();}
 if(ch.acc==="crown"){ctx.fillStyle="#ffd166";ctx.beginPath();ctx.moveTo(cx-fr*.62,cy-fr*1.08+bob);for(let i=0;i<4;i++){ctx.lineTo(cx-fr*.62+i*fr*.42,cy-fr*1.52+bob);ctx.lineTo(cx-fr*.4+i*fr*.42,cy-fr*1.08+bob);}ctx.closePath();ctx.fill();}
 if(ch.acc==="hat"){ctx.fillStyle=ch.cloth;ctx.beginPath();ctx.ellipse(cx,cy-fr*1.02+bob,fr*1.3,fr*.3,0,0,7);ctx.fill();ctx.fillRect(cx-fr*.72,cy-fr*1.62+bob,fr*1.44,fr*.66);ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(cx,cy-fr*1.3+bob,fr*.18,0,7);ctx.fill();}
 if(ch.acc==="bandana"||ch.acc==="turban"){ctx.fillStyle=ch.eye;ctx.beginPath();ctx.ellipse(cx,cy-fr*.82+bob,fr*1.06,fr*.5,0,Math.PI,0);ctx.fill();ctx.beginPath();ctx.arc(cx+fr*.7,cy-fr*1.12+bob,fr*.2,0,7);ctx.fill();}
 if(ch.acc==="chef"){ctx.fillStyle="#fff8ea";ctx.beginPath();ctx.ellipse(cx,cy-fr*1.28+bob,fr*.86,fr*.55,0,0,7);ctx.fill();ctx.fillRect(cx-fr*.8,cy-fr*1.15+bob,fr*1.6,fr*.34);}
 if(ch.acc==="beard"){ctx.fillStyle=ch.hair;ctx.beginPath();ctx.ellipse(cx,cy+fr*.78+bob,fr*.82,fr*.72,0,0,Math.PI);ctx.fill();}
 if(ch.acc==="shell"){ctx.fillStyle="#ffd6e0";for(let i=-2;i<=2;i++){ctx.beginPath();ctx.arc(cx+i*fr*.34,cy-fr*1.08+bob-Math.abs(i)*-fr*.06,fr*.15,0,7);ctx.fill();}}
 if(ch.acc==="scarf"){ctx.strokeStyle=ch.eye;ctx.lineWidth=fr*.22;ctx.beginPath();ctx.moveTo(cx-fr*.7,cy+fr*1.12+bob);ctx.quadraticCurveTo(cx,cy+fr*1.42+bob,cx+fr*.7,cy+fr*1.12+bob);ctx.stroke();}
 if(ch.acc==="bolt"){ctx.fillStyle="#ffd94e";ctx.beginPath();ctx.moveTo(cx+fr*.1,cy-fr*1.7+bob);ctx.lineTo(cx-fr*.28,cy-fr*.95+bob);ctx.lineTo(cx+fr*.02,cy-fr*.95+bob);ctx.lineTo(cx-fr*.12,cy-fr*.5+bob);ctx.lineTo(cx+fr*.42,cy-fr*1.18+bob);ctx.lineTo(cx+fr*.1,cy-fr*1.18+bob);ctx.closePath();ctx.fill();}
 if(ch.acc==="compass"){ctx.strokeStyle="#ffd166";ctx.beginPath();ctx.arc(cx,cy+fr*1.5,fr*.3,0,7);ctx.stroke();ctx.beginPath();ctx.moveTo(cx,cy+fr*1.5);ctx.lineTo(cx+fr*.18,cy+fr*1.32);ctx.stroke();}
 if(ch.acc==="epaulet"){ctx.fillStyle="#ffd166";ctx.fillRect(cx-w*.44,y+h*.76,w*.2,10);ctx.fillRect(cx+w*.24,y+h*.76,w*.2,10);}
 if(ch.acc==="scar"){ctx.strokeStyle="rgba(120,40,40,.8)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(cx+fr*.42,cy-fr*.3+bob);ctx.lineTo(cx+fr*.62,cy+fr*.34+bob);ctx.stroke();}
 // brows
 const browY=cy-fr*.34+bob;ctx.strokeStyle="#2a1a12";ctx.lineWidth=Math.max(3,fr*.09);ctx.lineCap="round";
 const brow=(sx,dy,tilt)=>{ctx.beginPath();ctx.moveTo(cx+sx*fr*.62,browY+dy+tilt);ctx.quadraticCurveTo(cx+sx*fr*.4,browY+dy-fr*.1,cx+sx*fr*.16,browY+dy-tilt);ctx.stroke();};
 if(emo==="angry"||emo==="determined"){brow(-1,0,-fr*.16);brow(1,0,-fr*.16);}
 else if(emo==="sad"||emo==="hurt"){brow(-1,-fr*.06,fr*.18);brow(1,-fr*.06,fr*.18);}
 else if(emo==="surprise"){brow(-1,-fr*.2,0);brow(1,-fr*.2,0);}
 else{brow(-1,0,fr*.03);brow(1,0,fr*.03);}
 // eyes
 const ey=cy-fr*.02+bob;
 for(const sx of[-1,1]){const ex=cx+sx*fr*.4;
  if(emo==="smile"){ctx.strokeStyle="#2a1a12";ctx.lineWidth=fr*.09;ctx.beginPath();ctx.arc(ex,ey+fr*.08,fr*.2,Math.PI*1.08,Math.PI*1.92);ctx.stroke();}
  else if(emo==="hurt"){ctx.strokeStyle="#2a1a12";ctx.lineWidth=fr*.09;ctx.beginPath();ctx.moveTo(ex-fr*.18,ey-fr*.14);ctx.lineTo(ex+fr*.18,ey+fr*.14);ctx.moveTo(ex+fr*.18,ey-fr*.14);ctx.lineTo(ex-fr*.18,ey+fr*.14);ctx.stroke();}
  else{const r=emo==="surprise"?fr*.24:fr*.19;ctx.fillStyle="#fff";ctx.beginPath();ctx.ellipse(ex,ey,r,r*1.22,0,0,7);ctx.fill();ctx.fillStyle=ch.eye;ctx.beginPath();ctx.arc(ex,ey,r*.62,0,7);ctx.fill();ctx.fillStyle="#141420";ctx.beginPath();ctx.arc(ex,ey,r*.3,0,7);ctx.fill();ctx.fillStyle="#fff";ctx.beginPath();ctx.arc(ex-r*.22,ey-r*.3,r*.16,0,7);ctx.fill();
   if(emo==="angry"||emo==="determined"){ctx.strokeStyle="#2a1a12";ctx.lineWidth=fr*.08;ctx.beginPath();ctx.moveTo(ex-fr*.24,ey-fr*.24);ctx.lineTo(ex+fr*.24,ey-fr*.24);ctx.stroke();}}}
 // nose, blush, tears/sweat
 ctx.strokeStyle="rgba(120,70,40,.65)";ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(cx,cy+fr*.18+bob);ctx.lineTo(cx-fr*.07,cy+fr*.4+bob);ctx.stroke();
 ctx.fillStyle="rgba(255,120,150,.4)";ctx.beginPath();ctx.ellipse(cx-fr*.66,cy+fr*.38+bob,fr*.2,fr*.11,0,0,7);ctx.ellipse(cx+fr*.66,cy+fr*.38+bob,fr*.2,fr*.11,0,0,7);ctx.fill();
 if(emo==="sad"){ctx.fillStyle="#7fd8ff";for(const sx of[-1,1]){ctx.beginPath();ctx.ellipse(cx+sx*fr*.4,cy+fr*.42+bob,fr*.09,fr*.2,0,0,7);ctx.fill();}}
 if(emo==="surprise"||emo==="hurt"){ctx.fillStyle="#bdeaff";ctx.beginPath();ctx.ellipse(cx+fr*.92,cy-fr*.5+bob,fr*.11,fr*.22,.4,0,7);ctx.fill();}
 // mouth
 const my=cy+fr*.68+bob;ctx.strokeStyle="#7a2d35";ctx.fillStyle="#7a2d35";ctx.lineWidth=fr*.09;
 if(emo==="smile"){ctx.beginPath();ctx.arc(cx,my-fr*.12,fr*.34,Math.PI*.12,Math.PI*.88);ctx.fill();}
 else if(emo==="angry"){ctx.beginPath();ctx.moveTo(cx-fr*.3,my+fr*.12);ctx.quadraticCurveTo(cx,my-fr*.16,cx+fr*.3,my+fr*.12);ctx.stroke();}
 else if(emo==="sad"){ctx.beginPath();ctx.arc(cx,my+fr*.3,fr*.26,Math.PI*1.15,Math.PI*1.85);ctx.stroke();}
 else if(emo==="surprise"){ctx.beginPath();ctx.ellipse(cx,my,fr*.17,fr*.26,0,0,7);ctx.fill();}
 else if(emo==="determined"){ctx.beginPath();ctx.moveTo(cx-fr*.3,my);ctx.lineTo(cx+fr*.3,my);ctx.stroke();}
 else if(emo==="hurt"){ctx.beginPath();for(let i=0;i<=4;i++){const px=cx-fr*.3+i*fr*.15,py=my+(i%2?-fr*.1:fr*.08);i?ctx.lineTo(px,py):ctx.moveTo(px,py);}ctx.stroke();}
 else{ctx.beginPath();ctx.arc(cx,my-fr*.16,fr*.24,Math.PI*.2,Math.PI*.8);ctx.stroke();}
 ctx.restore();
 ctx.strokeStyle=ch.eye;ctx.lineWidth=3;rr(ctx,x+1.5,y+1.5,w-3,h-3,18);ctx.stroke();
}
function drawPortrait(ctx,x,y,w,h,ch,emo,style,opts){
 opts=opts||{};if(!opts.tint&&!opts.filter){_portraitRaw(ctx,x,y,w,h,ch,emo,style);return;}
 const c=document.createElement("canvas");c.width=Math.max(2,w|0);c.height=Math.max(2,h|0);const g=c.getContext("2d");_portraitRaw(g,0,0,w,h,ch,emo,style);
 if(opts.tint){g.globalCompositeOperation="source-atop";g.globalAlpha=opts.tintAlpha==null?.32:opts.tintAlpha;g.fillStyle=opts.tint;g.fillRect(0,0,w,h);}
 ctx.save();if(opts.filter)ctx.filter=opts.filter;ctx.drawImage(c,x,y,w,h);ctx.restore();
}
function drawSprite(ctx,kind,x,y,s,t,style,opts){
 opts=opts||{};ctx.save();ctx.translate(x,y);if(opts.filter)ctx.filter=opts.filter;if(opts.flip)ctx.scale(-1,1);
 const bob=Math.sin(t*4+x*.01)*s*.05;ctx.translate(0,bob);
 const main=opts.tint||(style==="cyber"?"#19d3ff":style==="sea"?"#ffd166":"#ffb703");
 if(kind==="boss"){drawGlow(ctx,0,0,s*1.5,"#ff3860",.5);}
 if(style==="cyber"){
  if(kind==="player"){ctx.fillStyle="#123a52";rr(ctx,-s*.42,-s*.5,s*.84,s*1.0,10);ctx.fill();ctx.strokeStyle=main;ctx.lineWidth=3;ctx.stroke();ctx.fillStyle=main;ctx.beginPath();ctx.arc(0,-s*.18,s*.2,0,7);ctx.fill();ctx.fillStyle="#0a1420";ctx.fillRect(-s*.3,s*.12,s*.6,s*.18);ctx.fillStyle="#ff00e5";ctx.fillRect(-s*.62,-s*.1,s*.2,s*.5);ctx.fillRect(s*.42,-s*.1,s*.2,s*.5);drawGlow(ctx,0,s*.62,s*.5,"#00e5ff",.7);}
  else if(kind==="item"){ctx.rotate(t*2);ctx.fillStyle="#ffd94e";ctx.beginPath();for(let i=0;i<6;i++){const a=i*Math.PI/3;ctx.lineTo(Math.cos(a)*s*.4,Math.sin(a)*s*.4);}ctx.closePath();ctx.fill();ctx.fillStyle="#7a4a00";ctx.beginPath();ctx.arc(0,0,s*.15,0,7);ctx.fill();}
  else{const big=kind==="boss"?1.6:1;ctx.scale(big,big);ctx.fillStyle=kind==="tank"?"#3d2b4f":"#2b1230";rr(ctx,-s*.46,-s*.42,s*.92,s*.84,12);ctx.fill();ctx.strokeStyle="#ff3860";ctx.lineWidth=3;ctx.stroke();ctx.fillStyle="#ff3860";ctx.beginPath();ctx.arc(-s*.18,-s*.08,s*.11,0,7);ctx.arc(s*.18,-s*.08,s*.11,0,7);ctx.fill();ctx.strokeStyle="#ff9db0";ctx.beginPath();ctx.moveTo(-s*.46,s*.3);ctx.lineTo(-s*.75,s*.55);ctx.moveTo(s*.46,s*.3);ctx.lineTo(s*.75,s*.55);ctx.stroke();if(kind==="bomber"){ctx.fillStyle=Math.sin(t*14)>0?"#fff":"#ff3860";ctx.beginPath();ctx.arc(0,s*.18,s*.14,0,7);ctx.fill();}}
 }else if(style==="sea"){
  if(kind==="item"){ctx.fillStyle="#8a5a2b";rr(ctx,-s*.36,-s*.3,s*.72,s*.6,7);ctx.fill();ctx.strokeStyle="#ffd166";ctx.lineWidth=3;ctx.stroke();ctx.fillStyle="#ffd166";ctx.font=`bold ${s*.5}px serif`;ctx.textAlign="center";ctx.fillText("★",0,s*.18);}
  else{const big=kind==="boss"?1.7:kind==="galleon"?1.3:1;ctx.scale(big,big);ctx.fillStyle=kind==="player"?"#7a1f2b":"#3d2b1a";ctx.beginPath();ctx.moveTo(-s*.55,s*.28);ctx.lineTo(s*.55,s*.28);ctx.lineTo(s*.34,s*.62);ctx.lineTo(-s*.34,s*.62);ctx.closePath();ctx.fill();ctx.strokeStyle="#e8d9b0";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,s*.28);ctx.lineTo(0,-s*.72);ctx.stroke();ctx.fillStyle=kind==="player"?"#fff3d6":kind==="fireship"?"#ff7b3c":"#2b2b3a";ctx.beginPath();ctx.moveTo(0,-s*.72);ctx.quadraticCurveTo(s*.55,-s*.3,0,s*.12);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(0,-s*.6);ctx.quadraticCurveTo(-s*.45,-s*.25,0,s*.08);ctx.closePath();ctx.fill();ctx.fillStyle=main;ctx.beginPath();ctx.moveTo(0,-s*.72);ctx.lineTo(s*.4,-s*.6);ctx.lineTo(0,-s*.48);ctx.fill();ctx.fillStyle="#141420";for(let i=-1;i<=1;i++){ctx.beginPath();ctx.arc(i*s*.28,s*.4,s*.07,0,7);ctx.fill();}if(kind==="fireship"){drawGlow(ctx,0,-s*.2,s*.8,"#ff7b3c",.7);}}
 }else{
  if(kind==="player"){ctx.fillStyle="#8a5a2b";rr(ctx,-s*.28,-s*.18,s*.56,s*.72,10);ctx.fill();ctx.fillStyle="#d99e73";ctx.beginPath();ctx.arc(0,-s*.42,s*.3,0,7);ctx.fill();ctx.fillStyle="#5a3317";ctx.beginPath();ctx.ellipse(0,-s*.62,s*.48,s*.16,0,0,7);ctx.fill();ctx.fillRect(-s*.3,-s*.92,s*.6,s*.34);ctx.strokeStyle="#3a2410";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(s*.3,0);ctx.quadraticCurveTo(s*.85,-s*.4,s*.7,-s*.85);ctx.stroke();}
  else if(kind==="item"){ctx.rotate(Math.sin(t*3)*.3);drawGlow(ctx,0,0,s*.8,"#ffb703",.65);ctx.fillStyle="#ffd166";ctx.beginPath();ctx.moveTo(0,-s*.5);ctx.lineTo(s*.34,0);ctx.lineTo(0,s*.5);ctx.lineTo(-s*.34,0);ctx.closePath();ctx.fill();ctx.strokeStyle="#fff3d6";ctx.stroke();}
  else if(kind==="anchor"){ctx.strokeStyle="#06d6a0";ctx.lineWidth=5;drawGlow(ctx,0,0,s*.8,"#06d6a0",.6);ctx.beginPath();ctx.arc(0,0,s*.34,0,7);ctx.stroke();ctx.fillStyle="#caf0f8";ctx.beginPath();ctx.arc(0,0,s*.1,0,7);ctx.fill();}
  else{const big=kind==="boss"?1.8:1;ctx.scale(big,big);
   if(kind==="bat"){ctx.fillStyle="#3d2b4f";ctx.beginPath();ctx.ellipse(0,0,s*.3,s*.36,0,0,7);ctx.fill();for(const sx of[-1,1]){ctx.beginPath();ctx.moveTo(sx*s*.2,0);ctx.quadraticCurveTo(sx*s*.85,-s*.55-Math.sin(t*12)*s*.18,sx*s*.95,s*.18);ctx.quadraticCurveTo(sx*s*.55,s*.05,sx*s*.28,s*.3);ctx.fill();}ctx.fillStyle="#ff3860";ctx.beginPath();ctx.arc(-s*.11,-s*.08,s*.06,0,7);ctx.arc(s*.11,-s*.08,s*.06,0,7);ctx.fill();}
   else if(kind==="scarab"){ctx.fillStyle="#b8860b";ctx.beginPath();ctx.ellipse(0,0,s*.48,s*.36,0,0,7);ctx.fill();ctx.strokeStyle="#5a3a00";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(0,-s*.36);ctx.lineTo(0,s*.36);ctx.stroke();ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(0,-s*.38,s*.16,0,7);ctx.fill();}
   else{ctx.fillStyle=kind==="mummy"?"#e8e0c8":"#6b5a43";rr(ctx,-s*.36,-s*.62,s*.72,s*1.24,14);ctx.fill();ctx.strokeStyle="rgba(0,0,0,.4)";for(let i=0;i<5;i++){ctx.beginPath();ctx.moveTo(-s*.36,-s*.4+i*s*.24);ctx.lineTo(s*.36,-s*.28+i*s*.24);ctx.stroke();}ctx.fillStyle="#ff3860";ctx.beginPath();ctx.arc(-s*.15,-s*.4,s*.08,0,7);ctx.arc(s*.15,-s*.4,s*.08,0,7);ctx.fill();if(kind==="boss"){ctx.fillStyle="#ffd166";ctx.beginPath();ctx.arc(0,-s*.92,s*.3,0,7);ctx.fill();}}}
 }
 ctx.restore();
}

const _CHARS=[{"name": "마리나", "role": "선장", "skin": "#c98a5e", "hair": "#3a1f12", "cloth": "#7a1f2b", "eye": "#2ec4b6", "acc": "hat", "hairStyle": 0}, {"name": "핀", "role": "항해사", "skin": "#f2c9a4", "hair": "#e8b34b", "cloth": "#1f4d5a", "eye": "#3a86ff", "acc": "compass", "hairStyle": 1}, {"name": "로사", "role": "포수장", "skin": "#8a5a3b", "hair": "#141414", "cloth": "#5a2d82", "eye": "#ffd166", "acc": "bandana", "hairStyle": 2}, {"name": "포코", "role": "요리사", "skin": "#f6d7b8", "hair": "#c1443c", "cloth": "#e8e0c8", "eye": "#6a994e", "acc": "chef", "hairStyle": 3}, {"name": "베일 제독", "role": "해군 제독", "skin": "#d99e73", "hair": "#d9d9d9", "cloth": "#16283f", "eye": "#90e0ef", "acc": "epaulet", "hairStyle": 3}, {"name": "검은수염", "role": "해적왕", "skin": "#b97a56", "hair": "#101010", "cloth": "#1c1c22", "eye": "#ff3860", "acc": "beard", "hairStyle": 2}, {"name": "네레", "role": "바다 신녀", "skin": "#a8dadc", "hair": "#2ec4b6", "cloth": "#0b3b4f", "eye": "#caf0f8", "acc": "shell", "hairStyle": 0}];
const _STYLE="sea";
function _resolveChar(c){if(typeof c==="number")return _CHARS[c%_CHARS.length];const f=_CHARS.find(x=>x.name===c);return f||_CHARS[0];}
window.GameSpritesV2={
 version:2,id:"086-pirate-empire",style:_STYLE,characters:_CHARS,emotions:EMOTIONS,emotionLabels:EMO_LABEL,
 backgrounds:["산호 항구", "안개 해협", "화산 군도", "유령 해역", "황금 항로", "해적왕의 만"],
 kinds:["player","boss","item","sloop","brig","galleon","fireship"],
 drawPortrait(ctx,x,y,w,h,character,emotion,opts){drawPortrait(ctx,x,y,w,h,_resolveChar(character),EMOTIONS.includes(emotion)?emotion:"neutral",_STYLE,opts||{});},
 drawBackground(ctx,w,h,bgIndex,t,opts){opts=opts||{};ctx.save();if(opts.filter)ctx.filter=opts.filter;drawBackground(ctx,w,h,_STYLE,bgIndex||0,t||0,opts.scroll||0);ctx.restore();
   if(opts.tint){ctx.save();ctx.globalAlpha=opts.tintAlpha==null?.25:opts.tintAlpha;ctx.fillStyle=opts.tint;ctx.fillRect(0,0,w,h);ctx.restore();}},
 drawSprite(ctx,kind,x,y,size,t,opts){drawSprite(ctx,kind,x,y,size,t||0,_STYLE,opts||{});},
 drawGlow:drawGlow
};
if(typeof module!=="undefined"&&module.exports)module.exports=window.GameSpritesV2;
