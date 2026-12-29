/* POINT STUDIO — 057 컵 탑 수호자 v4.0 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="057-cup-stack-sprites.js"></script>
   → window.GameSprites.{bg,shelf,cup,guardian,crane,enemy,boss,plate,shot,coin}(ctx, ...)
   좌표계: 390×800, 탑 중심 CX=195, 선반 BASE_Y=648 */
(function(){
  var W=390,H=800,CX=195,BASE_Y=648;
  var PAL=['#fff7e6','#f4a259','#5b8e7d','#f7d6a0','#bc4b51'];
  function clamp(v,a,b){return v<a?a:(v>b?b:v);}
  function rnd(a,b){return a+Math.random()*(b-a);}
/* ---------- 아트: GameSprites (크레용 질감 절차 드로잉) ---------- */
var GameSprites=(function(){
  function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
  function crayon(c,x,y,w,h,seed){c.save();c.globalAlpha=.16;c.strokeStyle='#fff';c.lineWidth=2;for(var i=0;i<4;i++){var yy=y+3+((seed*7+i*11)%Math.max(4,h-5));c.beginPath();c.moveTo(x+3,yy);c.lineTo(x+w-3,yy+((seed+i)%3)-1);c.stroke();}c.restore();}
  var CUPCOL=[['#fdf3df','#f4a259'],['#bfe3f2','#5b9ec4'],['#fff','#bc4b51'],['#e8a06a','#a85a2e'],['#e8ecf2','#9aa7b8'],['#3b2d6b','#ffd166']];
  function bg(c,t,stage){
    var skies=[['#fff3d6','#ffe0ae'],['#dff0ff','#ffe9c4'],['#e6f6e9','#fdf0c0'],['#ffe3c2','#ffc9a3'],['#2c2450','#6b4a7a']];
    var sk=skies[clamp((stage||1)-1,0,4)],g=c.createLinearGradient(0,0,0,H);
    g.addColorStop(0,sk[0]);g.addColorStop(0.7,sk[1]);g.addColorStop(1,PAL[3]);c.fillStyle=g;c.fillRect(0,0,W,H);
    /* 창문 */
    c.save();rr(c,232,66,128,168,14);c.clip();
    var wg=c.createLinearGradient(0,66,0,234);wg.addColorStop(0,stage>=5?'#1c1838':'#a8dcff');wg.addColorStop(1,stage>=5?'#4a3566':'#fff2c8');c.fillStyle=wg;c.fillRect(232,66,128,168);
    if(stage>=5){c.fillStyle='#ffeeb0';c.beginPath();c.arc(322,104,20,0,6.283);c.fill();c.fillStyle='#241d45';c.beginPath();c.arc(312,98,17,0,6.283);c.fill();
      c.fillStyle='#fff';for(var i=0;i<16;i++)c.fillRect(240+(i*53)%112,76+(i*37)%140,2,2);}
    else{c.fillStyle='rgba(255,214,90,.95)';c.beginPath();c.arc(322,106,24+Math.sin(t*2)*2,0,6.283);c.fill();
      c.fillStyle='rgba(255,255,255,.85)';[[262,150],[300,128],[338,168]].forEach(function(p,j){var xx=p[0]+Math.sin(t*.4+j)*7;c.beginPath();c.ellipse(xx,p[1],24,10,0,0,6.283);c.ellipse(xx+16,p[1]+3,17,8,0,0,6.283);c.fill();});}
    c.restore();c.strokeStyle='#a8733f';c.lineWidth=7;rr(c,232,66,128,168,14);c.stroke();
    c.lineWidth=4;c.beginPath();c.moveTo(296,66);c.lineTo(296,234);c.moveTo(232,150);c.lineTo(360,150);c.stroke();
    /* 벽 선반 + 병들 */
    c.fillStyle='#b9834e';c.fillRect(14,196,150,9);c.fillStyle='#96683a';c.fillRect(14,205,150,4);
    var jars=[['#f4a259',34,44],['#5b8e7d',66,56],['#bc4b51',100,38],['#7ab5d6',128,50]];
    jars.forEach(function(j,i){c.fillStyle=j[0];rr(c,j[1]-13,196-j[2],26,j[2],7);c.fill();c.fillStyle='rgba(255,255,255,.4)';rr(c,j[1]-9,200-j[2],7,j[2]-10,3);c.fill();c.fillStyle='#7a4d22';c.fillRect(j[1]-10,190-j[2],20,7);});
    /* 걸린 국자·머그 */
    c.strokeStyle='rgba(120,80,40,.55)';c.lineWidth=3;
    [40,86,132].forEach(function(x,i){c.beginPath();c.moveTo(x,262);c.lineTo(x,282);c.stroke();c.fillStyle=['#5b8e7d','#f4a259','#bc4b51'][i];rr(c,x-13,282,26,24,5);c.fill();c.beginPath();c.arc(x+17,294,7,-1.2,1.2);c.strokeStyle=['#5b8e7d','#f4a259','#bc4b51'][i];c.stroke();c.strokeStyle='rgba(120,80,40,.55)';});
    /* 타일 벽 */
    c.strokeStyle='rgba(180,140,90,.20)';c.lineWidth=2;
    for(var y=330;y<640;y+=46){c.beginPath();c.moveTo(0,y);c.lineTo(W,y);c.stroke();}
    for(var x=24;x<W;x+=52){c.beginPath();c.moveTo(x,330);c.lineTo(x,640);c.stroke();}
    /* 둥둥 먼지 */
    c.fillStyle='rgba(255,255,255,.5)';
    for(var j=0;j<22;j++){var dx=(j*71+13+Math.sin(t*.7+j)*9)%W,dy=90+((j*113+t*11)%520);c.beginPath();c.arc(dx,dy,1.8,0,6.283);c.fill();}
  }
  function shelf(c,t){
    c.fillStyle='#c98d4e';c.fillRect(0,BASE_Y,W,H-BASE_Y);
    c.fillStyle='#e0aa63';c.fillRect(0,BASE_Y,W,14);
    c.strokeStyle='rgba(122,77,34,.5)';c.lineWidth=3;c.beginPath();c.moveTo(0,BASE_Y+14);c.lineTo(W,BASE_Y+14);c.stroke();
    c.strokeStyle='rgba(150,104,58,.45)';c.lineWidth=2;
    for(var i=0;i<6;i++){c.beginPath();c.moveTo(0,BASE_Y+34+i*22);c.bezierCurveTo(120,BASE_Y+28+i*22,270,BASE_Y+40+i*22,W,BASE_Y+32+i*22);c.stroke();}
    /* 쟁반 */
    c.fillStyle='#8a5a2e';c.beginPath();c.ellipse(CX,BASE_Y+6,86,13,0,0,6.283);c.fill();
    c.fillStyle='#d9a55c';c.beginPath();c.ellipse(CX,BASE_Y+2,82,11,0,0,6.283);c.fill();
    c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.ellipse(CX-24,BASE_Y-1,34,4,0,0,6.283);c.fill();
  }
  function cup(c,x,y,w,h,type,opt){
    opt=opt||{};var col=CUPCOL[clamp(type||0,0,5)];
    c.save();c.translate(x,y);if(opt.rot)c.rotate(opt.rot);
    var tw=w/2,bw=w*0.36;
    c.beginPath();c.moveTo(-tw,-h);c.lineTo(tw,-h);c.lineTo(bw,0);c.lineTo(-bw,0);c.closePath();
    var g=c.createLinearGradient(-tw,0,tw,0);g.addColorStop(0,col[0]);g.addColorStop(0.55,col[0]);g.addColorStop(1,col[1]);
    c.fillStyle=opt.flash>0?'#ffffff':g;c.fill();
    c.save();c.clip();crayon(c,-tw,-h,w,h,(type||0)*13+((x|0)%17));
    /* 무늬 */
    c.fillStyle=col[1];
    if(type===0){c.fillRect(-tw,-h*0.62,w,h*0.2);}
    else if(type===1){c.globalAlpha=.5;c.fillRect(-tw,-h*0.4,w,4);c.globalAlpha=1;}
    else if(type===2){for(var i=-2;i<=2;i++){c.beginPath();c.arc(i*w*0.17,-h*0.45,3.4,0,6.283);c.fill();}}
    else if(type===3){c.fillRect(-tw,-h*0.78,w,4);c.fillRect(-tw,-h*0.3,w,4);}
    else if(type===4){c.beginPath();c.moveTo(0,-h*0.72);c.lineTo(w*0.13,-h*0.3);c.lineTo(-w*0.13,-h*0.3);c.closePath();c.fill();}
    else if(type===5){c.save();c.translate(0,-h*0.48);c.rotate(t0(c)*0);star(c,0,0,Math.min(11,h*0.3),col[1]);c.restore();
      c.fillStyle='#fff';c.beginPath();c.arc(-w*0.28,-h*0.7,2,0,6.283);c.arc(w*0.3,-h*0.25,2,0,6.283);c.fill();}
    c.restore();
    c.strokeStyle='rgba(74,44,16,.55)';c.lineWidth=2.4;c.beginPath();c.moveTo(-tw,-h);c.lineTo(tw,-h);c.lineTo(bw,0);c.lineTo(-bw,0);c.closePath();c.stroke();
    /* 테두리 + 차 수면 */
    c.fillStyle=col[1];c.beginPath();c.ellipse(0,-h,tw,5.5,0,0,6.283);c.fill();
    c.fillStyle=type===5?'#8a6bff':'#b5651d';c.beginPath();c.ellipse(0,-h,tw-4,4,0,0,6.283);c.fill();
    c.fillStyle='rgba(255,255,255,.55)';c.beginPath();c.ellipse(-tw*0.35,-h-0.5,tw*0.3,1.8,0,0,6.283);c.fill();
    /* 손잡이 */
    if(type>=2){c.strokeStyle=col[1];c.lineWidth=5;c.beginPath();c.arc(tw+2,-h*0.52,h*0.3,-1.25,1.25);c.stroke();}
    if(opt.face){c.fillStyle='#3a2410';c.beginPath();c.arc(-w*0.15,-h*0.5,2.6,0,6.283);c.arc(w*0.15,-h*0.5,2.6,0,6.283);c.fill();
      c.strokeStyle='#3a2410';c.lineWidth=2;c.beginPath();c.arc(0,-h*0.42,5,0.15,Math.PI-0.15);c.stroke();
      c.fillStyle='rgba(255,130,130,.65)';c.beginPath();c.arc(-w*0.27,-h*0.4,4,0,6.283);c.arc(w*0.27,-h*0.4,4,0,6.283);c.fill();}
    if(opt.crack){c.strokeStyle='rgba(40,20,5,.8)';c.lineWidth=1.8;c.beginPath();c.moveTo(-6,-h+2);c.lineTo(1,-h*0.6);c.lineTo(-4,-h*0.35);c.lineTo(3,-4);c.stroke();}
    c.restore();
  }
  function t0(){return 0;}
  function star(c,x,y,r,col){c.fillStyle=col;c.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rad=i%2?r*0.45:r;var px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.fill();}
  function guardian(c,x,y,aim,t,fireT,tier){
    c.save();c.translate(x,y);
    var bob=Math.sin(t*3.2)*2;c.translate(0,bob);
    /* 스카프 */
    c.fillStyle='#bc4b51';c.beginPath();c.moveTo(-13,-16);c.quadraticCurveTo(-30,-8+Math.sin(t*5)*3,-34,6);c.lineTo(-16,2);c.closePath();c.fill();
    /* 몸통 컵 */
    cup(c,0,0,46,38,5,{face:true});
    /* 모자 */
    c.fillStyle='#5b8e7d';c.beginPath();c.ellipse(0,-38,17,6,0,0,6.283);c.fill();rr(c,-12,-52,24,15,6);c.fill();
    star(c,0,-45,6,'#ffd166');
    /* 찻주전자 대포 (조준 방향) */
    c.save();c.translate(10,-24);c.rotate(aim);
    var rec=fireT>0?fireT*26:0;c.translate(-rec,0);
    c.fillStyle='#f4a259';c.beginPath();c.ellipse(4,0,15,12,0,0,6.283);c.fill();
    c.fillStyle='#d97c33';c.beginPath();c.moveTo(14,-4);c.lineTo(34,-8);c.lineTo(36,-1);c.lineTo(15,4);c.closePath();c.fill();
    c.fillStyle='#7a4d22';c.beginPath();c.arc(36,-4.5,4.4,0,6.283);c.fill();
    c.strokeStyle='#a85a1e';c.lineWidth=4;c.beginPath();c.arc(-4,-9,8,Math.PI,0);c.stroke();
    if(tier>=2){c.fillStyle='#ffd166';star(c,4,0,6,'#ffd166');}
    if(fireT>0.12){c.fillStyle='rgba(255,209,102,.9)';star(c,44,-5,11,'#ffd166');}
    c.restore();
    c.restore();
  }
  function crane(c,x,y,type,t){
    c.strokeStyle='rgba(90,58,28,.75)';c.lineWidth=3;
    c.beginPath();c.moveTo(CX,52);c.lineTo(x,y-34);c.stroke();
    c.fillStyle='#7a4d22';c.beginPath();c.arc(CX,52,7,0,6.283);c.fill();
    c.fillStyle='#a8733f';rr(c,CX-42,38,84,13,6);c.fill();
    c.strokeStyle='#5e3c17';c.lineWidth=2.4;c.beginPath();c.moveTo(x-16,y-34);c.lineTo(x-20,y-8);c.moveTo(x+16,y-34);c.lineTo(x+20,y-8);c.stroke();
    cup(c,x,y+16,58,34,type,{face:true,rot:Math.sin(t*2.2)*0.05});
  }
  function eyes(c,x,y,dx,r,angry){c.fillStyle='#fff';c.beginPath();c.arc(x-dx,y,r,0,6.283);c.arc(x+dx,y,r,0,6.283);c.fill();
    c.fillStyle='#221408';c.beginPath();c.arc(x-dx+1,y+1,r*0.45,0,6.283);c.arc(x+dx+1,y+1,r*0.45,0,6.283);c.fill();
    if(angry){c.strokeStyle='#221408';c.lineWidth=2.6;c.beginPath();c.moveTo(x-dx-r,y-r-3);c.lineTo(x-dx+r*0.6,y-r+2);c.moveTo(x+dx+r,y-r-3);c.lineTo(x+dx-r*0.6,y-r+2);c.stroke();}}
  function enemy(c,e,t){
    var x=e.x,y=e.y,dir=e.dir||1,flash=e.flash>0;
    c.save();c.translate(x,y);c.scale(dir,1);
    var wob=Math.sin(t*9+e.seed)*2;
    if(e.kind==='dust'){
      c.fillStyle=flash?'#fff':'#9b8ea6';
      for(var i=0;i<7;i++){var a=i/7*6.283;c.beginPath();c.arc(Math.cos(a)*15,Math.sin(a)*11-16+wob*0.4,13,0,6.283);c.fill();}
      c.beginPath();c.arc(0,-16,20,0,6.283);c.fill();
      c.strokeStyle='rgba(70,58,84,.6)';c.lineWidth=2;for(var j=0;j<5;j++){c.beginPath();c.arc(-12+j*6,-24+((j*7)%9),5,0,4);c.stroke();}
      eyes(c,3,-18,8,5.5,true);
      c.strokeStyle='#4a3d55';c.lineWidth=3;c.beginPath();c.moveTo(-9,-1);c.lineTo(-13,4);c.moveTo(10,-1);c.lineTo(15,4);c.stroke();
    }else if(e.kind==='spoon'){
      c.save();c.rotate(-0.25+wob*0.02);
      c.fillStyle=flash?'#fff':'#cfd8e2';c.beginPath();c.ellipse(0,-44,17,23,0,0,6.283);c.fill();
      c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(-5,-52,7,12,-0.4,0,6.283);c.fill();
      rr(c,-4,-24,8,34,4);c.fillStyle=flash?'#fff':'#aeb9c6';c.fill();c.restore();
      c.fillStyle='#bc4b51';c.beginPath();c.moveTo(-15,-58);c.lineTo(15,-58);c.lineTo(10,-48);c.lineTo(-10,-48);c.closePath();c.fill();
      eyes(c,2,-44,7,5,true);
      c.fillStyle='#ffd166';c.beginPath();c.arc(18,-14+wob,8,0,6.283);c.fill();c.fillStyle='#c98d1e';c.font='900 10px sans-serif';c.textAlign='center';c.fillText('¢',18,-10+wob);
      c.strokeStyle='#5a6672';c.lineWidth=3.4;var lp=Math.sin(t*16+e.seed)*9;
      c.beginPath();c.moveTo(-3,8);c.lineTo(-8+lp,20);c.moveTo(4,8);c.lineTo(9-lp,20);c.stroke();
    }else if(e.kind==='bubble'){
      var r=24+Math.sin(t*5+e.seed)*2;
      var g=c.createRadialGradient(-8,-34,4,0,-24,r);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(0.45,'rgba(168,220,255,.35)');g.addColorStop(1,'rgba(120,180,255,.55)');
      c.fillStyle=flash?'#fff':g;c.beginPath();c.arc(0,-24,r,0,6.283);c.fill();
      c.strokeStyle='rgba(90,150,220,.8)';c.lineWidth=2.4;c.stroke();
      c.strokeStyle='rgba(255,150,200,.75)';c.beginPath();c.arc(0,-24,r-5,2.4,4.1);c.stroke();
      c.fillStyle='rgba(255,255,255,.9)';c.beginPath();c.ellipse(-9,-36,7,4,-0.6,0,6.283);c.fill();
      eyes(c,2,-26,8,5.5,false);
      c.strokeStyle='#3a6ea8';c.lineWidth=2.2;c.beginPath();c.arc(2,-16,5,0,6.283);c.stroke();
    }else if(e.kind==='ice'){
      c.fillStyle=flash?'#fff':'#a8dcf2';
      c.beginPath();c.moveTo(-24,8);c.lineTo(-19,-34);c.lineTo(-6,-52);c.lineTo(9,-44);c.lineTo(23,-26);c.lineTo(20,8);c.closePath();c.fill();
      c.fillStyle='rgba(255,255,255,.65)';c.beginPath();c.moveTo(-19,-34);c.lineTo(-6,-52);c.lineTo(0,-18);c.lineTo(-12,4);c.closePath();c.fill();
      c.strokeStyle='rgba(70,140,190,.8)';c.lineWidth=2.6;c.beginPath();c.moveTo(-24,8);c.lineTo(-19,-34);c.lineTo(-6,-52);c.lineTo(9,-44);c.lineTo(23,-26);c.lineTo(20,8);c.closePath();c.stroke();
      c.beginPath();c.moveTo(-6,-52);c.lineTo(0,-18);c.lineTo(20,8);c.moveTo(0,-18);c.lineTo(-24,8);c.stroke();
      eyes(c,2,-28,8,5.5,true);
      c.fillStyle='#dff4ff';c.beginPath();c.moveTo(-14,-54);c.lineTo(-9,-68);c.lineTo(-4,-54);c.closePath();c.moveTo(4,-50);c.lineTo(10,-63);c.lineTo(15,-47);c.closePath();c.fill();
    }else if(e.kind==='cat'){
      var tele=e.state==='tele';
      c.fillStyle=flash?'#fff':'#f2a65a';
      c.beginPath();c.ellipse(-6,-20,30,21,0,0,6.283);c.fill();
      c.beginPath();c.arc(20,-36,19,0,6.283);c.fill();
      c.beginPath();c.moveTo(7,-50);c.lineTo(10,-68);c.lineTo(20,-54);c.closePath();c.moveTo(26,-54);c.lineTo(36,-68);c.lineTo(38,-49);c.closePath();c.fill();
      c.fillStyle='#ffb3b3';c.beginPath();c.moveTo(11,-54);c.lineTo(12,-63);c.lineTo(17,-55);c.closePath();c.moveTo(30,-55);c.lineTo(35,-63);c.lineTo(36,-52);c.closePath();c.fill();
      c.strokeStyle='#d97c33';c.lineWidth=4;[-16,-4,8].forEach(function(sx){c.beginPath();c.moveTo(sx,-38);c.lineTo(sx+3,-24);c.stroke();});
      c.strokeStyle=flash?'#fff':'#f2a65a';c.lineWidth=9;c.lineCap='round';
      c.beginPath();c.moveTo(-32,-26);c.quadraticCurveTo(-52,-40+Math.sin(t*4+e.seed)*6,-46,-60);c.stroke();
      var pawX=tele?34+Math.sin(t*30)*3:30,pawY=tele?-58:-12;
      c.beginPath();c.moveTo(16,-18);c.quadraticCurveTo(30,-30,pawX,pawY);c.stroke();
      c.fillStyle='#ffd9c2';c.beginPath();c.arc(pawX,pawY,11,0,6.283);c.fill();
      c.fillStyle='#ff9db0';[[-6,-3],[0,-6],[6,-3]].forEach(function(p){c.beginPath();c.arc(pawX+p[0],pawY+p[1],3,0,6.283);c.fill();});
      eyes(c,22,-38,7,5,tele);
      c.strokeStyle='#8a4d16';c.lineWidth=2;c.beginPath();c.moveTo(30,-30);c.lineTo(44,-33);c.moveTo(30,-27);c.lineTo(44,-25);c.stroke();
      c.fillStyle='#ff9db0';c.beginPath();c.arc(34,-32,3,0,6.283);c.fill();
      if(tele){c.fillStyle='#bc4b51';c.font='900 22px sans-serif';c.textAlign='center';c.fillText('!',20,-78+Math.sin(t*14)*3);}
    }else if(e.kind==='mouse'){
      c.fillStyle=flash?'#fff':'#8d99ae';
      c.beginPath();c.ellipse(0,-15,24,15,0,0,6.283);c.fill();
      c.beginPath();c.moveTo(18,-22);c.lineTo(38,-14);c.lineTo(18,-7);c.closePath();c.fill();
      c.beginPath();c.arc(8,-29,10,0,6.283);c.fill();c.fillStyle='#ffb3c2';c.beginPath();c.arc(8,-29,5.5,0,6.283);c.fill();
      c.strokeStyle='#e8a2b4';c.lineWidth=3.4;c.beginPath();c.moveTo(-22,-12);c.quadraticCurveTo(-40,-8,-46,-20+Math.sin(t*8+e.seed)*4);c.stroke();
      eyes(c,16,-18,0.1,4.6,true);
      c.fillStyle='#ff9db0';c.beginPath();c.arc(37,-14,3.4,0,6.283);c.fill();
      /* 폭죽 */
      c.save();c.translate(-6,-36);c.rotate(-0.5);
      c.fillStyle='#bc4b51';rr(c,-7,-16,14,26,3);c.fill();c.fillStyle='#ffd166';c.fillRect(-7,-6,14,5);
      c.strokeStyle='#7a4d22';c.lineWidth=2;c.beginPath();c.moveTo(0,-16);c.quadraticCurveTo(6,-24,12,-24);c.stroke();
      var sp=0.6+Math.random()*0.7;star(c,14,-24,7*sp,'#ffd166');star(c,14,-24,4*sp,'#fff3b0');
      c.restore();
      c.strokeStyle='#5a6672';c.lineWidth=3;var lp2=Math.sin(t*18+e.seed)*8;
      c.beginPath();c.moveTo(-8,-2);c.lineTo(-12+lp2,7);c.moveTo(10,-2);c.lineTo(14-lp2,7);c.stroke();
      if(e.state==='fuse'){c.fillStyle='#bc4b51';c.font='900 20px sans-serif';c.textAlign='center';c.fillText('💥',0,-66+Math.sin(t*16)*3);}
    }
    c.restore();
    /* 체력바 */
    if(e.hp<e.mhp){var bw=e.kind==='cat'||e.kind==='ice'?52:42,by=e.y-(e.kind==='bubble'?58:76);
      c.fillStyle='rgba(60,30,5,.55)';rr(c,e.x-bw/2,by,bw,6,3);c.fill();
      c.fillStyle=e.hp/e.mhp>0.35?'#7fc97f':'#ff6b5e';rr(c,e.x-bw/2+1,by+1,(bw-2)*clamp(e.hp/e.mhp,0,1),4,2);c.fill();}
  }
  function boss(c,b,t){
    c.save();c.translate(b.x,b.y+Math.sin(t*2.1)*6);
    if(b.state==='teleCharge')c.translate(rnd(-3,3),0);
    var flash=b.flash>0;
    /* 다리 */
    c.strokeStyle='#5e3c17';c.lineWidth=9;c.lineCap='round';
    c.beginPath();c.moveTo(-26,44);c.lineTo(-34,72);c.moveTo(26,44);c.lineTo(34,72);c.stroke();
    /* 몸통 주전자 */
    var g=c.createRadialGradient(-22,-24,12,0,0,78);g.addColorStop(0,flash?'#fff':'#ffe3ba');g.addColorStop(0.6,flash?'#fff':'#f4a259');g.addColorStop(1,'#c96a28');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,66,56,0,0,6.283);c.fill();
    c.strokeStyle='rgba(122,66,20,.65)';c.lineWidth=3.4;c.stroke();
    crayon(c,-56,-40,112,80,7);
    /* 배 무늬 */
    c.strokeStyle='rgba(188,75,81,.75)';c.lineWidth=4;c.beginPath();c.arc(0,8,38,0.25,Math.PI-0.25);c.stroke();
    star(c,0,22,13,'#bc4b51');
    /* 주둥이 (왼쪽) + 손잡이 (오른쪽) */
    c.fillStyle=flash?'#fff':'#e08a3e';c.beginPath();c.moveTo(-56,-18);c.lineTo(-98,-44);c.lineTo(-104,-30);c.lineTo(-62,4);c.closePath();c.fill();c.stroke();
    c.fillStyle='#7a4d22';c.beginPath();c.ellipse(-101,-37,7,5,-0.7,0,6.283);c.fill();
    c.strokeStyle='#a85a1e';c.lineWidth=11;c.beginPath();c.arc(66,-4,30,-1.35,1.35);c.stroke();
    /* 뚜껑 + 왕관 */
    c.fillStyle='#bc4b51';c.beginPath();c.ellipse(0,-52,38,13,0,Math.PI,0);c.fill();
    c.fillStyle='#ffd166';c.beginPath();c.moveTo(-24,-62);c.lineTo(-24,-84);c.lineTo(-12,-70);c.lineTo(0,-88);c.lineTo(12,-70);c.lineTo(24,-84);c.lineTo(24,-62);c.closePath();c.fill();
    c.strokeStyle='#c98d1e';c.lineWidth=2.4;c.stroke();
    c.fillStyle='#bc4b51';c.beginPath();c.arc(0,-70,5,0,6.283);c.fill();
    /* 얼굴 */
    eyes(c,0,-22,20,10.5,b.state!=='stun');
    if(b.state==='stun'){c.fillStyle='#7a4d22';c.font='900 17px sans-serif';c.textAlign='center';c.fillText('✦ ✦',0,-86+Math.sin(t*6)*3);}
    c.strokeStyle='#5e2f08';c.lineWidth=4;c.beginPath();
    if(b.state==='gust'||b.state==='teleGust'){c.arc(-8,8,11,0,6.283);}
    else{c.arc(0,14,17,Math.PI*1.12,Math.PI*1.88);}
    c.stroke();
    c.fillStyle='rgba(255,120,120,.55)';c.beginPath();c.arc(-36,-4,9,0,6.283);c.arc(36,-4,9,0,6.283);c.fill();
    /* 스팀 */
    if(b.state==='gust'){c.fillStyle='rgba(255,255,255,.75)';
      for(var i=0;i<6;i++){var sx=-104-i*30-((t*260+i*37)%36);c.beginPath();c.ellipse(sx,-37+Math.sin(t*9+i)*9,20,11,0,0,6.283);c.fill();}}
    c.restore();
    if(b.shield){c.save();c.strokeStyle='rgba(120,200,255,'+(0.65+Math.sin(t*7)*0.3)+')';c.lineWidth=5;
      c.beginPath();c.arc(b.x,b.y,104+Math.sin(t*7)*4,0,6.283);c.stroke();
      c.strokeStyle='rgba(255,255,255,.7)';c.lineWidth=2.4;c.beginPath();c.arc(b.x,b.y,104,-2.4,-1.5);c.stroke();c.restore();}
  }
  function plate(c,x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot);
    c.fillStyle='#fff';c.beginPath();c.ellipse(0,0,r,r*0.42,0,0,6.283);c.fill();
    c.strokeStyle='#bc4b51';c.lineWidth=2.6;c.stroke();
    c.beginPath();c.ellipse(0,0,r*0.62,r*0.24,0,0,6.283);c.strokeStyle='#f4a259';c.stroke();c.restore();}
  function shot(c,p){c.save();c.translate(p.x,p.y);var a=Math.atan2(p.vy,p.vx);c.rotate(a);
    c.fillStyle='rgba(244,162,89,.4)';c.beginPath();c.ellipse(-13,0,15,4.5,0,0,6.283);c.fill();
    c.fillStyle=p.c||'#b5651d';c.beginPath();c.arc(0,0,6.5,0,6.283);c.fill();
    c.fillStyle='#ffe3ba';c.beginPath();c.arc(-2,-2,2.6,0,6.283);c.fill();c.restore();}
  function coin(c,x,y,t){var s=Math.abs(Math.cos(t*5+x));c.save();c.translate(x,y);c.scale(Math.max(.22,s),1);
    c.fillStyle='#ffd166';c.beginPath();c.arc(0,0,9,0,6.283);c.fill();c.strokeStyle='#c98d1e';c.lineWidth=2.4;c.stroke();
    c.fillStyle='#a8730e';c.font='900 10px sans-serif';c.textAlign='center';c.fillText('¢',0,3.5);c.restore();}
  return{bg:bg,shelf:shelf,cup:cup,guardian:guardian,crane:crane,enemy:enemy,boss:boss,plate:plate,shot:shot,coin:coin,star:star,rr:rr,CUPCOL:CUPCOL};
})();
window.GameSprites=GameSprites;
  window.POINT_SPRITES=window.GameSprites;
})();
