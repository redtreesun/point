/* GameSpritesV2 — 055-fluff-pick 전용 화풍: 청화백자 선화 + 펠트 질감 무대사 버블 (공유 플랫 얼굴 복붙 아님) */
(function(global){
'use strict';
var STYLE='porcelain';
var CHARACTERS=[{"name": "보미", "skin": "#ffe8d8", "hair": "#2654a4", "cloth": "#8fb3d9", "acc": "#e86a4a", "hairStyle": 3, "seed": 1, "ears": false}, {"name": "청화", "skin": "#eaf2ff", "hair": "#8fb3d9", "cloth": "#2654a4", "acc": "#2654a4", "hairStyle": 1, "seed": 4, "ears": false}, {"name": "목장 노인", "skin": "#f0dcc0", "hair": "#cccccc", "cloth": "#7a8a9a", "acc": "#c9a86a", "hairStyle": 2, "seed": 7, "ears": false}, {"name": "얼음왕", "skin": "#d8ecff", "hair": "#a0d8ff", "cloth": "#3d6fb4", "acc": "#a0d8ff", "hairStyle": 0, "seed": 10, "ears": false}, {"name": "기록자", "skin": "#e6e0f0", "hair": "#5a4a7a", "cloth": "#4a3a6a", "acc": "#b8a8e0", "hairStyle": 1, "seed": 13, "ears": false}, {"name": "왕 도깨비", "skin": "#fff0c8", "hair": "#e9b44c", "cloth": "#c9972e", "acc": "#ffd76a", "hairStyle": 3, "seed": 16, "ears": true}];
var EMOTIONS=['평온','기쁨','슬픔','분노','놀람','두려움','결의'];
var FILTERS=['원본','따뜻함','차가움','흑백','세피아','네온'];
var TINTS=['#ffffff','#ffd9a0','#a0d8ff','#ffb3d9','#b3ffc8'];
var tint='#ffffff',filter='원본',glowCache={};
function hexA(hex,a){var n=parseInt(hex.slice(1),16);return 'rgba('+((n>>16)&255)+','+((n>>8)&255)+','+(n&255)+','+a+')';}
function blob(c,x,y,rx,ry,seed,wob){c.beginPath();for(var i=0;i<=24;i++){var a=i/24*6.2832;var k=1+Math.sin(a*3+seed)*wob+Math.sin(a*5+seed*2.1)*wob*.6;var px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}
function hatch(c,x,y,r,seed,col){c.save();c.strokeStyle=col;c.lineWidth=1.4;c.globalAlpha=.55;for(var i=-6;i<7;i++){c.beginPath();c.moveTo(x-r*.8,y+i*r*.13);c.lineTo(x+r*.8,y+i*r*.13-r*.25);c.stroke();}c.restore();}
function dots(c,x,y,r,col){c.save();c.fillStyle=col;for(var yy=-r;yy<r;yy+=7)for(var xx=-r;xx<r;xx+=7){if(xx*xx+yy*yy<r*r){c.beginPath();c.arc(x+xx,y+yy,1.7,0,6.283);c.fill();}}c.restore();}
function glow(c,x,y,r,col){var key=col;if(!glowCache[key]){try{var oc=document.createElement('canvas');oc.width=oc.height=128;var g=oc.getContext('2d');var gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,hexA(col,.55));gr.addColorStop(1,hexA(col,0));g.fillStyle=gr;g.fillRect(0,0,128,128);glowCache[key]=oc;}catch(e){glowCache[key]=null;}}if(glowCache[key])c.drawImage(glowCache[key],x-r,y-r,r*2,r*2);}
function face(c,x,y,r,ch,emo,t){
 var bob=Math.sin(t*2.2+ch.seed)*r*.02;c.save();c.translate(x,y+bob);
 var skin=ch.skin,hair=ch.hair,acc=ch.acc;
 /* 몸/옷 */
 c.fillStyle=ch.cloth;
 if(STYLE==='woodcut'){c.beginPath();c.moveTo(-r*.95,r*1.5);c.lineTo(-r*.55,r*.55);c.lineTo(r*.55,r*.55);c.lineTo(r*.95,r*1.5);c.closePath();c.fill();hatch(c,0,r*1.05,r*.8,ch.seed,'rgba(0,0,0,.5)');}
 else if(STYLE==='ink'){c.strokeStyle=ch.cloth;c.lineWidth=r*.16;c.lineCap='round';c.beginPath();c.moveTo(-r*.7,r*1.45);c.quadraticCurveTo(0,r*.55,r*.7,r*1.45);c.stroke();c.lineWidth=r*.05;c.beginPath();c.moveTo(-r*.3,r*.75);c.lineTo(0,r*1.15);c.lineTo(r*.3,r*.75);c.stroke();}
 else{blob(c,0,r*1.12,r*.88,r*.62,ch.seed,.07);c.fill();}
 c.fillStyle=acc;c.beginPath();c.arc(0,r*.92,r*.13,0,6.283);c.fill();
 /* 머리 모양: 캐릭터별 */
 var hs=ch.hairStyle;
 c.fillStyle=hair;
 if(STYLE==='watercolor'){for(var i=3;i>=1;i--){c.globalAlpha=.16+.12*(3-i);blob(c,0,-r*.12,r*(.78+i*.05),r*(.82+i*.05),ch.seed+i,.12);c.fill();}c.globalAlpha=1;}
 else if(STYLE==='woodcut'){c.beginPath();var pts=hs===1?9:7;for(var i=0;i<pts;i++){var a=Math.PI*(i/(pts-1));var rr=r*(.95+((i%2)?.18:0));var px=Math.cos(a)*rr,py=-Math.sin(a)*rr*.9-r*.05;i?c.lineTo(px,py):c.moveTo(px,py);}c.lineTo(r*.8,r*.25);c.lineTo(-r*.8,r*.25);c.closePath();c.fill();}
 else if(STYLE==='ink'){c.strokeStyle=hair;c.lineCap='round';for(var i=0;i<5;i++){c.lineWidth=r*(.16-i*.02);c.beginPath();c.moveTo(-r*.65+i*r*.3,-r*.55);c.quadraticCurveTo(-r*.2+i*r*.15,-r*1.05,r*.55-i*r*.12,-r*.5);c.stroke();}if(hs===2){c.beginPath();c.arc(0,-r*.92,r*.2,0,6.283);c.fillStyle=hair;c.fill();}}
 else if(STYLE==='halftone'){c.beginPath();c.arc(0,-r*.18,r*.82,Math.PI,0);c.lineTo(r*.82,r*.3);c.lineTo(-r*.82,r*.3);c.closePath();c.fill();dots(c,0,-r*.45,r*.62,'rgba(255,255,255,.35)');}
 else{/* porcelain */c.beginPath();c.arc(0,-r*.15,r*.84,Math.PI,0);c.lineTo(r*.84,r*.35);c.quadraticCurveTo(0,r*.05,-r*.84,r*.35);c.closePath();c.fill();c.strokeStyle=acc;c.lineWidth=2;for(var i=0;i<3;i++){c.beginPath();c.arc(-r*.4+i*r*.4,-r*.55,r*.14,0,4.2);c.stroke();}}
 if(hs===1&&STYLE!=='ink'){c.fillStyle=hair;c.beginPath();c.ellipse(-r*.78,r*.25,r*.2,r*.55,.15,0,6.283);c.fill();c.beginPath();c.ellipse(r*.78,r*.25,r*.2,r*.55,-.15,0,6.283);c.fill();}
 if(hs===3){c.strokeStyle=acc;c.lineWidth=r*.07;c.beginPath();c.moveTo(-r*.7,-r*.55);c.quadraticCurveTo(0,-r*1.15,r*.7,-r*.55);c.stroke();c.fillStyle=acc;c.beginPath();c.arc(r*.55,-r*.72,r*.14,0,6.283);c.fill();}
 if(ch.ears){c.fillStyle=hair;c.beginPath();c.moveTo(-r*.62,-r*.55);c.lineTo(-r*.85,-r*1.15);c.lineTo(-r*.25,-r*.8);c.closePath();c.fill();c.beginPath();c.moveTo(r*.62,-r*.55);c.lineTo(r*.85,-r*1.15);c.lineTo(r*.25,-r*.8);c.closePath();c.fill();}
 /* 얼굴 */
 if(STYLE==='watercolor'){for(var i=2;i>=0;i--){c.globalAlpha=.35+.25*(2-i);c.fillStyle=skin;blob(c,0,0,r*(.62+i*.04),r*(.68+i*.04),ch.seed+7,.08);c.fill();}c.globalAlpha=1;}
 else if(STYLE==='woodcut'){c.fillStyle=skin;c.beginPath();c.moveTo(-r*.58,-r*.45);c.lineTo(r*.58,-r*.45);c.lineTo(r*.42,r*.55);c.lineTo(0,r*.78);c.lineTo(-r*.42,r*.55);c.closePath();c.fill();hatch(c,r*.3,r*.1,r*.45,ch.seed,'rgba(90,50,20,.45)');}
 else if(STYLE==='ink'){c.fillStyle=skin;c.globalAlpha=.9;c.beginPath();c.ellipse(0,0,r*.58,r*.66,0,0,6.283);c.fill();c.globalAlpha=1;c.strokeStyle='rgba(30,30,40,.75)';c.lineWidth=r*.045;c.beginPath();c.ellipse(0,0,r*.58,r*.66,0,Math.PI*.15,Math.PI*.85);c.stroke();}
 else if(STYLE==='halftone'){c.fillStyle=skin;c.beginPath();c.ellipse(0,0,r*.62,r*.7,0,0,6.283);c.fill();c.lineWidth=3;c.strokeStyle='#1c1c28';c.stroke();dots(c,r*.28,r*.25,r*.4,'rgba(230,120,120,.35)');}
 else{c.fillStyle='#ffffff';c.beginPath();c.ellipse(0,0,r*.62,r*.7,0,0,6.283);c.fill();c.strokeStyle=acc;c.lineWidth=2.4;c.stroke();c.globalAlpha=.5;dots(c,0,r*.35,r*.45,hexA(acc,.5));c.globalAlpha=1;}
 /* 감정: 눈썹·눈·입 */
 var inkC=STYLE==='porcelain'?acc:'#26222e';
 c.strokeStyle=inkC;c.fillStyle=inkC;c.lineCap='round';
 var browY=-r*.28,eyeY=-r*.05,ex=r*.27;
 c.lineWidth=r*.055;
 var browA=[0,-.25,.35,-.6,-.4,.45,-.35][emo];
 c.beginPath();c.moveTo(-ex-r*.16,browY+browA*r*.1);c.lineTo(-ex+r*.16,browY-browA*r*.1);c.stroke();
 c.beginPath();c.moveTo(ex-r*.16,browY-browA*r*.1);c.lineTo(ex+r*.16,browY+browA*r*.1);c.stroke();
 if(emo===1){c.lineWidth=r*.06;c.beginPath();c.arc(-ex,eyeY,r*.13,Math.PI*1.05,Math.PI*1.95);c.stroke();c.beginPath();c.arc(ex,eyeY,r*.13,Math.PI*1.05,Math.PI*1.95);c.stroke();}
 else if(emo===2||emo===5){c.lineWidth=r*.05;c.beginPath();c.moveTo(-ex-r*.13,eyeY);c.quadraticCurveTo(-ex,eyeY+r*.1,-ex+r*.13,eyeY);c.stroke();c.beginPath();c.moveTo(ex-r*.13,eyeY);c.quadraticCurveTo(ex,eyeY+r*.1,ex+r*.13,eyeY);c.stroke();
  if(emo===2){c.fillStyle='#6db3e8';c.beginPath();c.ellipse(-ex,eyeY+r*.22,r*.06,r*.1,0,0,6.283);c.fill();}}
 else{var er=emo===4?r*.11:r*.075;c.beginPath();c.ellipse(-ex,eyeY,er*.75,er,0,0,6.283);c.fill();c.beginPath();c.ellipse(ex,eyeY,er*.75,er,0,0,6.283);c.fill();
  c.fillStyle='#fff';c.beginPath();c.arc(-ex+er*.3,eyeY-er*.3,er*.28,0,6.283);c.fill();c.beginPath();c.arc(ex+er*.3,eyeY-er*.3,er*.28,0,6.283);c.fill();}
 c.strokeStyle=inkC;c.lineWidth=r*.055;var my=r*.34;
 c.beginPath();
 if(emo===1){c.arc(0,my-r*.05,r*.2,Math.PI*.1,Math.PI*.9);}
 else if(emo===2){c.arc(0,my+r*.22,r*.17,Math.PI*1.15,Math.PI*1.85);}
 else if(emo===3){c.moveTo(-r*.16,my+r*.06);c.lineTo(r*.16,my-r*.02);}
 else if(emo===4||emo===5){c.ellipse(0,my,r*.1,r*.14,0,0,6.283);}
 else if(emo===6){c.moveTo(-r*.15,my);c.lineTo(r*.15,my);}
 else{c.arc(0,my-r*.08,r*.14,Math.PI*.2,Math.PI*.8);}
 c.stroke();
 /* 볼터치 */
 c.globalAlpha=.45;c.fillStyle='#ff9d9d';c.beginPath();c.ellipse(-r*.42,r*.18,r*.13,r*.07,0,0,6.283);c.fill();c.beginPath();c.ellipse(r*.42,r*.18,r*.13,r*.07,0,0,6.283);c.fill();c.globalAlpha=1;
 c.restore();
}
function drawPortrait(c,x,y,r,ci,emo,t){var ch=CHARACTERS[((ci%CHARACTERS.length)+CHARACTERS.length)%CHARACTERS.length];glow(c,x,y,r*1.5,ch.acc);face(c,x,y,r,ch,emo||0,t||0);}
function drawBackground(c,w,h,t,stage){
 var pal=["#f7fbff", "#2654a4", "#1b3b6f", "#dce8f5", "#8fb3d9"];var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,pal[0]);g.addColorStop(.6,pal[3]);g.addColorStop(1,pal[4]);c.fillStyle=g;c.fillRect(0,0,w,h);
 /* 패럴랙스 3층 */
 for(var layer=0;layer<3;layer++){
  c.globalAlpha=.12+layer*.14;c.fillStyle=layer===2?pal[2]:pal[1];
  var base=h*(.42+layer*.18),amp=26+layer*16,sp=t*(4+layer*7);
  c.beginPath();c.moveTo(0,h);
  for(var x=0;x<=w;x+=14){var y=base-Math.abs(Math.sin((x+sp)*.012+layer*2+stage))*amp-Math.sin((x+sp)*.03+layer)*amp*.3;c.lineTo(x,y);}
  c.lineTo(w,h);c.closePath();c.fill();
 }
 c.globalAlpha=1;
 /* 해/달 글로우 캐시 */
 glow(c,w*.8,h*.14,90,pal[1]);c.fillStyle=pal[1];c.beginPath();c.arc(w*.8,h*.14,26,0,6.283);c.fill();
 /* 화풍 질감 */
 if(STYLE==='watercolor'){for(var i=0;i<22;i++){c.globalAlpha=.08;c.fillStyle=pal[i%5];blob(c,(i*97+t*9)%w,(i*151)%h,34,20,i,.25);c.fill();}c.globalAlpha=1;}
 else if(STYLE==='woodcut'){c.strokeStyle='rgba(40,25,15,.28)';c.lineWidth=1.2;for(var y=8;y<h;y+=11){c.beginPath();c.moveTo(0,y);c.lineTo(w,y-18);c.stroke();}}
 else if(STYLE==='ink'){c.strokeStyle='rgba(30,30,45,.35)';c.lineCap='round';for(var i=0;i<7;i++){c.lineWidth=3+i;c.beginPath();c.moveTo(-20,h*.2+i*h*.1);c.quadraticCurveTo(w*.5,h*.14+i*h*.1+Math.sin(t+i)*8,w+20,h*.24+i*h*.1);c.stroke();}}
 else if(STYLE==='halftone'){dots(c,w*.22,h*.2,90,'rgba(28,28,40,.22)');dots(c,w*.85,h*.72,110,'rgba(28,28,40,.18)');}
 else{c.strokeStyle='rgba(38,84,164,.4)';c.lineWidth=2;for(var i=0;i<6;i++){c.beginPath();c.arc((i*131)%w,(i*197)%h,26+i*5,0,4.4);c.stroke();}}
 /* 떠다니는 입자 */
 for(var i=0;i<26;i++){var px=(i*83+Math.sin(t*.7+i)*18+w)%w,py=(i*127+t*(12+i%5*4))%h;c.globalAlpha=.35;c.fillStyle=pal[i%5];c.beginPath();c.arc(px,py,2+(i%3),0,6.283);c.fill();}
 c.globalAlpha=1;
}
function drawEntity(c,x,y,r,kind,t,col){
 col=col||'#e07a5f';glow(c,x,y,r*1.7,col);c.save();c.translate(x,y+Math.sin(t*3+kind)*2);
 if(STYLE==='watercolor'){for(var i=2;i>=0;i--){c.globalAlpha=.3+.3*(2-i);c.fillStyle=col;blob(c,0,0,r*(1+i*.08),r*(.92+i*.08),kind*3+i,.14);c.fill();}c.globalAlpha=1;}
 else if(STYLE==='woodcut'){c.fillStyle=col;c.beginPath();for(var i=0;i<8;i++){var a=i/8*6.283,rr=r*(i%2?.78:1.05);i?c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr):c.moveTo(Math.cos(a)*rr,Math.sin(a)*rr);}c.closePath();c.fill();hatch(c,0,0,r*.8,kind,'rgba(0,0,0,.4)');}
 else if(STYLE==='ink'){c.strokeStyle=col;c.lineWidth=r*.22;c.lineCap='round';c.beginPath();c.arc(0,0,r*.8,t*.6,t*.6+4.6);c.stroke();c.fillStyle=col;c.beginPath();c.arc(0,0,r*.3,0,6.283);c.fill();}
 else if(STYLE==='halftone'){c.fillStyle=col;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();c.lineWidth=3;c.strokeStyle='#1c1c28';c.stroke();dots(c,r*.2,r*.2,r*.7,'rgba(255,255,255,.4)');}
 else{c.fillStyle='#fff';c.beginPath();c.arc(0,0,r,0,6.283);c.fill();c.strokeStyle=col;c.lineWidth=3;c.stroke();c.strokeStyle=col;c.lineWidth=2;c.beginPath();c.arc(0,0,r*.55,0,4.4);c.stroke();}
 c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(-r*.32,-r*.36,r*.2,r*.12,-.6,0,6.283);c.fill();
 c.restore();
}
function applyFilter(c,w,h){
 if(tint&&tint!=='#ffffff'){c.globalCompositeOperation='overlay';c.globalAlpha=.35;c.fillStyle=tint;c.fillRect(0,0,w,h);c.globalAlpha=1;c.globalCompositeOperation='source-over';}
 var map={'따뜻함':'rgba(255,150,60,.16)','차가움':'rgba(70,140,255,.16)','흑백':'rgba(128,128,128,.45)','세피아':'rgba(160,110,60,.28)','네온':'rgba(255,0,200,.14)'};
 if(map[filter]){c.globalCompositeOperation=filter==='흑백'?'saturation':'overlay';c.fillStyle=map[filter];c.fillRect(0,0,w,h);c.globalCompositeOperation='source-over';}
}
global.GameSpritesV2={style:STYLE,styleName:'청화백자 선화 + 펠트 질감 무대사 버블',characters:CHARACTERS,emotions:EMOTIONS,filters:FILTERS,tints:TINTS,
 drawPortrait:drawPortrait,drawBackground:drawBackground,drawEntity:drawEntity,applyFilter:applyFilter,glow:glow,blob:blob,
 setTint:function(v){tint=v;},setFilter:function(v){filter=v;},getTint:function(){return tint;},getFilter:function(){return filter;}};
})(typeof window!=='undefined'?window:this);

