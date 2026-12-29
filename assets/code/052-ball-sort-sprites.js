/* POINT STUDIO — 052 구슬 소용돌이 · 스프라이트 코드 (v4.0 ULTRA에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,tower,ball,wheel,enemy,core}(ctx, ...) */
(function(){
  var CFG={no:'052',slug:'ball-sort',title:'구슬 소용돌이',pal:['#2b1b17','#e63946','#ffd166','#6a4c93','#1d3557']};
  var W=390,H=800;
  function clamp(v,a,b){return v<a?a:(v>b?b:v);}
/* ---------- 아트 (GameSprites) : 민화 소용돌이 타워 ---------- */
var PAL=CFG.pal.slice();
var ECOL=['#e63946','#3a86ff','#ffd166','#9b5de5'];
var ENAME=['홍','청','금','보라'];
var GameSprites=(function(){
 function flower(c,x,y,r,col){c.fillStyle=col;for(var i=0;i<6;i++){var a=i/6*6.283;
  c.beginPath();c.arc(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.42,0,6.283);c.fill();}
  c.fillStyle='#fff8e7';c.beginPath();c.arc(x,y,r*.3,0,6.283);c.fill();}
 function cloud(c,x,y,s,col){c.fillStyle=col;c.beginPath();
  c.arc(x,y,16*s,0,6.283);c.arc(x+20*s,y+3*s,13*s,0,6.283);c.arc(x-20*s,y+4*s,12*s,0,6.283);
  c.arc(x+2*s,y-9*s,13*s,0,6.283);c.fill();
  c.strokeStyle='rgba(255,209,102,.5)';c.lineWidth=1.6;c.beginPath();
  c.arc(x+2*s,y-2*s,7*s,3.4,6.0);c.stroke();}
 function roof(c,x,y,w,col){c.fillStyle=col;c.beginPath();
  c.moveTo(x-w/2-10,y);c.quadraticCurveTo(x,y-26,x+w/2+10,y);
  c.quadraticCurveTo(x+w/2,y+8,x+w/2-14,y+6);c.lineTo(x-w/2+14,y+6);
  c.quadraticCurveTo(x-w/2,y+8,x-w/2-10,y);c.fill();
  c.strokeStyle='rgba(255,209,102,.55)';c.lineWidth=2;c.beginPath();
  c.moveTo(x-w/2-10,y);c.quadraticCurveTo(x,y-26,x+w/2+10,y);c.stroke();}
 function bg(c,t,stage){
  var g=c.createLinearGradient(0,0,0,470);
  g.addColorStop(0,'#1d3557');g.addColorStop(.55,'#3a2a4d');g.addColorStop(1,'#5c2e35');
  c.fillStyle=g;c.fillRect(0,0,W,470);
  /* 달 + 별 */
  c.fillStyle='#ffe8b3';c.beginPath();c.arc(332,64,24,0,6.283);c.fill();
  c.fillStyle='rgba(29,53,87,.85)';c.beginPath();c.arc(320,56,20,0,6.283);c.fill();
  c.fillStyle='rgba(255,255,255,.8)';
  for(var i=0;i<34;i++){var sx=(i*97)%W,sy=(i*53)%190+8;
   c.globalAlpha=.35+.55*Math.abs(Math.sin(t*1.4+i));c.fillRect(sx,sy,2,2);}
  c.globalAlpha=1;
  cloud(c,60+Math.sin(t*.16)*10,86,1,'rgba(255,232,214,.20)');
  cloud(c,300+Math.cos(t*.13)*12,138,.8,'rgba(255,232,214,.16)');
  cloud(c,120+Math.sin(t*.1+2)*8,178,.65,'rgba(255,209,102,.13)');
  /* 먼 산 (민화 청록) */
  c.fillStyle='rgba(23,64,74,.85)';c.beginPath();c.moveTo(0,300);
  c.lineTo(60,214);c.lineTo(118,272);c.lineTo(176,196);c.lineTo(244,280);c.lineTo(312,220);c.lineTo(W,292);c.lineTo(W,470);c.lineTo(0,470);c.fill();
  c.fillStyle='rgba(43,27,23,.92)';c.beginPath();c.moveTo(0,356);
  c.lineTo(84,286);c.lineTo(160,342);c.lineTo(238,282);c.lineTo(322,348);c.lineTo(W,306);c.lineTo(W,470);c.lineTo(0,470);c.fill();
  /* 마당 바닥 + 길 */
  var g2=c.createLinearGradient(0,330,0,470);g2.addColorStop(0,'#4a2c22');g2.addColorStop(1,'#2b1b17');
  c.fillStyle=g2;c.fillRect(0,352,W,118);
  c.strokeStyle='rgba(255,209,102,.16)';c.lineWidth=2;
  [55,130,260,335].forEach(function(lx){c.beginPath();c.moveTo(lx,352);c.lineTo(lx+(lx<195?-14:14),470);c.stroke();});
  roof(c,44,352,86,'#241418');roof(c,348,352,86,'#241418');
  /* 등불 */
  [26,364].forEach(function(lx,k){var sway=Math.sin(t*2+k*2)*3;
   c.strokeStyle='rgba(255,209,102,.7)';c.lineWidth=1.5;c.beginPath();c.moveTo(lx,318);c.lineTo(lx+sway,338);c.stroke();
   var lg=c.createRadialGradient(lx+sway,350,2,lx+sway,350,26);
   lg.addColorStop(0,'rgba(255,190,80,.85)');lg.addColorStop(1,'rgba(255,150,50,0)');
   c.fillStyle=lg;c.beginPath();c.arc(lx+sway,350,26,0,6.283);c.fill();
   c.fillStyle='#ff5964';c.beginPath();c.ellipse(lx+sway,350,9,12,0,0,6.283);c.fill();
   c.fillStyle='#ffd166';c.fillRect(lx+sway-5,336,10,4);c.fillRect(lx+sway-5,360,10,4);});
  for(var k2=0;k2<8;k2++)flower(c,26+k2*49,458,8,k2%2?'#ffd166':'#ff8fa3');
  /* 분류실 */
  var g3=c.createLinearGradient(0,470,0,H);g3.addColorStop(0,'#241019');g3.addColorStop(1,'#120a12');
  c.fillStyle=g3;c.fillRect(0,470,W,H-470);
  c.fillStyle=PAL[4];c.fillRect(0,466,W,6);
  c.strokeStyle='rgba(255,209,102,.35)';c.lineWidth=2;c.strokeRect(14,478,W-28,H-492);
  c.globalAlpha=.14;c.strokeStyle='#ffd166';
  for(var w2=0;w2<3;w2++){c.beginPath();for(var x=14;x<=W-14;x+=18)
   c.lineTo(x,512+w2*74+Math.sin(x*.045+t*2.2+w2*1.7)*6);c.stroke();}
  c.globalAlpha=1;
 }
 function tower(c,x,y,t,glow,recoil){
  c.save();c.translate(x,y+(recoil||0));
  /* 섬 바위 */
  c.fillStyle='#3d2b33';c.beginPath();c.ellipse(0,64,64,18,0,0,6.283);c.fill();
  c.fillStyle='#54404a';c.beginPath();c.ellipse(0,58,54,15,0,0,6.283);c.fill();
  /* 석탑 몸통 */
  var g=c.createLinearGradient(-30,0,30,0);g.addColorStop(0,'#6b5560');g.addColorStop(.5,'#a68a96');g.addColorStop(1,'#5c4753');
  c.fillStyle=g;c.beginPath();c.moveTo(-26,58);c.lineTo(-17,-16);c.lineTo(17,-16);c.lineTo(26,58);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.3)';c.lineWidth=2;
  [-2,18,38].forEach(function(yy){c.beginPath();c.moveTo(-23+ (yy+16)*.12,yy);c.lineTo(23-(yy+16)*.12,yy);c.stroke();});
  roof(c,0,-14,74,'#7a1f2b');roof(c,0,22,60,'rgba(122,31,43,.85)');
  /* 소용돌이 고리 */
  for(var i=0;i<3;i++){var rr=30+i*11,sp=t*(1.6-i*.35)*(i%2?-1:1);
   c.strokeStyle=ECOL[i%4];c.globalAlpha=.55+.35*Math.sin(t*3+i);c.lineWidth=3.4-i*.6;
   c.beginPath();c.ellipse(0,-34,rr,rr*.36,0,sp,sp+4.1);c.stroke();}
  c.globalAlpha=1;
  /* 용구슬 코어 */
  var pulse=1+Math.sin(t*4)*.08+(glow||0)*.35;
  var cg=c.createRadialGradient(-4,-40,2,0,-34,20*pulse);
  cg.addColorStop(0,'#fffbe8');cg.addColorStop(.45,'#ffd166');cg.addColorStop(1,'#e63946');
  c.fillStyle=cg;c.beginPath();c.arc(0,-34,15*pulse,0,6.283);c.fill();
  c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2;c.stroke();
  c.strokeStyle='rgba(122,31,43,.8)';c.lineWidth=2.4;c.beginPath();
  c.arc(0,-34,8*pulse,t*2.4,t*2.4+4.4);c.stroke();
  flower(c,-34,52,9,'#ff8fa3');flower(c,36,54,8,'#ffd166');
  c.restore();
 }
 function ball(c,x,y,r,ci,squash){
  var sq=squash||0;c.save();c.translate(x,y);c.scale(1+sq,1-sq);
  var g=c.createRadialGradient(-r*.35,-r*.4,r*.15,0,0,r);
  g.addColorStop(0,'#ffffff');g.addColorStop(.35,ECOL[ci]);g.addColorStop(1,ECOL[ci]);
  c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.283);c.fill();
  c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=2;c.stroke();
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=2;c.beginPath();
  if(ci===0){c.arc(0,0,r*.55,0.4,3.6);}
  else if(ci===1){c.moveTo(-r*.7,0);c.quadraticCurveTo(0,-r*.7,r*.7,0);c.quadraticCurveTo(0,r*.7,-r*.7,0);}
  else if(ci===2){c.moveTo(0,-r*.65);c.lineTo(r*.55,r*.4);c.lineTo(-r*.55,r*.4);c.closePath();}
  else{c.arc(0,0,r*.34,0,6.283);}
  c.stroke();
  c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(-r*.36,-r*.42,r*.2,0,6.283);c.fill();
  c.restore();
 }
 function wheel(c,x,y,r,rot,t,jammed,overheat){
  c.save();c.translate(x,y);
  var glow=c.createRadialGradient(0,0,r*.4,0,0,r*1.35);
  glow.addColorStop(0,'rgba(255,209,102,.30)');glow.addColorStop(1,'rgba(255,209,102,0)');
  c.fillStyle=glow;c.beginPath();c.arc(0,0,r*1.35,0,6.283);c.fill();
  c.rotate(rot);
  for(var i=0;i<4;i++){var a0=i*Math.PI/2-Math.PI/2-Math.PI/4;
   c.fillStyle=(jammed===i||overheat)?'#3a3a44':ECOL[i];
   c.beginPath();c.moveTo(0,0);c.arc(0,0,r,a0,a0+Math.PI/2);c.closePath();c.fill();
   c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=2.5;c.stroke();
   var ma=a0+Math.PI/4;
   ball(c,Math.cos(ma)*r*.66,Math.sin(ma)*r*.66,r*.21,i,0);}
  c.rotate(-rot);
  c.fillStyle='#2b1b17';c.beginPath();c.arc(0,0,r*.3,0,6.283);c.fill();
  c.strokeStyle='#ffd166';c.lineWidth=3;c.stroke();
  c.strokeStyle='#ffd166';c.lineWidth=2.6;c.beginPath();c.arc(0,0,r*.17,t*3,t*3+4.5);c.stroke();
  c.restore();
  /* 상단 지시 화살표 */
  c.fillStyle='#ffd166';c.beginPath();
  c.moveTo(x-11,y-r-20);c.lineTo(x+11,y-r-20);c.lineTo(x,y-r-5);c.closePath();c.fill();
  c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1.5;c.stroke();
 }
 function eyes(c,x,y,gap,r,angry){c.fillStyle='#fff';
  c.beginPath();c.arc(x-gap,y,r,0,6.283);c.arc(x+gap,y,r,0,6.283);c.fill();
  c.fillStyle='#1a0f14';c.beginPath();c.arc(x-gap,y+r*.25,r*.5,0,6.283);c.arc(x+gap,y+r*.25,r*.5,0,6.283);c.fill();
  if(angry){c.strokeStyle='#1a0f14';c.lineWidth=2.4;c.beginPath();
   c.moveTo(x-gap-r,y-r*1.5);c.lineTo(x-gap+r,y-r*.6);
   c.moveTo(x+gap+r,y-r*1.5);c.lineTo(x+gap-r,y-r*.6);c.stroke();}}
 function enemy(c,e,t){
  var bob=Math.sin(t*7+e.seed)*2.2;
  c.save();c.translate(e.x,e.y+bob);
  c.fillStyle='rgba(0,0,0,.32)';c.beginPath();c.ellipse(0,e.r*.95-bob,e.r*.85,e.r*.26,0,0,6.283);c.fill();
  var flash=e.flash>0;
  if(e.type==='magpie'){ /* 까치: 빠른 비행 */
   var flap=Math.sin(t*16+e.seed)*.7;
   c.fillStyle=flash?'#fff':'#22304d';
   c.save();c.rotate(-.5-flap*.4);c.beginPath();c.ellipse(-e.r*.95,-2,e.r*.95,e.r*.34,-.4,0,6.283);c.fill();c.restore();
   c.save();c.rotate(.5+flap*.4);c.beginPath();c.ellipse(e.r*.95,-2,e.r*.95,e.r*.34,.4,0,6.283);c.fill();c.restore();
   c.fillStyle=flash?'#fff':'#2f4a73';c.beginPath();c.ellipse(0,0,e.r*.72,e.r*.9,0,0,6.283);c.fill();
   c.fillStyle='#e8f4ff';c.beginPath();c.ellipse(0,e.r*.34,e.r*.44,e.r*.5,0,0,6.283);c.fill();
   c.fillStyle='#ffb703';c.beginPath();c.moveTo(-5,-e.r*.55);c.lineTo(5,-e.r*.55);c.lineTo(0,-e.r*.2);c.closePath();c.fill();
   eyes(c,0,-e.r*.72,e.r*.3,3.4,true);
  }else if(e.type==='turtle'){ /* 갑옷 거북 */
   c.fillStyle=flash?'#fff':'#2d6a4f';c.beginPath();c.ellipse(0,2,e.r,e.r*.86,0,0,6.283);c.fill();
   c.fillStyle=flash?'#fff':'#40916c';c.beginPath();c.ellipse(0,-2,e.r*.78,e.r*.64,0,0,6.283);c.fill();
   c.strokeStyle='#1b4332';c.lineWidth=2.4;
   c.beginPath();c.ellipse(0,-2,e.r*.45,e.r*.36,0,0,6.283);c.stroke();
   for(var i=0;i<6;i++){var a=i/6*6.283;c.beginPath();
    c.moveTo(Math.cos(a)*e.r*.45,-2+Math.sin(a)*e.r*.36);
    c.lineTo(Math.cos(a)*e.r*.78,-2+Math.sin(a)*e.r*.64);c.stroke();}
   c.fillStyle=flash?'#fff':'#74c69d';c.beginPath();c.arc(0,-e.r*.92,e.r*.34,0,6.283);c.fill();
   eyes(c,0,-e.r*.98,e.r*.15,3,true);
  }else if(e.type==='slime'){ /* 분열 물귀신 */
   var sq=Math.sin(t*9+e.seed)*.12;c.scale(1+sq,1-sq);
   var g=c.createRadialGradient(-6,-10,3,0,0,e.r);
   g.addColorStop(0,flash?'#fff':'#a0e7ff');g.addColorStop(1,flash?'#fff':'#3a86ff');
   c.fillStyle=g;c.globalAlpha=.92;c.beginPath();
   c.arc(0,2,e.r,Math.PI,0);c.quadraticCurveTo(e.r,e.r*.9,0,e.r*.9);
   c.quadraticCurveTo(-e.r,e.r*.9,-e.r,2);c.fill();c.globalAlpha=1;
   eyes(c,0,-e.r*.18,e.r*.34,4.2,false);
   c.strokeStyle='#123a6b';c.lineWidth=2.2;c.beginPath();c.arc(0,e.r*.28,e.r*.3,0.3,Math.PI-0.3);c.stroke();
  }else if(e.type==='shaman'){ /* 치유 무당 */
   c.fillStyle=flash?'#fff':'#6a4c93';c.beginPath();
   c.moveTo(-e.r*.85,e.r);c.quadraticCurveTo(-e.r*.6,-e.r*.5,0,-e.r*.6);
   c.quadraticCurveTo(e.r*.6,-e.r*.5,e.r*.85,e.r);c.closePath();c.fill();
   c.fillStyle=flash?'#fff':'#ffe8d6';c.beginPath();c.arc(0,-e.r*.62,e.r*.46,0,6.283);c.fill();
   c.fillStyle='#e63946';c.beginPath();c.arc(0,-e.r*1.02,e.r*.5,Math.PI,0);c.fill();
   flower(c,0,-e.r*1.28,7,'#ffd166');
   eyes(c,0,-e.r*.66,e.r*.18,3.2,false);
   var sw=Math.sin(t*6+e.seed)*.5;
   c.strokeStyle='#ffd166';c.lineWidth=3;c.beginPath();
   c.moveTo(e.r*.6,-e.r*.1);c.lineTo(e.r*.6+Math.sin(sw)*12,-e.r*.95);c.stroke();
   c.fillStyle='#7bf1a8';c.beginPath();c.arc(e.r*.6+Math.sin(sw)*12,-e.r*1.02,5,0,6.283);c.fill();
  }else if(e.type==='bomber'){ /* 폭탄병 */
   c.fillStyle=flash?'#fff':'#23232e';c.beginPath();c.arc(0,2,e.r*.92,0,6.283);c.fill();
   c.strokeStyle='#4a4a5a';c.lineWidth=3;c.beginPath();c.arc(0,2,e.r*.62,0,6.283);c.stroke();
   var blink=(Math.sin(t*10+e.seed)>0);
   c.fillStyle=blink?'#ff5964':'#ffd166';c.beginPath();c.arc(0,2,6,0,6.283);c.fill();
   c.strokeStyle='#c9a86a';c.lineWidth=2.6;c.beginPath();
   c.moveTo(0,-e.r*.9);c.quadraticCurveTo(8,-e.r*1.25,14,-e.r*1.1);c.stroke();
   if(blink){c.fillStyle='#ffe29a';c.beginPath();c.arc(15,-e.r*1.08,4.5,0,6.283);c.fill();}
   eyes(c,0,-e.r*.42,e.r*.32,3.6,true);
  }else{ /* 도깨비 / 보스 */
   var boss=e.type==='boss';
   var body=flash?'#ffffff':(boss?'#7a1f4d':'#c93b4a');
   c.fillStyle=body;c.beginPath();c.ellipse(0,4,e.r*.88,e.r,0,0,6.283);c.fill();
   c.fillStyle=flash?'#fff':'#ffd9a0';c.beginPath();c.ellipse(0,e.r*.42,e.r*.52,e.r*.48,0,0,6.283);c.fill();
   /* 뿔 */
   c.fillStyle='#ffe8b3';
   c.beginPath();c.moveTo(-e.r*.55,-e.r*.72);c.quadraticCurveTo(-e.r*.95,-e.r*1.35,-e.r*.3,-e.r*1.02);c.closePath();c.fill();
   c.beginPath();c.moveTo(e.r*.55,-e.r*.72);c.quadraticCurveTo(e.r*.95,-e.r*1.35,e.r*.3,-e.r*1.02);c.closePath();c.fill();
   if(boss){c.fillStyle='#ffd166';c.beginPath();
    c.moveTo(-e.r*.4,-e.r*.95);c.lineTo(-e.r*.22,-e.r*1.3);c.lineTo(0,-e.r*1.02);
    c.lineTo(e.r*.22,-e.r*1.3);c.lineTo(e.r*.4,-e.r*.95);c.closePath();c.fill();}
   eyes(c,0,-e.r*.34,e.r*.34,e.r*.17,true);
   /* 입 + 송곳니 */
   c.fillStyle='#4a0f1c';c.beginPath();c.ellipse(0,e.r*.14,e.r*.4,e.r*.24,0,0,6.283);c.fill();
   c.fillStyle='#fff';
   c.beginPath();c.moveTo(-e.r*.3,e.r*.02);c.lineTo(-e.r*.18,e.r*.02);c.lineTo(-e.r*.24,e.r*.3);c.closePath();c.fill();
   c.beginPath();c.moveTo(e.r*.3,e.r*.02);c.lineTo(e.r*.18,e.r*.02);c.lineTo(e.r*.24,e.r*.3);c.closePath();c.fill();
   /* 방망이 */
   var sw2=Math.sin(t*5+e.seed)*.45;
   c.save();c.translate(e.r*.85,e.r*.1);c.rotate(-.7+sw2);
   c.fillStyle='#8a5a33';c.fillRect(-4,-e.r*1.05,9,e.r*1.15);
   c.fillStyle='#a9713f';c.beginPath();c.ellipse(0,-e.r*1.05,9,e.r*.42,0,0,6.283);c.fill();
   c.fillStyle='#ffd166';[-.9,-.68,-.46].forEach(function(k){c.beginPath();c.arc(0,e.r*k,2.6,0,6.283);c.fill();});
   c.restore();
   if(boss)flower(c,0,e.r*.62,e.r*.3,'#ffd166');
  }
  if(e.slowT>0){c.strokeStyle='rgba(160,231,255,.9)';c.lineWidth=2.4;
   c.beginPath();c.arc(0,0,e.r*1.08,t*2,t*2+4.6);c.stroke();}
  if(e.poisonT>0){c.fillStyle='rgba(155,93,229,.85)';
   c.beginPath();c.arc(e.r*.6,-e.r*.8+Math.sin(t*8)*3,4,0,6.283);c.fill();}
  c.restore();
  /* 체력바 */
  if(e.hp<e.maxHp){var w=e.r*2;c.fillStyle='rgba(0,0,0,.55)';
   c.fillRect(e.x-w/2,e.y-e.r-16,w,5);
   c.fillStyle=e.type==='boss'?'#ff5964':'#7bf1a8';
   c.fillRect(e.x-w/2,e.y-e.r-16,w*clamp(e.hp/e.maxHp,0,1),5);}
 }
 function core(c,x,y,ratio,t){
  c.save();c.translate(x,y);
  var g=c.createRadialGradient(0,-8,3,0,0,34);
  g.addColorStop(0,'#fffbe8');g.addColorStop(.5,ratio>.3?'#ffd166':'#ff5964');g.addColorStop(1,'rgba(230,57,70,.15)');
  c.fillStyle=g;c.beginPath();c.arc(0,0,24+Math.sin(t*3.4)*2,0,6.283);c.fill();
  c.strokeStyle='#ffd166';c.lineWidth=3;c.beginPath();c.arc(0,0,28,t*1.8,t*1.8+4.8);c.stroke();
  c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.4;c.beginPath();c.arc(0,0,15,-t*2.6,-t*2.6+4.4);c.stroke();
  c.restore();
 }
 return{bg:bg,tower:tower,ball:ball,wheel:wheel,enemy:enemy,core:core,flower:flower,
  setPal:function(p){if(p&&p.length>=3)PAL=p.slice();},getPal:function(){return PAL;}};
})();
window.GameSprites=GameSprites;
  window.POINT_SPRITES=window.GameSprites;
})();
