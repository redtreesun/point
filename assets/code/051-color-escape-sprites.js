/* POINT STUDIO — 051 수채색 도주 · 스프라이트 코드 (v4에서 추출) */
/* 사용: <script src="051-color-escape-sprites.js"></script>
   → window.GameSprites / window.POINT_SPRITES
   .bg(ctx,t,stage,zones,activeZone) .hero(ctx,x,y,t,colorIdx,camo,moving,face)
   .guard/.dog/.tower/.well/.shard/.gate/.boss/.cone(ctx,...) · COLORS[4] */
(function(){
'use strict';
var CFG={"no":"051","slug":"color-escape","title":"수채색 도주","pal":["#f6e7c8","#e07a5f","#3d405b","#f2cc8f","#81b29a"]};
/* ---------- 아트 GameSprites (수채화 절차 드로잉) ---------- */
var GameSprites=(function(){
  var W2=390,H2=800;
  var COLORS=[
    {name:'주홍',main:'#e07a5f',deep:'#b34a32',light:'#f4a488',wash:'rgba(224,122,95,'},
    {name:'쪽빛',main:'#4f6d9f',deep:'#33496e',light:'#8fb0d8',wash:'rgba(79,109,159,'},
    {name:'연두',main:'#81b29a',deep:'#4f7d66',light:'#b5d8c4',wash:'rgba(129,178,154,'},
    {name:'금박',main:'#e9c46a',deep:'#b98a2e',light:'#f7dd9a',wash:'rgba(233,196,106,'}
  ];
  /* 종이 질감 오프스크린 (한 번만 생성) */
  var paper=null;
  function makePaper(){if(paper||typeof document==='undefined')return paper;
    try{paper=document.createElement('canvas');paper.width=W2;paper.height=H2;var c=paper.getContext('2d');
    c.fillStyle='#f6e7c8';c.fillRect(0,0,W2,H2);
    for(var i=0;i<2600;i++){c.globalAlpha=Math.random()*0.09;
      c.fillStyle=Math.random()<0.5?'#c9a86a':'#ffffff';
      c.fillRect(Math.random()*W2,Math.random()*H2,rnd2(1,3),rnd2(1,2));}
    c.globalAlpha=0.05;c.strokeStyle='#a9834f';
    for(var j=0;j<26;j++){c.beginPath();var y=j*32+8;c.moveTo(0,y);
      for(var x=0;x<=W2;x+=30)c.lineTo(x,y+Math.sin(x*0.05+j)*2);c.stroke();}
    c.globalAlpha=1;}catch(e){paper=null;}
    return paper;}
  function rnd2(a,b){return a+Math.random()*(b-a);}
  function blob(c,x,y,rx,ry,seed,wob){c.beginPath();
    for(var i=0;i<=22;i++){var a=i/22*6.2832;
      var k=1+Math.sin(a*3+seed)*wob+Math.sin(a*5+seed*2.1)*wob*0.6;
      var px=x+Math.cos(a)*rx*k,py=y+Math.sin(a)*ry*k;
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
    c.closePath();}
  function washZone(c,z,t,active){
    var col=COLORS[z.c];
    /* 번지는 가장자리 3겹 */
    for(var i=3;i>=1;i--){c.fillStyle=col.wash+(0.10+ (3-i)*0.07)+')';
      blob(c,z.x,z.y,z.rx*(1+i*0.055),z.ry*(1+i*0.055),z.seed+i,0.07);c.fill();}
    var g=c.createRadialGradient(z.x-z.rx*0.3,z.y-z.ry*0.3,10,z.x,z.y,Math.max(z.rx,z.ry));
    g.addColorStop(0,col.wash+'0.52)');g.addColorStop(0.75,col.wash+'0.38)');g.addColorStop(1,col.wash+'0.20)');
    c.fillStyle=g;blob(c,z.x,z.y,z.rx,z.ry,z.seed,0.06);c.fill();
    /* 물감 얼룩 */
    c.globalAlpha=0.16;c.fillStyle=col.deep;
    for(var j=0;j<5;j++){var a=z.seed+j*1.7;c.beginPath();
      c.ellipse(z.x+Math.cos(a)*z.rx*0.55,z.y+Math.sin(a)*z.ry*0.55,z.rx*0.16,z.ry*0.13,a,0,6.283);c.fill();}
    c.globalAlpha=1;
    if(active){c.strokeStyle='rgba(255,255,255,'+(0.45+Math.sin(t*5)*0.25)+')';c.lineWidth=2.5;
      c.setLineDash([7,6]);blob(c,z.x,z.y,z.rx*0.97,z.ry*0.97,z.seed,0.06);c.stroke();c.setLineDash([]);}
  }
  function bg(c,t,stage,zones,activeZone){
    var p=makePaper();
    if(p)c.drawImage(p,0,0);else{c.fillStyle='#f6e7c8';c.fillRect(0,0,W2,H2);}
    /* 먼 마을 실루엣 */
    c.globalAlpha=0.10;c.fillStyle='#3d405b';
    var seed=(stage||1)*37;
    for(var i=0;i<7;i++){var bw=44+((seed+i*53)%40),bh=52+((seed+i*71)%86),bx=i*58-8;
      c.fillRect(bx,118-bh,bw,bh);
      c.beginPath();c.moveTo(bx-4,118-bh);c.lineTo(bx+bw/2,118-bh-22);c.lineTo(bx+bw+4,118-bh);c.closePath();c.fill();}
    c.globalAlpha=1;
    if(zones)for(var j=0;j<zones.length;j++)washZone(c,zones[j],t,j===activeZone);
    /* 떠다니는 물감 먼지 */
    for(var k=0;k<16;k++){var x=(k*83+Math.sin(t*0.6+k)*16+W2)%W2,y=(k*127+t*14)%H2;
      c.globalAlpha=0.20;c.fillStyle=COLORS[k%4].main;c.beginPath();c.arc(x,y,2.2,0,6.283);c.fill();}
    c.globalAlpha=1;
  }
  function well(c,w,t){
    var col=COLORS[w.c],pulse=1+Math.sin(t*3+w.x)*0.06;
    c.save();c.translate(w.x,w.y);
    var g=c.createRadialGradient(0,0,2,0,0,34*pulse);
    g.addColorStop(0,col.wash+'0.75)');g.addColorStop(0.7,col.wash+'0.35)');g.addColorStop(1,col.wash+'0)');
    c.fillStyle=g;c.beginPath();c.arc(0,0,34*pulse,0,6.283);c.fill();
    c.fillStyle=col.main;blob(c,0,0,17*pulse,13*pulse,w.x,0.10);c.fill();
    c.fillStyle=col.light;c.beginPath();c.ellipse(-5,-4,7,4,-0.5,0,6.283);c.fill();
    c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2;
    c.beginPath();c.ellipse(0,0,22+Math.sin(t*2.4+w.x)*3,16+Math.sin(t*2.4+w.x)*2,0,0,6.283);c.stroke();
    /* 솟는 방울 */
    for(var i=0;i<3;i++){var ph=(t*0.9+i/3+w.x*0.01)%1;
      c.globalAlpha=1-ph;c.fillStyle=col.main;
      c.beginPath();c.arc(Math.sin(i*2.4)*8,-10-ph*22,3.2-ph*1.6,0,6.283);c.fill();}
    c.globalAlpha=1;c.restore();
  }
  function hero(c,x,y,t,colorIdx,camo,moving,face){
    var col=colorIdx>=0?COLORS[colorIdx]:null;
    var bob=moving?Math.abs(Math.sin(t*11))*3.4:Math.sin(t*3.2)*1.8;
    c.save();c.translate(x,y);
    /* 그림자 */
    c.globalAlpha=0.22;c.fillStyle='#5a4028';c.beginPath();c.ellipse(0,20,15,5,0,0,6.283);c.fill();c.globalAlpha=1;
    if(camo){c.strokeStyle='rgba(255,255,255,'+(0.5+Math.sin(t*6)*0.3)+')';c.lineWidth=2;
      c.setLineDash([4,4]);c.beginPath();c.arc(0,-2,26,0,6.283);c.stroke();c.setLineDash([]);}
    c.translate(0,-bob);
    if(face)c.scale(face<0?-1:1,1);
    /* 붓 자루 */
    c.save();c.rotate(0.65);c.fillStyle='#8a5a33';c.fillRect(9,-30,5,20);
    c.fillStyle=col?col.deep:'#9a8f7a';c.beginPath();c.moveTo(8.5,-10);c.lineTo(14.5,-10);c.lineTo(11.5,-2);c.closePath();c.fill();c.restore();
    /* 물방울 몸 */
    var g=c.createLinearGradient(0,-27,0,24);
    if(col){g.addColorStop(0,col.light);g.addColorStop(0.55,col.main);g.addColorStop(1,col.deep);}
    else{g.addColorStop(0,'#fdf6e3');g.addColorStop(1,'#c9b995');}
    c.fillStyle=g;c.beginPath();
    c.moveTo(0,-28);c.bezierCurveTo(19,-10,20,12,11,20);c.bezierCurveTo(4,25,-4,25,-11,20);
    c.bezierCurveTo(-20,12,-19,-10,0,-28);c.closePath();c.fill();
    c.strokeStyle=col?col.deep:'rgba(120,100,70,.6)';c.lineWidth=1.6;c.stroke();
    /* 얼굴 */
    c.fillStyle='#fff';c.beginPath();c.ellipse(-6.5,-3,4.2,5.2,0,0,6.283);c.fill();
    c.beginPath();c.ellipse(6.5,-3,4.2,5.2,0,0,6.283);c.fill();
    c.fillStyle='#2b2b33';
    var look=camo?0:1.2;
    c.beginPath();c.arc(-6.5+look,-2,2.1,0,6.283);c.fill();
    c.beginPath();c.arc(6.5+look,-2,2.1,0,6.283);c.fill();
    c.strokeStyle='#2b2b33';c.lineWidth=1.6;c.beginPath();
    if(camo)c.arc(0,7,3.4,0.15,2.99);else c.arc(0,5,4.4,0.3,2.84);
    c.stroke();
    /* 볼터치·하이라이트 */
    c.globalAlpha=0.5;c.fillStyle='#e07a5f';
    c.beginPath();c.ellipse(-12,4,3.6,2.2,0,0,6.283);c.fill();
    c.beginPath();c.ellipse(12,4,3.6,2.2,0,0,6.283);c.fill();c.globalAlpha=1;
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-7,-14,3,7,-0.4,0,6.283);c.fill();
    /* 발 */
    if(moving){c.fillStyle=col?col.deep:'#8a7a5c';
      c.beginPath();c.ellipse(-7,23+Math.sin(t*11)*2.4,5,2.6,0,0,6.283);c.fill();
      c.beginPath();c.ellipse(7,23-Math.sin(t*11)*2.4,5,2.6,0,0,6.283);c.fill();}
    c.restore();
  }
  function cone(c,x,y,ang,range,half,alert){
    var g=c.createRadialGradient(x,y,8,x,y,range);
    if(alert>0.55){g.addColorStop(0,'rgba(214,69,80,.42)');g.addColorStop(1,'rgba(214,69,80,0)');}
    else if(alert>0.05){g.addColorStop(0,'rgba(233,160,60,.40)');g.addColorStop(1,'rgba(233,160,60,0)');}
    else{g.addColorStop(0,'rgba(242,204,143,.36)');g.addColorStop(1,'rgba(242,204,143,0)');}
    c.fillStyle=g;c.beginPath();c.moveTo(x,y);
    c.arc(x,y,range,ang-half,ang+half);c.closePath();c.fill();
    c.strokeStyle=alert>0.55?'rgba(214,69,80,.5)':'rgba(190,150,80,.35)';c.lineWidth=1.2;
    c.beginPath();c.arc(x,y,range,ang-half,ang+half);c.stroke();
  }
  function guard(c,e,t){
    c.save();c.translate(e.x,e.y);
    c.globalAlpha=0.24;c.fillStyle='#3a3040';c.beginPath();c.ellipse(0,17,15,5,0,0,6.283);c.fill();c.globalAlpha=1;
    var bob=Math.abs(Math.sin(t*8+e.seed))*2.4;c.translate(0,-bob);
    /* 잉크 몸 (뾰족한 얼룩) */
    c.fillStyle=e.chase?'#4a2436':'#3d405b';c.beginPath();
    for(var i=0;i<=14;i++){var a=i/14*6.2832;
      var r=17*(0.86+Math.sin(a*4+e.seed+t*2)*0.10);
      var px=Math.cos(a)*r,py=Math.sin(a)*r*1.08-2;
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
    c.closePath();c.fill();
    /* 모자 */
    c.fillStyle='#26283d';c.beginPath();c.ellipse(0,-17,15,4.6,0,0,6.283);c.fill();
    c.fillRect(-9,-27,18,11);
    c.fillStyle='#e9c46a';c.fillRect(-9,-19,18,3);
    /* 눈: 시선 방향 */
    var lx=Math.cos(e.ang)*3,ly=Math.sin(e.ang)*2;
    c.fillStyle='#fff';c.beginPath();c.arc(-5.5,-4,4,0,6.283);c.fill();
    c.beginPath();c.arc(5.5,-4,4,0,6.283);c.fill();
    c.fillStyle=e.alert>0.4?'#d64550':'#1c1c26';
    c.beginPath();c.arc(-5.5+lx,-4+ly,2,0,6.283);c.fill();
    c.beginPath();c.arc(5.5+lx,-4+ly,2,0,6.283);c.fill();
    /* 등불 */
    var fx=Math.cos(e.ang)*17,fy=Math.sin(e.ang)*10+6;
    c.strokeStyle='#8a5a33';c.lineWidth=2.4;c.beginPath();c.moveTo(10,4);c.lineTo(fx,fy-6);c.stroke();
    var lg=c.createRadialGradient(fx,fy,1,fx,fy,15);
    lg.addColorStop(0,'rgba(255,230,160,.95)');lg.addColorStop(1,'rgba(255,200,90,0)');
    c.fillStyle=lg;c.beginPath();c.arc(fx,fy,15,0,6.283);c.fill();
    c.fillStyle='#f2cc8f';c.fillRect(fx-3.4,fy-4.6,6.8,9.2);
    c.strokeStyle='#7a5a26';c.lineWidth=1.2;c.strokeRect(fx-3.4,fy-4.6,6.8,9.2);
    if(e.stun>0){c.font='13px sans-serif';c.textAlign='center';c.fillText('💫',0,-34);}
    else if(e.alert>0.25){c.font='800 17px sans-serif';c.textAlign='center';
      c.fillStyle=e.alert>0.7?'#d64550':'#e9a03c';c.fillText(e.alert>0.7?'‼':'?',0,-34);}
    c.restore();
  }
  function dog(c,e,t){
    c.save();c.translate(e.x,e.y);c.scale(e.face<0?-1:1,1);
    c.globalAlpha=0.22;c.fillStyle='#3a3040';c.beginPath();c.ellipse(0,11,14,4,0,0,6.283);c.fill();c.globalAlpha=1;
    var bob=Math.abs(Math.sin(t*13+e.seed))*1.8;c.translate(0,-bob);
    c.fillStyle='#2e2a3d';c.beginPath();c.ellipse(0,0,16,9.5,0,0,6.283);c.fill();
    c.beginPath();c.arc(14,-6,8,0,6.283);c.fill();
    c.beginPath();c.moveTo(9,-12);c.lineTo(12,-20);c.lineTo(16,-12);c.closePath();c.fill();
    c.fillStyle='#4a4460';c.beginPath();c.ellipse(20,-3,5,3.6,0,0,6.283);c.fill();
    c.fillStyle='#17141f';c.beginPath();c.arc(24,-4,2,0,6.283);c.fill();
    c.fillStyle=e.alert>0.4?'#d64550':'#f2cc8f';c.beginPath();c.arc(15,-8,2,0,6.283);c.fill();
    c.strokeStyle='#2e2a3d';c.lineWidth=3.4;c.lineCap='round';
    c.beginPath();c.moveTo(-14,-3);c.quadraticCurveTo(-22,-10+Math.sin(t*9+e.seed)*3,-24,-16);c.stroke();
    c.lineWidth=3;
    for(var i=0;i<2;i++){var lx=i===0?-9:8,ph=Math.sin(t*13+e.seed+(i?3.14:0))*4;
      c.beginPath();c.moveTo(lx,7);c.lineTo(lx+ph,13);c.stroke();}
    if(e.alert>0.3){c.font='800 14px sans-serif';c.textAlign='center';c.fillStyle='#e9a03c';c.fillText('킁!',2,-26);}
    c.restore();
  }
  function tower(c,e,t){
    c.save();c.translate(e.x,e.y);
    c.globalAlpha=0.2;c.fillStyle='#3a3040';c.beginPath();c.ellipse(0,24,18,5,0,0,6.283);c.fill();c.globalAlpha=1;
    c.fillStyle='#4a4038';c.beginPath();c.moveTo(-11,24);c.lineTo(-7,-16);c.lineTo(7,-16);c.lineTo(11,24);c.closePath();c.fill();
    c.fillStyle='#5d5044';for(var i=0;i<3;i++)c.fillRect(-9+i,-4+i*10,18-i*2,3);
    c.fillStyle='#26283d';c.beginPath();c.moveTo(-15,-16);c.lineTo(0,-32);c.lineTo(15,-16);c.closePath();c.fill();
    var g=c.createRadialGradient(0,-12,1,0,-12,20);
    g.addColorStop(0,'rgba(255,235,170,.95)');g.addColorStop(1,'rgba(255,200,90,0)');
    c.fillStyle=g;c.beginPath();c.arc(0,-12,20,0,6.283);c.fill();
    c.fillStyle='#ffe9a8';c.beginPath();c.arc(0,-12,6.4,0,6.283);c.fill();
    c.strokeStyle='#7a5a26';c.lineWidth=1.6;c.stroke();
    c.restore();
  }
  function shard(c,s,t){
    var bob=Math.sin(t*3+s.x)*4;
    c.save();c.translate(s.x,s.y+bob);
    var g=c.createRadialGradient(0,0,1,0,0,30);
    g.addColorStop(0,'rgba(255,220,150,.85)');g.addColorStop(1,'rgba(255,220,150,0)');
    c.fillStyle=g;c.beginPath();c.arc(0,0,30,0,6.283);c.fill();
    c.rotate(Math.sin(t*2+s.x)*0.25);
    var lg=c.createLinearGradient(0,-16,0,16);
    lg.addColorStop(0,'#fff3d6');lg.addColorStop(0.5,'#f2cc8f');lg.addColorStop(1,'#e07a5f');
    c.fillStyle=lg;c.beginPath();
    c.moveTo(0,-17);c.lineTo(9,-3);c.lineTo(5,15);c.lineTo(-5,15);c.lineTo(-9,-3);c.closePath();c.fill();
    c.strokeStyle='rgba(255,255,255,.9)';c.lineWidth=1.6;c.stroke();
    c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.moveTo(0,-17);c.lineTo(4,-3);c.lineTo(0,8);c.lineTo(-4,-3);c.closePath();c.fill();
    c.restore();
  }
  function gate(c,x,y,t,open){
    c.save();c.translate(x,y);
    if(open){var g=c.createRadialGradient(0,0,4,0,0,74);
      g.addColorStop(0,'rgba(255,225,160,'+(0.55+Math.sin(t*4)*0.15)+')');g.addColorStop(1,'rgba(255,225,160,0)');
      c.fillStyle=g;c.beginPath();c.arc(0,0,74,0,6.283);c.fill();}
    c.fillStyle=open?'#7a4a2e':'#5d5044';
    c.fillRect(-38,-34,10,58);c.fillRect(28,-34,10,58);
    c.fillRect(-46,-44,92,11);
    c.fillStyle=open?'#e9c46a':'#8a7a5c';c.fillRect(-46,-44,92,4);
    if(open){for(var i=0;i<7;i++){var ph=(t*0.7+i/7)%1;
      c.globalAlpha=1-ph;c.fillStyle=COLORS[i%4].main;
      c.beginPath();c.arc(-24+i*8,20-ph*56,3.4-ph*1.6,0,6.283);c.fill();}
      c.globalAlpha=1;
      c.font='800 13px sans-serif';c.textAlign='center';c.fillStyle='#7a4a1e';
      c.fillText('✨ 탈출구 ✨',0,-52);}
    else{c.font='800 12px sans-serif';c.textAlign='center';c.fillStyle='rgba(61,44,30,.75)';
      c.fillText('🔒 여명 조각을 모아라',0,-52);
      c.strokeStyle='rgba(93,80,68,.65)';c.lineWidth=3;
      for(var j=-2;j<=2;j++){c.beginPath();c.moveTo(j*13,-33);c.lineTo(j*13,24);c.stroke();}}
    c.restore();
  }
  function boss(c,b,t){
    c.save();c.translate(b.x,b.y+Math.sin(t*1.6)*6);
    c.globalAlpha=0.28;c.fillStyle='#241f2e';c.beginPath();c.ellipse(0,52,44,10,0,0,6.283);c.fill();c.globalAlpha=1;
    /* 무채색 몸: 회색 얼룩 + 색을 빨아들이는 소용돌이 */
    var g=c.createRadialGradient(-14,-18,8,0,0,58);
    g.addColorStop(0,'#8d8d99');g.addColorStop(0.6,'#55555f');g.addColorStop(1,'#33333d');
    c.fillStyle=g;c.beginPath();
    for(var i=0;i<=20;i++){var a=i/20*6.2832;
      var r=50*(0.9+Math.sin(a*5+t*2.2)*0.07);
      var px=Math.cos(a)*r,py=Math.sin(a)*r*1.06;
      if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}
    c.closePath();c.fill();
    c.strokeStyle='rgba(20,20,28,.5)';c.lineWidth=2.4;c.stroke();
    for(var j=0;j<3;j++){c.strokeStyle='rgba(255,255,255,'+(0.16-j*0.04)+')';c.lineWidth=3;
      c.beginPath();c.arc(0,8,12+j*11,t*1.8+j,t*1.8+j+3.6);c.stroke();}
    /* 가면 눈 */
    c.fillStyle='#f4f1e8';c.beginPath();c.ellipse(-17,-14,10,13,0,0,6.283);c.fill();
    c.beginPath();c.ellipse(17,-14,10,13,0,0,6.283);c.fill();
    var lx=clamp2((b.lookX||0)*6,-5,5),ly=clamp2((b.lookY||0)*4,-3,4);
    c.fillStyle=b.enraged?'#d64550':'#1c1c26';
    c.beginPath();c.arc(-17+lx,-12+ly,4.4,0,6.283);c.fill();
    c.beginPath();c.arc(17+lx,-12+ly,4.4,0,6.283);c.fill();
    c.strokeStyle='#1c1c26';c.lineWidth=3;c.lineCap='round';
    c.beginPath();c.moveTo(-27,-30);c.lineTo(-8,-24);c.stroke();
    c.beginPath();c.moveTo(27,-30);c.lineTo(8,-24);c.stroke();
    c.beginPath();c.arc(0,22,13,3.5,5.9);c.stroke();
    /* 왕관 */
    c.fillStyle='#6e6e7a';c.beginPath();
    c.moveTo(-24,-44);c.lineTo(-24,-62);c.lineTo(-12,-50);c.lineTo(0,-66);c.lineTo(12,-50);c.lineTo(24,-62);c.lineTo(24,-44);
    c.closePath();c.fill();c.strokeStyle='#3a3a44';c.lineWidth=1.6;c.stroke();
    c.restore();
    /* 체력바 */
    c.fillStyle='rgba(30,24,20,.55)';rr(c,70,58,250,11,6);c.fill();
    c.fillStyle='#d64550';rr(c,72,60,246*clamp2(b.hp/b.mhp,0,1),7,4);c.fill();
    c.font='800 11px sans-serif';c.textAlign='center';c.fillStyle='#3d2c1e';
    c.fillText('👁 무채색 감시관 — 위장한 채 대시로 등 뒤를 쳐라',195,52);
  }
  function clamp2(v,a,b){return v<a?a:(v>b?b:v);}
  function rr(c,x,y,w,h,r){if(w<0)w=0;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  /* 데모/호환용 별칭 */
  function item(c,x,y,r,t){shard(c,{x:x,y:y},t||0);}
  function foe(c,e,t){guard(c,e,t||0);}
  return{bg:bg,hero:hero,guard:guard,dog:dog,tower:tower,well:well,shard:shard,gate:gate,
    boss:boss,cone:cone,zone:washZone,item:item,foe:foe,COLORS:COLORS};
})();
window.GameSprites=GameSprites;
window.POINT_SPRITES=window.GameSprites;
})();
