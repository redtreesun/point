/* 062-street-soccer sprites v2 — 스텐실·스프레이 실루엣 초상 / 스티커 콜라주·벽 낙서 말풍선 연출 (단일 오프라인, 외부 요청 0) */
(function(global){
'use strict';

function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function circ(c,x,y,r){c.beginPath();c.arc(x,y,r,0,6.2832);}
function ell(c,x,y,rx,ry,rot){c.beginPath();c.ellipse(x,y,rx,ry,rot||0,0,6.2832);}
function poly(c,pts){c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(var i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath();}
function ln(c,x1,y1,x2,y2){c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function shade(hex,f){var n=parseInt(hex.slice(1),16),r=(n>>16)&255,g=(n>>8)&255,b=n&255;r=Math.max(0,Math.min(255,Math.round(r*f)));g=Math.max(0,Math.min(255,Math.round(g*f)));b=Math.max(0,Math.min(255,Math.round(b*f)));return 'rgb('+r+','+g+','+b+')';}
function rng(seed){var s=seed*9301+49297;return function(){s=(s*9301+49297)%233280;return s/233280;};}
/* emotion: 0기본 1기쁨 2슬픔 3분노 4놀람 5결의 6부끄럼 */
function faceFeat(c,cx,cy,s,emo,ink,lw,style){
 c.strokeStyle=ink;c.fillStyle=ink;c.lineCap='round';
 var ex=s*0.34,ey=cy-s*0.05,browY=ey-s*0.34;
 var brow=[[0,0],[ -0.12,-0.1],[0.28,-0.18],[-0.34,0.22],[-0.3,-0.3],[-0.22,0.14],[0.16,-0.06]][emo];
 c.lineWidth=lw;
 [-1,1].forEach(function(d){
   ln(c,cx+d*ex-s*0.2,browY+brow[1]*s+d*brow[0]*s*0.4,cx+d*ex+s*0.2,browY+brow[1]*s-d*brow[0]*s*0.4);
   if(style==='stencil'){ell(c,cx+d*ex,ey,s*0.13,emo===4?s*0.17:s*0.1);c.fill();}
   else if(style==='crystal'){poly(c,[[cx+d*ex-s*0.15,ey],[cx+d*ex,ey-s*0.13],[cx+d*ex+s*0.15,ey],[cx+d*ex,ey+s*0.1]]);c.fill();}
   else if(emo===1){c.beginPath();c.arc(cx+d*ex,ey+s*0.06,s*0.14,3.4,6.0);c.stroke();}
   else if(emo===6){ln(c,cx+d*ex-s*0.13,ey+s*0.05,cx+d*ex+s*0.13,ey+s*0.02);}
   else{ell(c,cx+d*ex,ey,s*(style==='wood'?0.09:0.075),s*(emo===4?0.16:0.12));c.fill();
     if(style==='water'){c.fillStyle='rgba(255,255,255,.85)';circ(c,cx+d*ex+s*0.03,ey-s*0.04,s*0.028);c.fill();c.fillStyle=ink;}}
 });
 c.lineWidth=lw*0.8;ln(c,cx+s*0.02,cy+s*0.12,cx-s*0.05,cy+s*0.3);
 var my=cy+s*0.55;c.lineWidth=lw;
 if(emo===1){c.beginPath();c.arc(cx,my-s*0.08,s*0.24,0.25,2.89);c.stroke();c.beginPath();c.arc(cx,my-s*0.02,s*0.15,0.3,2.84);c.fill();}
 else if(emo===2){c.beginPath();c.arc(cx,my+s*0.24,s*0.2,3.5,5.93);c.stroke();}
 else if(emo===3){ln(c,cx-s*0.18,my+s*0.08,cx+s*0.18,my-s*0.02);}
 else if(emo===4){ell(c,cx,my+s*0.05,s*0.11,s*0.16);c.fill();}
 else if(emo===5){ln(c,cx-s*0.2,my,cx+s*0.2,my);}
 else if(emo===6){c.beginPath();c.arc(cx,my-s*0.04,s*0.13,0.4,2.74);c.stroke();}
 else{c.beginPath();c.arc(cx,my-s*0.1,s*0.18,0.5,2.64);c.stroke();}
 if(emo===6||emo===1){c.fillStyle='rgba(232,106,146,.45)';ell(c,cx-s*0.52,cy+s*0.34,s*0.17,s*0.09);c.fill();ell(c,cx+s*0.52,cy+s*0.34,s*0.17,s*0.09);c.fill();}
 if(emo===2){c.fillStyle='rgba(90,160,230,.8)';ell(c,cx-s*0.36,ey+s*0.3,s*0.05,s*0.1);c.fill();}
 if(emo===3){c.strokeStyle=ink;c.lineWidth=lw*0.7;ln(c,cx+s*0.62,cy-s*0.5,cx+s*0.78,cy-s*0.34);ln(c,cx+s*0.78,cy-s*0.5,cx+s*0.62,cy-s*0.34);}
}
function hairShape(c,cx,cy,s,ch,style){
 c.fillStyle=ch.hair;
 var hs=ch.hs;
 if(style==='crystal'){for(var i=0;i<7;i++){var a=Math.PI*(0.95+i*0.18);poly(c,[[cx+Math.cos(a)*s*0.72,cy+Math.sin(a)*s*0.78],[cx+Math.cos(a)*s*1.05,cy+Math.sin(a)*s*1.12],[cx+Math.cos(a+0.16)*s*0.7,cy+Math.sin(a+0.16)*s*0.76]]);c.globalAlpha=.75;c.fill();c.globalAlpha=1;}return;}
 if(hs===0){c.beginPath();c.arc(cx,cy-s*0.12,s*0.8,Math.PI,0);c.fill();}
 else if(hs===1){ell(c,cx,cy-s*0.05,s*0.86,s*0.95);c.fill();ell(c,cx-s*0.78,cy+s*0.55,s*0.24,s*0.62);c.fill();ell(c,cx+s*0.78,cy+s*0.55,s*0.24,s*0.62);c.fill();}
 else if(hs===2){for(var j=0;j<6;j++){poly(c,[[cx-s*0.7+j*s*0.24,cy-s*0.62],[cx-s*0.55+j*s*0.24,cy-s*1.12-(j%2)*s*0.14],[cx-s*0.34+j*s*0.24,cy-s*0.6]]);c.fill();}}
 else if(hs===3){circ(c,cx+s*0.55,cy-s*0.85,s*0.3);c.fill();c.beginPath();c.arc(cx,cy-s*0.14,s*0.82,Math.PI*0.95,Math.PI*2.05);c.fill();}
 else if(hs===4){ell(c,cx,cy-s*0.02,s*0.9,s*1.0);c.fill();ell(c,cx-s*0.82,cy+s*0.7,s*0.22,s*0.7);c.fill();}
 else{c.beginPath();c.arc(cx,cy-s*0.2,s*0.8,Math.PI,0);c.fill();rr(c,cx-s*0.8,cy-s*0.34,s*1.6,s*0.2,s*0.08);c.fill();}
}
function propDraw(c,cx,cy,s,ch){
 c.fillStyle=ch.main;c.strokeStyle=ch.main;
 if(ch.prop==='cap'){c.beginPath();c.arc(cx,cy-s*0.34,s*0.84,Math.PI,0);c.fill();ell(c,cx,cy-s*0.34,s*1.02,s*0.16);c.fill();c.fillStyle=ch.sub;circ(c,cx,cy-s*1.12,s*0.1);c.fill();}
 else if(ch.prop==='visor'){c.beginPath();c.arc(cx,cy-s*0.3,s*0.84,Math.PI*1.05,Math.PI*1.95);c.lineTo(cx+s*0.8,cy-s*0.42);c.lineTo(cx-s*0.8,cy-s*0.42);c.closePath();c.fill();ell(c,cx,cy-s*0.4,s*1.05,s*0.15);c.fill();}
 else if(ch.prop==='band'){rr(c,cx-s*0.82,cy-s*0.62,s*1.64,s*0.3,s*0.12);c.fill();c.fillStyle=ch.sub;circ(c,cx,cy-s*0.47,s*0.11);c.fill();}
 else if(ch.prop==='glasses'){c.lineWidth=s*0.07;c.strokeStyle='#22252a';rr(c,cx-s*0.62,cy-s*0.28,s*0.52,s*0.42,s*0.1);c.stroke();rr(c,cx+s*0.1,cy-s*0.28,s*0.52,s*0.42,s*0.1);c.stroke();ln(c,cx-s*0.1,cy-s*0.1,cx+s*0.1,cy-s*0.1);}
 else if(ch.prop==='tiara'||ch.prop==='crown'){c.fillStyle='#f2c94c';poly(c,[[cx-s*0.5,cy-s*0.78],[cx-s*0.34,cy-s*1.14],[cx-s*0.12,cy-s*0.84],[cx,cy-s*1.24],[cx+s*0.14,cy-s*0.84],[cx+s*0.36,cy-s*1.14],[cx+s*0.52,cy-s*0.78]]);c.fill();c.fillStyle='#e86a92';circ(c,cx,cy-s*0.88,s*0.09);c.fill();}
 else if(ch.prop==='ribbon'){c.fillStyle=ch.main;poly(c,[[cx+s*0.5,cy-s*0.8],[cx+s*0.95,cy-s*1.05],[cx+s*0.9,cy-s*0.55]]);c.fill();poly(c,[[cx+s*0.5,cy-s*0.8],[cx+s*0.15,cy-s*1.1],[cx+s*0.12,cy-s*0.6]]);c.fill();}
 else if(ch.prop==='mask'){c.strokeStyle=ch.main;c.lineWidth=s*0.09;rr(c,cx-s*0.66,cy-s*0.42,s*1.32,s*0.95,s*0.3);c.stroke();ln(c,cx-s*0.66,cy+s*0.05,cx+s*0.66,cy+s*0.05);}
 else if(ch.prop==='glove'||ch.prop==='gloves'){ell(c,cx+s*0.95,cy+s*0.75,s*0.34,s*0.42,-0.3);c.fill();ell(c,cx-s*0.95,cy+s*0.85,s*0.3,s*0.38,0.3);c.fill();c.fillStyle=ch.sub;rr(c,cx+s*0.72,cy+s*1.05,s*0.46,s*0.2,s*0.06);c.fill();}
 else if(ch.prop==='spray'){rr(c,cx+s*0.82,cy+s*0.55,s*0.34,s*0.66,s*0.08);c.fill();c.fillStyle=ch.sub;rr(c,cx+s*0.88,cy+s*0.38,s*0.22,s*0.18,s*0.04);c.fill();c.fillStyle='rgba(255,45,149,.5)';for(var i=0;i<14;i++){circ(c,cx+s*(1.25+((i*37)%40)/60),cy+s*(0.1+((i*53)%50)/70),s*0.035);c.fill();}}
 else if(ch.prop==='whistle'){c.strokeStyle=ch.main;c.lineWidth=s*0.06;c.beginPath();c.arc(cx,cy+s*0.95,s*0.4,0.3,2.84);c.stroke();rr(c,cx-s*0.14,cy+s*1.28,s*0.3,s*0.18,s*0.05);c.fill();}
 else if(ch.prop==='towel'){c.fillStyle=ch.sub;rr(c,cx+s*0.62,cy+s*0.8,s*0.5,s*0.85,s*0.08);c.fill();c.fillStyle=ch.main;rr(c,cx+s*0.62,cy+s*1.42,s*0.5,s*0.12,2);c.fill();}
 else if(ch.prop==='belt'){c.fillStyle='#f2c94c';rr(c,cx-s*0.85,cy+s*1.32,s*1.7,s*0.34,s*0.1);c.fill();circ(c,cx,cy+s*1.49,s*0.24);c.fill();c.fillStyle=ch.main;circ(c,cx,cy+s*1.49,s*0.13);c.fill();}
}


function drawPortrait(c,x,y,s,ch,emo,t){
 /* 스텐실 스프레이 + 스티커 흰 테두리 */
 c.save();c.translate(x,y);c.rotate(-0.03);
 c.fillStyle='#f2f2ff';rr(c,-s*1.42,-s*1.6,s*2.84,s*3.4,s*0.42);c.fill();
 c.save();rr(c,-s*1.28,-s*1.46,s*2.56,s*3.12,s*0.34);c.clip();
 var g=c.createLinearGradient(0,-s*1.5,0,s*1.7);g.addColorStop(0,'#1d1b2e');g.addColorStop(1,'#100f16');c.fillStyle=g;c.fillRect(-s*1.3,-s*1.5,s*2.6,s*3.2);
 var R=rng(62+ch.hs*7);
 for(var i=0;i<260;i++){c.fillStyle=['rgba(0,229,255,.5)','rgba(255,45,149,.5)','rgba(255,209,102,.45)','rgba(124,255,178,.4)'][i%4];
   circ(c,-s*1.25+R()*s*2.5,-s*1.45+R()*s*3.1,s*(0.008+R()*0.03));c.fill();}
 /* 스프레이 후광 */
 var rg=c.createRadialGradient(0,-s*0.1,s*0.2,0,-s*0.1,s*1.5);rg.addColorStop(0,ch.main+'aa');rg.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=rg;c.fillRect(-s*1.3,-s*1.5,s*2.6,s*3.2);
 /* 후디 몸통 스텐실 */
 c.fillStyle=ch.main;poly(c,[[-s*1.1,s*1.66],[-s*0.78,s*0.92],[0,s*1.18],[s*0.78,s*0.92],[s*1.1,s*1.66]]);c.fill();
 c.fillStyle='rgba(16,15,22,.55)';poly(c,[[0,s*1.18],[s*0.78,s*0.92],[s*1.1,s*1.66],[0,s*1.66]]);c.fill();
 c.strokeStyle=ch.sub;c.lineWidth=s*0.07;ln(c,-s*0.3,s*1.12,-s*0.22,s*1.5);ln(c,s*0.3,s*1.12,s*0.22,s*1.5);
 /* 얼굴 두 톤 스텐실 분할 */
 hairShape(c,0,-s*0.08,s,ch,'stencil');
 c.fillStyle=ch.skin;ell(c,0,0,s*0.74,s*0.86);c.fill();
 c.save();ell(c,0,0,s*0.74,s*0.86);c.clip();
 c.fillStyle=shade(ch.skin,0.62);c.fillRect(s*0.08,-s*0.9,s*0.7,s*1.8);
 c.fillStyle='rgba(255,255,255,.18)';c.fillRect(-s*0.74,-s*0.9,s*0.3,s*1.8);
 for(var j=0;j<90;j++){c.fillStyle='rgba(16,15,22,.35)';circ(c,-s*0.7+R()*s*1.4,-s*0.85+R()*s*1.7,s*0.012);c.fill();}
 c.restore();
 if(ch.prop!=='crown')hairShape(c,0,-s*0.24,s,ch,'stencil');
 faceFeat(c,0,s*0.02,s*0.92,emo,'#14131a',s*0.07,'stencil');
 propDraw(c,0,-s*0.05,s,ch);
 /* 서명 태그 */
 c.fillStyle=ch.sub;c.font='italic 700 '+Math.round(s*0.34)+'px sans-serif';c.textAlign='left';c.save();c.translate(-s*1.12,s*1.42);c.rotate(-0.08);c.fillText(ch.name+'!',0,0);c.restore();
 c.restore();c.restore();
}


function drawScene(c,W,H,t,pal,stage){
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#14131a');g.addColorStop(0.7,'#1d1b2e');g.addColorStop(1,'#0c0b12');
 c.fillStyle=g;c.fillRect(0,0,W,H);
 /* 건물 실루엣+창문 */
 var R=rng(620+stage);
 for(var b=0;b<9;b++){var bw=W*0.13,bx=b*W*0.115-W*0.02,bh=H*(0.34+R()*0.3);
   c.fillStyle=['#1a1826','#221f33','#171422'][b%3];c.fillRect(bx,H*0.62-bh,bw,bh);
   for(var wy=0;wy<7;wy++)for(var wx=0;wx<3;wx++){if(R()>0.45){c.fillStyle=R()>0.8?'rgba(0,229,255,.85)':'rgba(255,209,102,.8)';c.fillRect(bx+8+wx*bw*0.3,H*0.62-bh+10+wy*bh*0.13,bw*0.16,bh*0.07);}}}
 /* 네온 간판 */
 c.save();c.shadowColor='#ff2d95';c.shadowBlur=18;c.strokeStyle='#ff2d95';c.lineWidth=3;rr(c,W*0.04,H*0.1,W*0.2,H*0.11,10);c.stroke();
 c.fillStyle='#ffd6ec';c.font='700 '+Math.round(H*0.05)+'px sans-serif';c.textAlign='center';c.fillText('골목 FC',W*0.14,H*0.175);c.restore();
 c.save();c.shadowColor='#00e5ff';c.shadowBlur=16;c.strokeStyle='#00e5ff';c.lineWidth=3;rr(c,W*0.78,H*0.07,W*0.18,H*0.1,10);c.stroke();
 c.fillStyle='#d6fbff';c.font='700 '+Math.round(H*0.042)+'px sans-serif';c.textAlign='center';c.fillText('STREET',W*0.87,H*0.135);c.restore();
 /* 그래피티 벽 */
 c.fillStyle='#262238';c.fillRect(0,H*0.5,W,H*0.2);
 c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=2;for(var r2=0;r2<4;r2++)ln(c,0,H*(0.545+r2*0.05),W,H*(0.545+r2*0.05));
 var tags=[['#ff2d95','GOAL!'],['#00e5ff','리오'],['#ffd166','KING?'],['#7cffb2','골목왕']];
 tags.forEach(function(tg,i){c.save();c.translate(W*(0.1+i*0.24),H*0.615);c.rotate(-0.05+i*0.03);
   c.font='italic 700 '+Math.round(H*0.055)+'px sans-serif';c.textAlign='center';
   c.strokeStyle='rgba(0,0,0,.6)';c.lineWidth=6;c.strokeText(tg[1],0,0);c.fillStyle=tg[0];c.fillText(tg[1],0,0);c.restore();});
 for(var sp=0;sp<300;sp++){c.fillStyle=['rgba(255,45,149,.4)','rgba(0,229,255,.4)','rgba(255,209,102,.35)'][sp%3];circ(c,R()*W,H*0.5+R()*H*0.2,1+R()*2.4);c.fill();}
 /* 아스팔트 코트 원근 */
 c.fillStyle='#1c1a26';c.fillRect(0,H*0.7,W,H*0.3);
 c.strokeStyle='rgba(242,242,255,.75)';c.lineWidth=3;
 poly(c,[[W*0.16,H*0.72],[W*0.84,H*0.72],[W*0.98,H*1.0],[W*0.02,H*1.0]]);c.stroke();
 ell(c,W*0.5,H*0.9,W*0.17,H*0.055);c.stroke();ln(c,W*0.09,H*0.86,W*0.91,H*0.86);
 c.strokeStyle='rgba(255,209,102,.8)';rr(c,W*0.34,H*0.72,W*0.32,H*0.1,4);c.stroke();
 /* 가로등 빛 */
 [0.08,0.92].forEach(function(fx){c.strokeStyle='#0c0b12';c.lineWidth=6;ln(c,W*fx,H*0.72,W*fx,H*0.3);ln(c,W*fx,H*0.3,W*(fx+(fx<0.5?0.05:-0.05)),H*0.3);
   var lg=c.createRadialGradient(W*(fx+(fx<0.5?0.05:-0.05)),H*0.31,4,W*(fx+(fx<0.5?0.05:-0.05)),H*0.31,H*0.42);
   lg.addColorStop(0,'rgba(255,209,102,.4)');lg.addColorStop(1,'rgba(255,209,102,0)');c.fillStyle=lg;c.fillRect(0,0,W,H);});
}

var CHARS=[{"name": "리오", "role": "골목 스트라이커", "skin": "#c98a5a", "hair": "#101014", "main": "#ff2d95", "sub": "#00e5ff", "prop": "band", "hs": 2}, {"name": "미카", "role": "그래피티 아티스트", "skin": "#f2c49b", "hair": "#ff2d95", "main": "#00e5ff", "sub": "#ffd166", "prop": "spray", "hs": 1}, {"name": "준", "role": "키퍼·벽의 수호자", "skin": "#e8b088", "hair": "#2a2a33", "main": "#7cffb2", "sub": "#14131a", "prop": "gloves", "hs": 0}, {"name": "소라", "role": "프리스타일러", "skin": "#f6cfae", "hair": "#5a2a8f", "main": "#ffd166", "sub": "#ff2d95", "prop": "cap", "hs": 3}, {"name": "테오", "role": "수비벽 대장", "skin": "#8a5a3a", "hair": "#0c0c10", "main": "#00e5ff", "sub": "#f2f2ff", "prop": "band", "hs": 5}, {"name": "킹", "role": "지하 리그 챔피언", "skin": "#d99a6c", "hair": "#e8e8f2", "main": "#ffd166", "sub": "#14131a", "prop": "crown", "hs": 4}];
var EMOTIONS=["기본", "기쁨", "슬픔", "분노", "놀람", "결의", "부끄럼"];
var PALETTES=[["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#14131a", "#00e5ff", "#ff2d95", "#ffd166", "#7cffb2"],["#f4f1ea", "#22252a", "#d7263d", "#2a5d8f", "#e8b13a"],["#0a1626", "#4fc3f7", "#b388ff", "#ffd54f", "#eaf6ff"]];
var FILTERS=["none", "spray-grain", "neon", "crt"];
function applyFilter(c,W,H,filter){
 if(!filter||filter==='none')return;
 if(filter.indexOf('vignette')>=0||filter==='noir'){var g=c.createRadialGradient(W/2,H/2,H*0.32,W/2,H/2,H*0.85);
  g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,'+(filter==='noir'?0.62:0.42)+')');c.fillStyle=g;c.fillRect(0,0,W,H);}
 if(filter==='sepia'||filter==='paper'){c.fillStyle='rgba(190,140,70,.2)';c.fillRect(0,0,W,H);}
 if(filter==='halftone'){c.fillStyle='rgba(20,20,25,.32)';for(var y=4;y<H;y+=9)for(var x=4;x<W;x+=9){c.beginPath();c.arc(x+(y%18?4:0),y,1.7,0,6.2832);c.fill();}}
 if(filter==='crt'){c.fillStyle='rgba(0,0,0,.22)';for(var y2=0;y2<H;y2+=4)c.fillRect(0,y2,W,2);}
 if(filter.indexOf('grain')>=0){var R=rng(99);for(var i=0;i<900;i++){c.fillStyle='rgba(255,255,255,'+(R()*0.16)+')';c.fillRect(R()*W,R()*H,1.6,1.6);}}
 if(filter==='neon'||filter==='aurora-glow'){c.fillStyle='rgba(0,229,255,.1)';c.fillRect(0,0,W,H/2);c.fillStyle='rgba(255,45,149,.1)';c.fillRect(0,H/2,W,H/2);}
 if(filter==='frost'||filter==='sparkle'||filter==='watercolor-wash'){var R2=rng(7);for(var j=0;j<130;j++){c.fillStyle='rgba(255,255,255,'+(0.25+R2()*0.6)+')';c.beginPath();c.arc(R2()*W,R2()*H,1+R2()*2.4,0,6.2832);c.fill();}}
}
global.PointSprites062={version:'2.0',game:'062-street-soccer',chars:CHARS,emotions:EMOTIONS,palettes:PALETTES,filters:FILTERS,
 sprites:["bg", "goal", "keeper", "defender", "striker", "ball", "portrait-stencil"],drawPortrait:drawPortrait,drawScene:drawScene,applyFilter:applyFilter};
})(typeof window!=='undefined'?window:this);
