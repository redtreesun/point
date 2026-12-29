/* POINT STUDIO — 055 복슬복슬 털 도깨비 ULTRA v4 · 스프라이트 코드 (게임에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,dokkaebi,stove,tree,feeder,furball,poop,wolf,thief,boss}(ctx,...) */
(function(){
  var W=390,H=800;
  var PAL=["#f7fbff","#2654a4","#1b3b6f","#dce8f5","#8fb3d9"];
  function rnd(a,b){return a+Math.random()*(b-a);}
  function clamp(v,a,b){return v<a?a:(v>b?b:v);}

/* ---------- 아트: 청화백자 그루밍 목장 (GameSprites) ---------- */
var KINDS=[
 {n:'불 도깨비',body:'#fff4e8',fur:'#ff9a3d',acc:'#e85d2a',grow:1.0,val:3,mood:1.0,desc:'난로 곁을 좋아해요. 온기 소모 ↓'},
 {n:'물 도깨비',body:'#eef6ff',fur:'#5aa7e8',acc:'#2654a4',grow:1.05,val:3,mood:0.9,desc:'깨끗해서 위생이 덜 떨어져요'},
 {n:'바람 도깨비',body:'#effcf6',fur:'#4fd1a5',acc:'#1d9e7a',grow:1.45,val:3,mood:1.25,desc:'털이 빨리 자라지만 기분이 변덕스러워요'},
 {n:'산 도깨비',body:'#f4fbef',fur:'#7bc96f',acc:'#3d8b37',grow:0.85,val:4,mood:0.7,desc:'튼튼하고 느긋해요. 털값이 좋아요'},
 {n:'쇠 도깨비',body:'#f2f4f8',fur:'#9fb3c8',acc:'#54687e',grow:0.75,val:7,mood:1.1,desc:'은빛 털이 비싸요. 천천히 자라요'},
 {n:'왕 도깨비',body:'#fffbe8',fur:'#f0b93f',acc:'#2654a4',grow:1.2,val:10,mood:0.8,desc:'황금 털의 왕. 얼음왕을 버티면 와요'}
];
var GameSprites=(function(){
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  var SEASON_SKY=[['#bfe3ff','#f7fbff'],['#8fd0ff','#eaf7ff'],['#ffd9a8','#fff3e0'],['#a8c4e8','#eef4ff']];
  function bg(c,t,season,nightK,penLv){
    var sky=SEASON_SKY[season]||SEASON_SKY[0];
    var g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,sky[0]);g.addColorStop(0.42,sky[1]);g.addColorStop(0.43,season===3?'#e8f0fa':'#bfe3b8');
    g.addColorStop(1,season===3?'#d3e2f2':'#8fce8a');
    c.fillStyle=g;c.fillRect(0,0,W,H);
    /* 해/달 */
    var sx=322,sy=92;
    if(nightK<0.6){var sg=c.createRadialGradient(sx,sy,4,sx,sy,74);
      sg.addColorStop(0,'rgba(255,236,170,'+(0.85*(1-nightK))+')');sg.addColorStop(1,'rgba(255,236,170,0)');
      c.fillStyle=sg;c.fillRect(sx-80,sy-80,160,160);
      c.fillStyle='#ffd94d';c.beginPath();c.arc(sx,sy,21,0,6.283);c.fill();}
    if(nightK>0.25){c.globalAlpha=nightK;c.fillStyle='#f4f7ff';c.beginPath();c.arc(sx,sy,17,0,6.283);c.fill();
      c.fillStyle=sky[0];c.beginPath();c.arc(sx+8,sy-5,14,0,6.283);c.fill();
      c.fillStyle='#fff';for(var i=0;i<34;i++){var x=(i*67+19)%W,y=(i*41+13)%300;
        c.globalAlpha=nightK*(0.4+0.6*Math.abs(Math.sin(t*1.7+i)));c.fillRect(x,y,2,2);}
      c.globalAlpha=1;}
    /* 구름 */
    c.fillStyle='rgba(255,255,255,.85)';
    for(var ci=0;ci<3;ci++){var cx=((ci*170+t*(5+ci*2))%(W+150))-75,cy=64+ci*44;
      c.beginPath();c.arc(cx,cy,19,0,6.283);c.arc(cx+22,cy+4,14,0,6.283);c.arc(cx-22,cy+5,13,0,6.283);c.fill();}
    /* 먼 산 + 청화 문양 */
    c.fillStyle=season===3?'#b9cfe8':'#9fd3a8';
    c.beginPath();c.moveTo(0,344);c.lineTo(70,262);c.lineTo(140,344);c.lineTo(215,282);c.lineTo(292,344);
    c.lineTo(348,296);c.lineTo(W,344);c.closePath();c.fill();
    c.strokeStyle='rgba(38,84,164,.35)';c.lineWidth=2;
    c.beginPath();c.arc(70,300,17,0,6.283);c.stroke();c.beginPath();c.arc(215,314,13,0,6.283);c.stroke();
    if(season===3){c.fillStyle='#fff';c.beginPath();c.moveTo(52,282);c.lineTo(70,262);c.lineTo(88,282);
      c.lineTo(76,276);c.lineTo(70,284);c.lineTo(63,276);c.closePath();c.fill();}
    /* 목장 바닥: 자기 타일 + 잔디 */
    c.fillStyle=season===3?'#eef4fc':'#a8dd9a';c.fillRect(0,344,W,H-344);
    c.strokeStyle='rgba(38,84,164,.13)';c.lineWidth=1.5;
    for(var gx=0;gx<=W;gx+=39){c.beginPath();c.moveTo(gx,344);c.lineTo(gx-14,H);c.stroke();}
    for(var gy=368;gy<H;gy+=42){c.beginPath();c.moveTo(0,gy);c.lineTo(W,gy);c.stroke();}
    /* 꽃/풀 장식 */
    for(var fi=0;fi<22;fi++){var fx=(fi*83+29)%W,fy=356+(fi*61)%330;
      if(season===0){c.fillStyle=fi%2?'#ffb7d5':'#fff';c.beginPath();c.arc(fx,fy,3,0,6.283);c.fill();
        c.fillStyle='#ffd94d';c.beginPath();c.arc(fx,fy,1.4,0,6.283);c.fill();}
      else if(season!==3){c.strokeStyle='rgba(61,139,55,.5)';c.lineWidth=1.6;
        c.beginPath();c.moveTo(fx,fy);c.lineTo(fx-3,fy-7);c.moveTo(fx,fy);c.lineTo(fx+3,fy-8);c.stroke();}}
    /* 우리 울타리 */
    fence(c,14,398,W-28,268,penLv);
    /* 계절 파티클 */
    var pn=season===3?46:(season===2?20:(season===0?16:0));
    for(var pi=0;pi<pn;pi++){var px=(pi*97+t*(season===3?26:14))%(W+30)-15;
      var py=(pi*53+t*(season===3?44:26))%(H+20)-10;
      if(season===3){c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.arc(px,py,2.2,0,6.283);c.fill();}
      else{c.save();c.translate(px,py);c.rotate(t*2+pi);
        c.fillStyle=season===2?'rgba(232,130,42,.8)':'rgba(255,183,213,.85)';
        c.beginPath();c.ellipse(0,0,5,3,0,0,6.283);c.fill();c.restore();}}
  }
  function fence(c,x,y,w,h,lv){
    c.save();
    c.fillStyle='rgba(38,84,164,.07)';rr(c,x,y,w,h,22);c.fill();
    var post=lv>=2?'#2654a4':'#8a6238',rail=lv>=2?'#dce8f5':'#b98a52';
    c.strokeStyle=rail;c.lineWidth=7;c.lineCap='round';
    c.beginPath();c.moveTo(x,y+16);c.lineTo(x+w,y+16);c.stroke();
    c.beginPath();c.moveTo(x,y+h-12);c.lineTo(x+w,y+h-12);c.stroke();
    c.fillStyle=post;
    for(var i=0;i<=6;i++){var px=x+i*(w/6);
      rr(c,px-5,y-4,10,44,4);c.fill();rr(c,px-5,y+h-34,10,42,4);c.fill();
      if(lv>=1){c.fillStyle='#f7fbff';c.beginPath();c.arc(px,y+16,3.4,0,6.283);c.fill();c.fillStyle=post;}}
    c.restore();
  }
  function dokkaebi(c,pet,t){
    var K=KINDS[pet.kind],x=pet.x,y=pet.y;
    var bob=Math.sin(t*3.2+pet.seed)*2.4, squash=1+Math.sin(t*3.2+pet.seed)*0.03+(pet.squash||0);
    var R=30+pet.fur*15;
    c.save();c.translate(x,y+bob);
    c.fillStyle='rgba(27,59,111,.18)';c.beginPath();c.ellipse(0,R*0.92,R*0.95,R*0.26,0,0,6.283);c.fill();
    c.scale(2-squash>1.12?1.12:2-squash,squash);
    /* 털 가닥: fur 양만큼 복슬복슬 */
    var strands=Math.floor(10+pet.fur*30);
    c.lineCap='round';
    for(var i=0;i<strands;i++){var a=i/strands*6.283+Math.sin(t*2.4+pet.seed+i)*0.06;
      if(Math.sin(a)>0.86)continue;
      var len=R*(0.32+pet.fur*0.5)*(0.8+0.35*Math.sin(i*2.7+pet.seed));
      c.strokeStyle=i%3?K.fur:K.acc;c.globalAlpha=0.55+pet.fur*0.45;c.lineWidth=3.4+pet.fur*2.6;
      c.beginPath();c.moveTo(Math.cos(a)*R*0.78,Math.sin(a)*R*0.78);
      c.quadraticCurveTo(Math.cos(a+0.16)*R*1.02,Math.sin(a+0.16)*R*1.02,
        Math.cos(a+0.3)* (R*0.78+len),Math.sin(a+0.3)*(R*0.78+len));c.stroke();}
    c.globalAlpha=1;
    /* 자기 몸통 */
    var g=c.createRadialGradient(-R*0.35,-R*0.4,R*0.15,0,0,R*1.05);
    g.addColorStop(0,'#ffffff');g.addColorStop(1,K.body);
    c.fillStyle=g;c.beginPath();c.arc(0,0,R*0.86,0,6.283);c.fill();
    c.strokeStyle=K.acc;c.lineWidth=2.4;c.stroke();
    /* 청화 문양 */
    c.strokeStyle='rgba(38,84,164,.55)';c.lineWidth=2;
    c.beginPath();c.arc(0,R*0.42,R*0.3,0.25,2.9);c.stroke();
    c.beginPath();c.arc(-R*0.52,R*0.12,R*0.14,0,6.283);c.stroke();
    c.beginPath();c.arc(R*0.52,R*0.12,R*0.14,0,6.283);c.stroke();
    /* 종류별 장식 */
    if(pet.kind===0){for(var f=0;f<3;f++){var fx=(f-1)*R*0.34,fh=R*(0.5+0.16*Math.sin(t*9+f*2));
        c.fillStyle=f===1?'#ffb03d':'#e85d2a';c.beginPath();
        c.moveTo(fx-R*0.17,-R*0.72);c.quadraticCurveTo(fx,-R*0.72-fh,fx+R*0.17,-R*0.72);
        c.quadraticCurveTo(fx,-R*0.55,fx-R*0.17,-R*0.72);c.fill();}}
    else if(pet.kind===1){c.fillStyle='#5aa7e8';c.beginPath();
        c.moveTo(0,-R*1.28);c.quadraticCurveTo(R*0.3,-R*0.82,0,-R*0.7);
        c.quadraticCurveTo(-R*0.3,-R*0.82,0,-R*1.28);c.fill();
        c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.arc(-R*0.08,-R*0.88,R*0.07,0,6.283);c.fill();}
    else if(pet.kind===2){c.strokeStyle='#1d9e7a';c.lineWidth=3;
        c.beginPath();c.arc(0,-R*0.95,R*0.24,t*3,t*3+4.4);c.stroke();
        c.beginPath();c.arc(0,-R*0.95,R*0.12,t*3+2,t*3+6);c.stroke();}
    else if(pet.kind===3){c.fillStyle='#3d8b37';
        c.save();c.translate(-R*0.2,-R*0.86);c.rotate(-0.6);c.beginPath();c.ellipse(0,0,R*0.3,R*0.14,0,0,6.283);c.fill();c.restore();
        c.save();c.translate(R*0.2,-R*0.86);c.rotate(0.6);c.beginPath();c.ellipse(0,0,R*0.3,R*0.14,0,0,6.283);c.fill();c.restore();}
    else if(pet.kind===4){c.fillStyle='#54687e';
        c.beginPath();c.moveTo(-R*0.62,-R*0.6);c.lineTo(-R*0.95,-R*1.25);c.lineTo(-R*0.28,-R*0.82);c.closePath();c.fill();
        c.beginPath();c.moveTo(R*0.62,-R*0.6);c.lineTo(R*0.95,-R*1.25);c.lineTo(R*0.28,-R*0.82);c.closePath();c.fill();
        c.fillStyle='#c8d6e4';c.beginPath();c.arc(0,-R*0.8,R*0.13,0,6.283);c.fill();}
    else{c.fillStyle='#f0b93f';c.strokeStyle='#b57f12';c.lineWidth=1.6;
        c.beginPath();c.moveTo(-R*0.5,-R*0.72);c.lineTo(-R*0.5,-R*1.12);c.lineTo(-R*0.24,-R*0.86);
        c.lineTo(0,-R*1.22);c.lineTo(R*0.24,-R*0.86);c.lineTo(R*0.5,-R*1.12);c.lineTo(R*0.5,-R*0.72);
        c.closePath();c.fill();c.stroke();
        c.fillStyle='#2654a4';c.beginPath();c.arc(0,-R*0.84,R*0.1,0,6.283);c.fill();}
    /* 얼굴 */
    var happy=pet.mood>55,sad=pet.mood<30,blink=(Math.sin(t*0.9+pet.seed*7)>0.985);
    c.fillStyle='#1b2a44';
    if(pet.sleep){c.strokeStyle='#1b2a44';c.lineWidth=2.6;c.lineCap='round';
      c.beginPath();c.arc(-R*0.3,-R*0.08,R*0.13,0.15,2.99);c.stroke();
      c.beginPath();c.arc(R*0.3,-R*0.08,R*0.13,0.15,2.99);c.stroke();}
    else if(blink){c.fillRect(-R*0.42,-R*0.14,R*0.24,3);c.fillRect(R*0.18,-R*0.14,R*0.24,3);}
    else{c.beginPath();c.arc(-R*0.3,-R*0.12,R*0.1,0,6.283);c.fill();
      c.beginPath();c.arc(R*0.3,-R*0.12,R*0.1,0,6.283);c.fill();
      c.fillStyle='#fff';c.beginPath();c.arc(-R*0.34,-R*0.17,R*0.035,0,6.283);c.fill();
      c.beginPath();c.arc(R*0.26,-R*0.17,R*0.035,0,6.283);c.fill();}
    c.strokeStyle='#1b2a44';c.lineWidth=2.6;c.lineCap='round';c.beginPath();
    if(pet.sick)c.arc(0,R*0.3,R*0.14,3.4,6.0);
    else if(happy)c.arc(0,R*0.06,R*0.2,0.25,2.89);
    else if(sad)c.arc(0,R*0.32,R*0.15,3.6,5.8);
    else{c.moveTo(-R*0.1,R*0.16);c.lineTo(R*0.1,R*0.16);}
    c.stroke();
    c.fillStyle='rgba(255,150,175,.55)';
    c.beginPath();c.arc(-R*0.55,R*0.12,R*0.13,0,6.283);c.fill();
    c.beginPath();c.arc(R*0.55,R*0.12,R*0.13,0,6.283);c.fill();
    /* 발 */
    c.fillStyle=K.body;c.strokeStyle=K.acc;c.lineWidth=2;
    c.beginPath();c.ellipse(-R*0.42,R*0.86,R*0.24,R*0.13,0,0,6.283);c.fill();c.stroke();
    c.beginPath();c.ellipse(R*0.42,R*0.86,R*0.24,R*0.13,0,0,6.283);c.fill();c.stroke();
    c.restore();
    /* 상태 아이콘 + 털 게이지 */
    var gy=y-R-26+Math.sin(t*3.2+pet.seed)*2.4;
    c.fillStyle='rgba(10,20,45,.45)';rr(c,x-24,gy,48,6,3);c.fill();
    c.fillStyle=pet.fur>0.85?'#f0b93f':'#8fb3d9';rr(c,x-24,gy,48*clamp(pet.fur,0,1),6,3);c.fill();
    c.font='15px sans-serif';c.textAlign='center';
    if(pet.sick)c.fillText('🤒',x+30,gy+6);
    else if(pet.hunger<25)c.fillText('🍽️',x+30,gy+6);
    else if(pet.mood<28)c.fillText('💢',x+30,gy+6);
    else if(pet.fur>0.92)c.fillText('✨',x+30,gy+6);
    if(pet.sleep){c.fillStyle='rgba(27,59,111,.8)';c.font='800 13px sans-serif';
      c.fillText('Z',x+R*0.7,gy-4-Math.sin(t*2+pet.seed)*3);}
  }
  function stove(c,x,y,warmth,t,lv){
    c.save();c.translate(x,y);
    c.fillStyle='rgba(27,59,111,.2)';c.beginPath();c.ellipse(0,34,44,10,0,0,6.283);c.fill();
    c.fillStyle='#3c4a63';rr(c,-34,-6,68,42,9);c.fill();
    c.strokeStyle='#8fb3d9';c.lineWidth=2;rr(c,-34,-6,68,42,9);c.stroke();
    c.fillStyle='#54687e';c.fillRect(-9,-52,18,48);
    c.strokeStyle='rgba(247,251,255,.6)';c.beginPath();c.arc(0,-34,6,0,6.283);c.stroke();
    /* 불꽃 */
    var k=clamp(warmth/100,0,1),fh=8+k*26;
    var fg=c.createRadialGradient(0,22,2,0,16,40);
    fg.addColorStop(0,'rgba(255,190,80,'+(0.25+k*0.6)+')');fg.addColorStop(1,'rgba(255,120,40,0)');
    c.fillStyle=fg;c.fillRect(-46,-26,92,72);
    c.fillStyle='#2a1608';rr(c,-22,0,44,30,7);c.fill();
    for(var i=0;i<3;i++){var fx=(i-1)*12,h=fh*(0.75+0.3*Math.sin(t*11+i*2.1));
      c.fillStyle=i===1?'#ffd94d':'#ff8a3d';c.beginPath();
      c.moveTo(fx-8,28);c.quadraticCurveTo(fx+Math.sin(t*13+i)*3,28-h,fx+8,28);
      c.quadraticCurveTo(fx,20,fx-8,28);c.fill();}
    c.fillStyle='#6b4423';rr(c,-16,24,32,7,3);c.fill();
    /* 연기 */
    c.fillStyle='rgba(255,255,255,.5)';
    for(var s=0;s<3;s++){var sy=-58-((t*22+s*17)%46),sx=Math.sin(t*1.6+s*2)*6+s*3;
      c.globalAlpha=0.4*(1-((t*22+s*17)%46)/46);
      c.beginPath();c.arc(sx,sy,5+((t*22+s*17)%46)*0.14,0,6.283);c.fill();}
    c.globalAlpha=1;
    if(lv>=1){c.fillStyle='#f0b93f';c.font='12px sans-serif';c.textAlign='center';c.fillText('★'.repeat(Math.min(3,lv)),0,50);}
    c.restore();
  }
  function tree(c,x,y,t,season,shake){
    c.save();c.translate(x+(shake?rnd(-2,2):0),y);
    c.fillStyle='rgba(27,59,111,.18)';c.beginPath();c.ellipse(0,36,34,8,0,0,6.283);c.fill();
    c.fillStyle='#6b4423';rr(c,-7,-16,14,52,5);c.fill();
    var cols=season===3?['#dce8f5','#c4d8f0','#eef4fc']:(season===2?['#e8822a','#f0a03d','#d96a1f']:['#3d8b37','#57b34c','#2f7030']);
    for(var i=0;i<5;i++){var a=i/5*6.283+0.4,cx=Math.cos(a)*24,cy=-44+Math.sin(a)*16;
      c.fillStyle=cols[i%3];c.beginPath();c.arc(cx,cy,25,0,6.283);c.fill();}
    c.fillStyle=cols[1];c.beginPath();c.arc(0,-52,28,0,6.283);c.fill();
    if(season===0){c.fillStyle='#ffb7d5';for(var j=0;j<7;j++){c.beginPath();
      c.arc((j*37)%56-28,-70+(j*23)%44,3.4,0,6.283);c.fill();}}
    c.font='15px sans-serif';c.textAlign='center';c.fillText('🪓',24,26);
    c.restore();
  }
  function feeder(c,x,y,lv){
    c.save();c.translate(x,y);
    c.fillStyle='rgba(27,59,111,.18)';c.beginPath();c.ellipse(0,16,36,8,0,0,6.283);c.fill();
    c.fillStyle='#2654a4';c.beginPath();c.moveTo(-32,-4);c.lineTo(32,-4);c.lineTo(22,15);c.lineTo(-22,15);c.closePath();c.fill();
    c.fillStyle='#dce8f5';c.beginPath();c.ellipse(0,-4,32,8,0,0,6.283);c.fill();
    c.fillStyle='#c98d4b';c.beginPath();c.ellipse(0,-6,24,6,0,0,6.283);c.fill();
    c.fillStyle='#a86f2e';for(var i=0;i<6;i++){c.beginPath();c.arc(-16+i*6.4,-7+(i%2)*3,2.6,0,6.283);c.fill();}
    if(lv>=1){c.fillStyle='#8fb3d9';rr(c,-12,-40,24,30,5);c.fill();
      c.fillStyle='#f7fbff';c.font='13px sans-serif';c.textAlign='center';c.fillText('🥣',0,-19);}
    c.restore();
  }
  function furball(c,x,y,r,gold){
    c.save();c.translate(x,y);
    c.fillStyle=gold?'#ffd94d':'#ffffff';
    for(var i=0;i<6;i++){var a=i/6*6.283;c.beginPath();c.arc(Math.cos(a)*r*0.52,Math.sin(a)*r*0.52,r*0.58,0,6.283);c.fill();}
    c.beginPath();c.arc(0,0,r*0.66,0,6.283);c.fill();
    c.strokeStyle=gold?'#b57f12':'rgba(38,84,164,.5)';c.lineWidth=1.6;
    c.beginPath();c.arc(0,0,r*0.4,0.4,3.6);c.stroke();
    if(gold){c.fillStyle='#fff3b0';c.font='10px sans-serif';c.textAlign='center';c.fillText('✦',r*0.5,-r*0.6);}
    c.restore();
  }
  function poop(c,x,y,t){
    c.save();c.translate(x,y);
    c.fillStyle='rgba(27,59,111,.15)';c.beginPath();c.ellipse(0,9,15,4.5,0,0,6.283);c.fill();
    c.fillStyle='#8a6238';
    c.beginPath();c.ellipse(0,5,14,8,0,0,6.283);c.fill();
    c.beginPath();c.ellipse(0,-2,10,7,0,0,6.283);c.fill();
    c.beginPath();c.ellipse(0,-8,6,5,0,0,6.283);c.fill();
    c.fillStyle='#6b4423';c.beginPath();c.arc(0,-13,3,0,6.283);c.fill();
    c.strokeStyle='rgba(90,120,60,.75)';c.lineWidth=1.8;c.lineCap='round';
    for(var i=0;i<2;i++){var wx=(i?6:-6)+Math.sin(t*3+i*2)*2;
      c.beginPath();c.moveTo(wx,-16);c.quadraticCurveTo(wx+4,-23,wx,-30);c.stroke();}
    c.restore();
  }
  function wolf(c,w,t){
    c.save();c.translate(w.x,w.y);c.scale(w.dir,1);
    var run=Math.sin(t*14+w.seed)*4;
    c.fillStyle='rgba(10,16,36,.3)';c.beginPath();c.ellipse(0,22,34,7,0,0,6.283);c.fill();
    c.strokeStyle='#39445c';c.lineWidth=6;c.lineCap='round';
    c.beginPath();c.moveTo(-16,12);c.lineTo(-20+run,26);c.moveTo(14,12);c.lineTo(18-run,26);c.stroke();
    c.fillStyle='#4a5875';c.beginPath();c.ellipse(0,0,34,19,0,0,6.283);c.fill();
    c.strokeStyle='#39445c';c.lineWidth=7;
    c.beginPath();c.moveTo(-32,-4);c.quadraticCurveTo(-48,-14+Math.sin(t*6+w.seed)*3,-54,-2);c.stroke();
    c.fillStyle='#55688c';c.beginPath();c.arc(32,-12,15,0,6.283);c.fill();
    c.beginPath();c.moveTo(40,-8);c.lineTo(58,-2);c.lineTo(40,4);c.closePath();c.fill();
    c.beginPath();c.moveTo(24,-24);c.lineTo(28,-38);c.lineTo(36,-25);c.closePath();c.fill();
    c.fillStyle='#ff5a6e';c.beginPath();c.arc(36,-14,3,0,6.283);c.fill();
    c.fillStyle='#fff';c.beginPath();c.moveTo(50,1);c.lineTo(53,7);c.lineTo(56,1);c.closePath();c.fill();
    c.restore();
    if(w.hp<w.mhp){c.fillStyle='rgba(0,0,0,.45)';rr(c,w.x-22,w.y-46,44,6,3);c.fill();
      c.fillStyle='#ff5a6e';rr(c,w.x-22,w.y-46,44*clamp(w.hp/w.mhp,0,1),6,3);c.fill();}
  }
  function thief(c,th,t){
    c.save();c.translate(th.x,th.y+Math.abs(Math.sin(t*12))* -5);c.scale(th.dir,1);
    c.fillStyle='rgba(10,16,36,.3)';c.beginPath();c.ellipse(0,26,22,6,0,0,6.283);c.fill();
    c.fillStyle='#2c3550';c.beginPath();c.ellipse(0,4,19,22,0,0,6.283);c.fill();
    c.fillStyle='#f2d5b8';c.beginPath();c.arc(4,-16,13,0,6.283);c.fill();
    c.fillStyle='#1b2440';c.fillRect(-10,-24,28,9);
    c.fillStyle='#fff';c.beginPath();c.arc(0,-19,3,0,6.283);c.arc(10,-19,3,0,6.283);c.fill();
    c.fillStyle='#111';c.beginPath();c.arc(1,-19,1.5,0,6.283);c.arc(11,-19,1.5,0,6.283);c.fill();
    /* 털 자루 */
    c.fillStyle='#c98d4b';c.beginPath();c.ellipse(-20,-2,14,17,0.3,0,6.283);c.fill();
    furball(c,-20,-16,9,false);
    c.restore();
    c.font='14px sans-serif';c.textAlign='center';c.fillText('💨',th.x-th.dir*26,th.y+16);
  }
  function boss(c,t,scale){ /* 얼음왕 실루엣 (데모/호환용) */
    c.save();c.translate(W/2,300);c.scale(scale||1,scale||1);
    var g=c.createRadialGradient(-20,-30,10,0,0,86);
    g.addColorStop(0,'#ffffff');g.addColorStop(1,'#a8c4e8');
    c.fillStyle=g;c.beginPath();c.arc(0,0,78,0,6.283);c.fill();
    c.strokeStyle='#2654a4';c.lineWidth=3;c.stroke();
    c.fillStyle='#bfe3ff';
    for(var i=0;i<5;i++){var a=-2.5+i*0.55;
      c.beginPath();c.moveTo(Math.cos(a)*66,Math.sin(a)*66);
      c.lineTo(Math.cos(a)*112,Math.sin(a)*112);c.lineTo(Math.cos(a+0.3)*66,Math.sin(a+0.3)*66);
      c.closePath();c.fill();}
    c.fillStyle='#1b3b6f';c.beginPath();c.arc(-26,-12,7,0,6.283);c.arc(26,-12,7,0,6.283);c.fill();
    c.strokeStyle='#1b3b6f';c.lineWidth=4;c.beginPath();c.arc(0,34,22,3.5,5.9);c.stroke();
    c.restore();
  }
  return{bg:bg,dokkaebi:dokkaebi,stove:stove,tree:tree,feeder:feeder,furball:furball,
         poop:poop,wolf:wolf,thief:thief,boss:boss,fence:fence,KINDS:KINDS};
})();
window.GameSprites=GameSprites;

  window.POINT_SPRITES=window.GameSprites;
})();
