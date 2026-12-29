/* POINT STUDIO — 072 시간 도서관 v4 · 스프라이트 코드 (RPG × 타임루프 도서관 미스터리) */
/* 사용: sprites.js 로드 후 → window.GameSprites.{bg,hero,enemy,boss,book,clock}(ctx,...) */
(function(){
'use strict';
var PA=['#f4e9d0','#4a3a22','#b08a4f','#e8d8b8','#d9c49a','#2e5f5a','#c94f4f','#ffd98a'];
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function seeded(seed){var s=seed*9973+12345;return function(){s=(s*1103515245+12345)%2147483648;return s/2147483648;};}
var BOOKCOL=['#8a4b3a','#2e5f5a','#7a6234','#5a4a7a','#94552e','#3f6b4f','#a03d3d','#31556e'];
function shelf(c,x,y,w,h,seed,t){
  var rnd=seeded(seed);
  c.fillStyle='#3a2b18';rr(c,x-4,y-6,w+8,h+12,4);c.fill();
  c.fillStyle='#241a0e';c.fillRect(x,y,w,h);
  var rows=Math.max(2,Math.floor(h/64));
  for(var r=0;r<rows;r++){
    var ry=y+r*(h/rows),rh=h/rows;
    var bx=x+4;
    while(bx<x+w-14){
      var bw=8+rnd()*10,bh=rh-14-rnd()*10;
      if(rnd()<0.08){bx+=12;continue;}
      c.fillStyle=BOOKCOL[Math.floor(rnd()*BOOKCOL.length)];
      c.fillRect(bx,ry+rh-8-bh,bw,bh);
      c.fillStyle='rgba(255,230,180,.55)';c.fillRect(bx+1,ry+rh-8-bh+4,bw-2,2);
      c.fillRect(bx+1,ry+rh-16,bw-2,2);
      bx+=bw+2;
    }
    c.fillStyle='#543f22';c.fillRect(x,ry+rh-8,w,6);
    c.fillStyle='rgba(255,220,160,.18)';c.fillRect(x,ry+rh-8,w,2);
  }
}
function bg(c,W,H,t,room){
  room=room||0;
  var g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#2a1f12');g.addColorStop(.55,'#4a3820');g.addColorStop(1,'#1c130a');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 달빛 아치 창 */
  var wx=W/2,wy=150;
  var mg=c.createRadialGradient(wx,wy,10,wx,wy,190);
  mg.addColorStop(0,'rgba(255,240,200,.5)');mg.addColorStop(1,'rgba(255,240,200,0)');
  c.fillStyle=mg;c.fillRect(0,0,W,420);
  c.fillStyle='#16283a';c.beginPath();c.moveTo(wx-62,268);c.lineTo(wx-62,150);c.arc(wx,150,62,Math.PI,0);c.lineTo(wx+62,268);c.closePath();c.fill();
  c.save();c.clip();
  c.fillStyle='#f7ecd0';c.beginPath();c.arc(wx+26,116,24,0,7);c.fill();
  c.fillStyle='#16283a';c.beginPath();c.arc(wx+38,108,21,0,7);c.fill();
  var rnd=seeded(7);
  c.fillStyle='rgba(255,255,255,.85)';
  for(var i=0;i<40;i++){var sx=wx-58+rnd()*116,sy=92+rnd()*168;var tw=.4+.6*Math.abs(Math.sin(t*1.4+i));c.globalAlpha=tw;c.fillRect(sx,sy,2,2);}
  c.globalAlpha=1;c.restore();
  c.strokeStyle='#b08a4f';c.lineWidth=5;c.beginPath();c.moveTo(wx-62,268);c.lineTo(wx-62,150);c.arc(wx,150,62,Math.PI,0);c.lineTo(wx+62,268);c.stroke();
  c.lineWidth=3;c.beginPath();c.moveTo(wx,88);c.lineTo(wx,268);c.moveTo(wx-62,180);c.lineTo(wx+62,180);c.stroke();
  /* 서가 */
  shelf(c,8,120,104,300,room*3+1,t);
  shelf(c,W-112,120,104,300,room*3+2,t);
  if(room>=5){shelf(c,118,300,64,120,room*5+3,t);shelf(c,W-182,300,64,120,room*5+4,t);}
  /* 바닥 원근 */
  c.fillStyle='#33241289';c.fillStyle='#332412';c.beginPath();c.moveTo(0,H);c.lineTo(70,430);c.lineTo(W-70,430);c.lineTo(W,H);c.closePath();c.fill();
  c.strokeStyle='rgba(176,138,79,.35)';c.lineWidth=2;
  for(var f=0;f<6;f++){var fy=452+f*f*13+f*22;c.beginPath();c.moveTo(0,fy);c.lineTo(W,fy);c.stroke();}
  for(var v=-4;v<=4;v++){c.beginPath();c.moveTo(W/2+v*34,430);c.lineTo(W/2+v*96,H);c.stroke();}
  /* 카펫 */
  c.fillStyle='rgba(122,44,44,.75)';c.beginPath();c.moveTo(W/2-52,438);c.lineTo(W/2+52,438);c.lineTo(W/2+96,H);c.lineTo(W/2-96,H);c.closePath();c.fill();
  c.strokeStyle='#c9a35f';c.lineWidth=2;c.stroke();
  /* 떠다니는 먼지·페이지 */
  for(var d=0;d<26;d++){
    var dx=(d*67+Math.sin(t*.5+d)*14)%W,dy=(d*113+t*(6+d%5))%520+70;
    c.fillStyle='rgba(255,235,190,'+(0.12+0.18*Math.abs(Math.sin(t+d)))+')';
    c.beginPath();c.arc(dx,dy,1.6,0,7);c.fill();
  }
  for(var p=0;p<3;p++){
    var px=W/2+Math.sin(t*.7+p*2.1)*120,py=240+Math.cos(t*.9+p*1.7)*70+p*36;
    c.save();c.translate(px,py);c.rotate(Math.sin(t+p)*.5);
    c.fillStyle='rgba(244,233,208,.92)';rr(c,-13,-9,26,18,2);c.fill();
    c.strokeStyle='rgba(74,58,34,.6)';c.lineWidth=1;
    for(var l=0;l<3;l++){c.beginPath();c.moveTo(-9,-4+l*5);c.lineTo(9,-4+l*5);c.stroke();}
    c.restore();
  }
  /* 촛불 글로우 */
  [[34,452],[W-34,452]].forEach(function(pos,i){
    var fl=1+Math.sin(t*9+i*3)*.12;
    var cg=c.createRadialGradient(pos[0],pos[1],2,pos[0],pos[1],64*fl);
    cg.addColorStop(0,'rgba(255,190,90,.75)');cg.addColorStop(1,'rgba(255,190,90,0)');
    c.fillStyle=cg;c.fillRect(pos[0]-70,pos[1]-70,140,140);
    c.fillStyle='#e8d8b8';c.fillRect(pos[0]-4,pos[1],8,26);
    c.fillStyle='#ffb84d';c.beginPath();c.ellipse(pos[0],pos[1]-6,4,8*fl,0,0,7);c.fill();
    c.fillStyle='#fff3c4';c.beginPath();c.ellipse(pos[0],pos[1]-4,2,4,0,0,7);c.fill();
  });
}
function hero(c,x,y,s,t,pose){
  pose=pose||'idle';
  var bob=pose==='idle'?Math.sin(t*2.4)*2:0;
  var atk=pose==='attack'?Math.sin(Math.min(1,(t%1))*Math.PI):0;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.35)';c.beginPath();c.ellipse(0,46,26,7,0,0,7);c.fill();
  /* 코트 */
  c.fillStyle='#2e5f5a';c.beginPath();c.moveTo(-16,44);c.lineTo(-11,-6);c.quadraticCurveTo(0,-14,11,-6);c.lineTo(16,44);c.quadraticCurveTo(0,38,-16,44);c.fill();
  c.fillStyle='#1f4440';c.beginPath();c.moveTo(0,-12);c.lineTo(11,-6);c.lineTo(16,44);c.quadraticCurveTo(7,40,0,42);c.closePath();c.fill();
  c.strokeStyle='#c9a35f';c.lineWidth=2;c.beginPath();c.moveTo(0,-10);c.lineTo(0,40);c.stroke();
  /* 스카프 */
  c.fillStyle='#c94f4f';rr(c,-10,-16,20,8,4);c.fill();
  c.beginPath();c.moveTo(7,-9);c.lineTo(16,8+Math.sin(t*3)*2);c.lineTo(8,10);c.closePath();c.fill();
  /* 머리 */
  c.fillStyle='#f2c9a0';c.beginPath();c.arc(0,-28,13,0,7);c.fill();
  c.fillStyle='#3a2a1a';c.beginPath();c.arc(0,-32,13.5,Math.PI*.95,Math.PI*2.05);c.quadraticCurveTo(6,-24,0,-26);c.quadraticCurveTo(-8,-24,-13,-30);c.closePath();c.fill();
  c.fillStyle='#2b1d10';c.beginPath();c.arc(-4.5,-27,1.7,0,7);c.arc(4.5,-27,1.7,0,7);c.fill();
  c.strokeStyle='#8a5a3a';c.lineWidth=1.4;c.beginPath();c.arc(0,-22,3.4,.15*Math.PI,.85*Math.PI);c.stroke();
  /* 팔 + 랜턴 */
  var swing=pose==='attack'?-atk*26:Math.sin(t*2.4)*3;
  c.strokeStyle='#2e5f5a';c.lineWidth=7;c.lineCap='round';
  c.beginPath();c.moveTo(-10,-4);c.lineTo(-20,12+swing*.3);c.stroke();
  c.beginPath();c.moveTo(10,-4);c.lineTo(22,6+swing);c.stroke();
  var lx=24,ly=14+swing;
  var lg=c.createRadialGradient(lx,ly,2,lx,ly,44);
  lg.addColorStop(0,'rgba(255,205,110,.85)');lg.addColorStop(1,'rgba(255,205,110,0)');
  c.fillStyle=lg;c.fillRect(lx-46,ly-46,92,92);
  c.fillStyle='#4a3a22';rr(c,lx-7,ly-10,14,20,3);c.fill();
  c.fillStyle='#ffd98a';rr(c,lx-4.5,ly-6,9,12,2);c.fill();
  c.strokeStyle='#4a3a22';c.lineWidth=2;c.beginPath();c.arc(lx,ly-12,5,Math.PI,0);c.stroke();
  /* 책 */
  c.save();c.translate(-22,16+swing*.3);c.rotate(-.25);
  c.fillStyle='#8a4b3a';rr(c,-9,-6,18,13,2);c.fill();
  c.fillStyle='#f4e9d0';c.fillRect(-7,-4,14,9);
  c.strokeStyle='rgba(74,58,34,.7)';c.lineWidth=1;
  c.beginPath();c.moveTo(-5,-1);c.lineTo(5,-1);c.moveTo(-5,2);c.lineTo(5,2);c.stroke();c.restore();
  c.restore();
}
function ghostBook(c,x,y,s,t,col,face){
  var bob=Math.sin(t*2.1)*5;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,52-bob,34,8,0,0,7);c.fill();
  var flap=Math.sin(t*5)*.16;
  c.fillStyle=col;
  c.save();c.rotate(-.12-flap);rr(c,-46,-34,46,68,5);c.fill();c.restore();
  c.save();c.rotate(.12+flap);rr(c,0,-34,46,68,5);c.fill();c.restore();
  c.fillStyle='#f4e9d0';
  c.save();c.rotate(-.1-flap*.7);rr(c,-41,-29,38,58,3);c.fill();c.restore();
  c.save();c.rotate(.1+flap*.7);rr(c,3,-29,38,58,3);c.fill();c.restore();
  c.strokeStyle='rgba(74,58,34,.45)';c.lineWidth=1.6;
  for(var l=0;l<5;l++){c.beginPath();c.moveTo(-34,-18+l*10);c.lineTo(-10,-20+l*10);c.moveTo(10,-20+l*10);c.lineTo(34,-18+l*10);c.stroke();}
  /* 얼굴 */
  c.fillStyle='#2b1d10';
  if(face==='angry'){
    c.save();c.rotate(.35);rr(c,-22,-16,13,4,2);c.fill();c.restore();
    c.save();c.rotate(-.35);rr(c,9,-16,13,4,2);c.fill();c.restore();
  }
  c.beginPath();c.arc(-13,-6,4.4,0,7);c.arc(13,-6,4.4,0,7);c.fill();
  c.fillStyle='#ffd98a';c.beginPath();c.arc(-13,-6,1.8,0,7);c.arc(13,-6,1.8,0,7);c.fill();
  c.strokeStyle='#2b1d10';c.lineWidth=2.6;c.beginPath();c.arc(0,10,7,1.15*Math.PI,1.85*Math.PI);c.stroke();
  c.restore();
}
function enemy(c,kind,x,y,s,t){
  if(kind==='dust'){ghostBook(c,x,y,s,t,'#7a6234','sad');}
  else if(kind==='page'){
    ghostBook(c,x,y,s,t,'#a03d3d','angry');
    c.save();c.translate(x,y);c.scale(s,s);
    c.fillStyle='rgba(244,233,208,.9)';
    for(var i=0;i<3;i++){var a=t*2.4+i*2.1;c.save();c.translate(Math.cos(a)*58,Math.sin(a)*30);c.rotate(a);rr(c,-10,-7,20,14,2);c.fill();c.restore();}
    c.restore();
  }
  else if(kind==='clock'){
    c.save();c.translate(x,y+Math.sin(t*1.8)*4);c.scale(s,s);
    c.fillStyle='rgba(0,0,0,.3)';c.beginPath();c.ellipse(0,54,34,8,0,0,7);c.fill();
    c.fillStyle='#4a3a22';c.beginPath();c.arc(0,0,46,0,7);c.fill();
    c.fillStyle='#f4e9d0';c.beginPath();c.arc(0,0,39,0,7);c.fill();
    c.strokeStyle='#b08a4f';c.lineWidth=3;c.beginPath();c.arc(0,0,42,0,7);c.stroke();
    c.fillStyle='#4a3a22';c.font='bold 13px serif';c.textAlign='center';c.textBaseline='middle';
    ['XII','III','VI','IX'].forEach(function(n,i){var a=i*Math.PI/2-Math.PI/2;c.fillText(n,Math.cos(a)*29,Math.sin(a)*29);});
    var ha=-t*.9,ma=-t*2.7;
    c.strokeStyle='#2b1d10';c.lineCap='round';
    c.lineWidth=5;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(ha)*20,Math.sin(ha)*20);c.stroke();
    c.lineWidth=3.4;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(ma)*31,Math.sin(ma)*31);c.stroke();
    c.fillStyle='#c94f4f';c.beginPath();c.arc(0,0,4.6,0,7);c.fill();
    c.strokeStyle='#4a3a22';c.lineWidth=6;
    c.beginPath();c.moveTo(-40,8);c.lineTo(-58,-8+Math.sin(t*4)*5);c.stroke();
    c.beginPath();c.moveTo(40,8);c.lineTo(58,-8+Math.cos(t*4)*5);c.stroke();
    c.restore();
  }
  else if(kind==='guardian'){
    ghostBook(c,x,y,s*1.12,t,'#31556e','angry');
    c.save();c.translate(x,y-58*s);c.scale(s,s);
    c.fillStyle='#c9a35f';c.beginPath();c.moveTo(-18,8);c.lineTo(-14,-10);c.lineTo(-5,0);c.lineTo(0,-15);c.lineTo(6,0);c.lineTo(15,-10);c.lineTo(18,8);c.closePath();c.fill();
    c.fillStyle='#c94f4f';c.beginPath();c.arc(0,2,3.4,0,7);c.fill();
    c.restore();
  }
  else{ghostBook(c,x,y,s,t,'#5a4a7a','sad');}
}
function boss(c,x,y,s,t,phase){
  phase=phase||1;
  var bob=Math.sin(t*1.5)*4;
  c.save();c.translate(x,y+bob);c.scale(s,s);
  var aura=c.createRadialGradient(0,0,10,0,0,120);
  aura.addColorStop(0,phase>=3?'rgba(201,79,79,.4)':'rgba(90,74,122,.42)');aura.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=aura;c.fillRect(-125,-125,250,250);
  /* 망토 */
  c.fillStyle=phase>=3?'#4a2430':'#2c2440';
  c.beginPath();c.moveTo(-42,74);c.quadraticCurveTo(-52,-6,-20,-34);c.lineTo(20,-34);c.quadraticCurveTo(52,-6,42,74);
  c.quadraticCurveTo(22,60,8,74);c.quadraticCurveTo(-6,58,-20,74);c.quadraticCurveTo(-32,62,-42,74);c.fill();
  c.strokeStyle='#c9a35f';c.lineWidth=2.4;c.beginPath();c.moveTo(-20,-32);c.quadraticCurveTo(0,-22,20,-32);c.stroke();
  /* 얼굴·모자 */
  c.fillStyle='#e8dcc4';c.beginPath();c.arc(0,-48,19,0,7);c.fill();
  c.fillStyle='#1f1a30';c.beginPath();c.ellipse(0,-62,34,8,0,0,7);c.fill();
  c.fillRect(-19,-96,38,36);
  c.fillStyle='#c9a35f';c.fillRect(-19,-68,38,6);
  c.fillStyle='#ffd98a';c.beginPath();c.arc(0,-65,4,0,7);c.fill();
  /* 가면 눈 */
  c.fillStyle='#241a0e';rr(c,-16,-56,32,11,5);c.fill();
  c.fillStyle=phase>=3?'#ff7a6e':'#ffd98a';
  c.beginPath();c.arc(-7,-50.5,2.8,0,7);c.arc(7,-50.5,2.8,0,7);c.fill();
  c.strokeStyle='#8a5a3a';c.lineWidth=1.8;c.beginPath();c.arc(0,-36,6,.15*Math.PI,.85*Math.PI);c.stroke();
  /* 팔 + 거대한 책 */
  var wave=Math.sin(t*2.2)*5;
  c.strokeStyle=phase>=3?'#4a2430':'#2c2440';c.lineWidth=13;c.lineCap='round';
  c.beginPath();c.moveTo(-26,-16);c.lineTo(-56,8+wave);c.stroke();
  c.beginPath();c.moveTo(26,-16);c.lineTo(56,2-wave);c.stroke();
  c.save();c.translate(0,26);c.rotate(Math.sin(t*1.3)*.05);
  c.fillStyle='#5a2e3a';rr(c,-40,-26,80,52,5);c.fill();
  c.fillStyle='#f4e9d0';rr(c,-35,-21,33,42,3);c.fill();rr(c,2,-21,33,42,3);c.fill();
  c.strokeStyle='rgba(74,58,34,.55)';c.lineWidth=1.6;
  for(var l=0;l<4;l++){c.beginPath();c.moveTo(-29,-12+l*9);c.lineTo(-8,-12+l*9);c.moveTo(8,-12+l*9);c.lineTo(29,-12+l*9);c.stroke();}
  c.fillStyle='#c94f4f';c.font='bold 15px serif';c.textAlign='center';c.fillText('終',0,6);
  c.restore();
  /* 궤도 시계 톱니 */
  for(var i=0;i<5;i++){
    var a=t*.8+i*(Math.PI*2/5),gx=Math.cos(a)*84,gy=Math.sin(a)*44-8;
    c.save();c.translate(gx,gy);c.rotate(a*2);
    c.strokeStyle='rgba(201,163,95,.85)';c.lineWidth=3;
    c.beginPath();c.arc(0,0,9,0,7);c.stroke();
    for(var k=0;k<6;k++){var ka=k*Math.PI/3;c.beginPath();c.moveTo(Math.cos(ka)*9,Math.sin(ka)*9);c.lineTo(Math.cos(ka)*13,Math.sin(ka)*13);c.stroke();}
    c.restore();
  }
  c.restore();
}
function book(c,x,y,s,col,t,glow){
  c.save();c.translate(x,y+Math.sin(t*2)*3);c.scale(s,s);c.rotate(Math.sin(t*1.6)*.06);
  if(glow){var g=c.createRadialGradient(0,0,4,0,0,52);g.addColorStop(0,'rgba(255,217,138,.8)');g.addColorStop(1,'rgba(255,217,138,0)');c.fillStyle=g;c.fillRect(-54,-54,108,108);}
  c.fillStyle=col;rr(c,-24,-32,48,64,5);c.fill();
  c.fillStyle='rgba(255,255,255,.16)';c.fillRect(-24,-32,8,64);
  c.strokeStyle='#c9a35f';c.lineWidth=2.4;rr(c,-18,-26,36,52,3);c.stroke();
  c.fillStyle='#ffd98a';c.beginPath();c.arc(0,-6,9,0,7);c.fill();
  c.strokeStyle='#4a3a22';c.lineWidth=2;c.beginPath();c.moveTo(0,-6);c.lineTo(0,-13);c.moveTo(0,-6);c.lineTo(5,-3);c.stroke();
  c.fillStyle='rgba(244,233,208,.9)';c.fillRect(-11,12,22,3);c.fillRect(-8,19,16,3);
  c.restore();
}
function clockFace(c,x,y,r,minutes,t){
  c.save();c.translate(x,y);
  c.fillStyle='#241a0e';c.beginPath();c.arc(0,0,r+5,0,7);c.fill();
  c.fillStyle='#f4e9d0';c.beginPath();c.arc(0,0,r,0,7);c.fill();
  c.strokeStyle='#b08a4f';c.lineWidth=3;c.beginPath();c.arc(0,0,r,0,7);c.stroke();
  c.fillStyle='#4a3a22';
  for(var i=0;i<12;i++){var a=i*Math.PI/6;c.save();c.rotate(a);c.fillRect(-1.4,-r+3,2.8,i%3===0?8:5);c.restore();}
  var h=((minutes/60)%12)/12*Math.PI*2-Math.PI/2,m=(minutes%60)/60*Math.PI*2-Math.PI/2;
  c.strokeStyle='#2b1d10';c.lineCap='round';
  c.lineWidth=Math.max(3,r*.11);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(h)*r*.52,Math.sin(h)*r*.52);c.stroke();
  c.lineWidth=Math.max(2,r*.07);c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(m)*r*.78,Math.sin(m)*r*.78);c.stroke();
  c.fillStyle='#c94f4f';c.beginPath();c.arc(0,0,r*.1,0,7);c.fill();
  c.restore();
}
window.GameSprites={bg:bg,hero:hero,enemy:enemy,boss:boss,book:book,clock:clockFace,shelf:shelf,palette:PA};
window.POINT_SPRITES=window.GameSprites;
})();
