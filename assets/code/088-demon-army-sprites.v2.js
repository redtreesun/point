/* 088-demon-army V2 스프라이트: 초상화 7인 x 감정 7종 + 테마 배경 (코드 드로잉, 단독 로드 가능)
   사용: GameSpritesV2.drawPortrait(ctx,'morgana','smile',x,y,scale,{tint:'#ff5a6e',filter:'saturate(1.4)'})
         GameSpritesV2.drawBackground(ctx,'castle',w,h,t,{}) */
/* POINT V2 shared: portraits + backgrounds + story engine (code-drawn, offline) */
(function(){
'use strict';
var EMOTIONS=['normal','smile','angry','sad','surprise','resolve','shy'];
var EMO_KO={normal:'기본',smile:'미소',angry:'분노',sad:'슬픔',surprise:'놀람',resolve:'결의',shy:'당황'};
function ell(c,x,y,rx,ry,col){c.fillStyle=col;c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);c.fill();}
function rr(c,x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();c.fill();}
function tri(c,x1,y1,x2,y2,x3,y3,col){c.fillStyle=col;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.lineTo(x3,y3);c.closePath();c.fill();}
function line(c,x1,y1,x2,y2,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();}
function arc(c,x,y,r,a1,a2,col,w){c.strokeStyle=col;c.lineWidth=w||3;c.lineCap='round';c.beginPath();c.arc(x,y,r,a1,a2);c.stroke();}

/* ---- portrait: bust, unit space 200x240, drawn at (x,y) scaled by s ---- */
function drawPortraitRaw(c,ch,emo){
  emo=EMOTIONS.indexOf(emo)>=0?emo:'normal';
  var skin=ch.skin,hair=ch.hair,out=ch.outfit,acc=ch.accCol||'#ffd23f';
  /* back hair */
  if(ch.style==='long'||ch.style==='twin'){rr(c,38,26,124,168,52,hair);}
  if(ch.style==='twin'){ell(c,34,120,24,62,hair);ell(c,166,120,24,62,hair);ell(c,40,58,15,15,acc);ell(c,160,58,15,15,acc);}
  if(ch.style==='hood'){ell(c,100,104,74,84,out);}
  /* shoulders / outfit */
  c.fillStyle=out;c.beginPath();c.moveTo(18,240);c.quadraticCurveTo(24,182,72,170);c.lineTo(128,170);c.quadraticCurveTo(176,182,182,240);c.closePath();c.fill();
  tri(c,78,172,122,172,100,214,'rgba(255,255,255,.85)');
  ell(c,100,196,9,9,acc); /* brooch */
  line(c,40,214,160,214,'rgba(0,0,0,.25)',5);
  /* neck + face */
  rr(c,86,138,28,40,10,skin);
  ell(c,100,102,52,60,skin);
  ell(c,48,106,9,14,skin);ell(c,152,106,9,14,skin); /* ears */
  if(ch.acc==='ears'){tri(c,52,92,16,66,50,124,skin);tri(c,148,92,184,66,150,124,skin);}
  /* hair front */
  if(ch.style==='long'||ch.style==='twin'){c.fillStyle=hair;c.beginPath();c.ellipse(100,66,56,40,0,3.14,6.29);c.fill();
    tri(c,46,58,66,58,50,118,hair);tri(c,154,58,134,58,150,118,hair);tri(c,84,40,104,40,94,84,hair);}
  else if(ch.style==='short'){c.fillStyle=hair;c.beginPath();c.ellipse(100,62,55,38,0,3.14,6.29);c.fill();tri(c,58,52,86,44,70,82,hair);tri(c,120,42,148,54,128,80,hair);}
  else if(ch.style==='spiky'){for(var i=0;i<7;i++){var a=3.35+i*.42;tri(c,100+Math.cos(a)*38,78+Math.sin(a)*30,100+Math.cos(a)*72,78+Math.sin(a)*66,100+Math.cos(a+.42)*38,78+Math.sin(a+.42)*30,hair);}
    c.fillStyle=hair;c.beginPath();c.ellipse(100,66,54,36,0,3.14,6.29);c.fill();}
  else if(ch.style==='bun'){ell(c,100,30,24,20,hair);c.fillStyle=hair;c.beginPath();c.ellipse(100,64,55,38,0,3.14,6.29);c.fill();ell(c,100,30,8,8,acc);}
  else if(ch.style==='hood'){c.fillStyle=out;c.beginPath();c.ellipse(100,100,66,76,0,3.5,5.92);c.fill();
    c.beginPath();c.ellipse(100,100,66,76,0,0,6.29);c.lineWidth=10;c.strokeStyle=out;c.stroke();}
  /* accessories on head */
  if(ch.acc==='horns'){tri(c,58,52,34,6,76,38,'#2b2135');tri(c,142,52,166,6,124,38,'#2b2135');
    tri(c,58,44,44,16,70,34,'#57456e');tri(c,142,44,156,16,130,34,'#57456e');}
  if(ch.acc==='halo'){c.strokeStyle=acc;c.lineWidth=6;c.beginPath();c.ellipse(100,20,34,10,0,0,6.29);c.stroke();}
  if(ch.acc==='crown'){c.fillStyle=acc;c.beginPath();c.moveTo(66,44);c.lineTo(66,16);c.lineTo(84,32);c.lineTo(100,10);c.lineTo(116,32);c.lineTo(134,16);c.lineTo(134,44);c.closePath();c.fill();ell(c,100,36,6,6,'#e83a4a');}
  if(ch.acc==='hat'){ell(c,100,52,72,16,out);tri(c,64,52,136,52,112,-6,out);ell(c,112,2,9,9,acc);}
  if(ch.acc==='cap'){c.fillStyle=out;c.beginPath();c.ellipse(100,56,56,34,0,3.14,6.29);c.fill();ell(c,100,58,66,12,out);ell(c,100,30,10,10,acc);}
  if(ch.acc==='goggles'){rr(c,52,40,96,26,13,'#5a4632');ell(c,78,53,17,12,'#9fe8ff');ell(c,122,53,17,12,'#9fe8ff');}
  if(ch.acc==='headset'){arc(c,100,96,58,3.5,5.92,'#333a4a',9);rr(c,36,92,16,34,7,'#333a4a');rr(c,148,92,16,34,7,'#333a4a');line(c,152,124,124,146,'#333a4a',5);ell(c,122,147,6,6,acc);}
  if(ch.acc==='gear'){c.save();c.translate(152,44);c.fillStyle=acc;for(var g=0;g<8;g++){c.rotate(.785);rr(c,-4,-20,8,12,2,acc);}ell(c,0,0,13,13,acc);ell(c,0,0,6,6,'#222');c.restore();}
  if(ch.acc==='clock'){ell(c,152,42,20,20,'#f5ecd7');c.strokeStyle=acc;c.lineWidth=5;c.beginPath();c.arc(152,42,20,0,6.29);c.stroke();line(c,152,42,152,28,'#333',4);line(c,152,42,163,47,'#333',4);}
  if(ch.acc==='veil'){c.fillStyle='rgba(255,255,255,.34)';c.beginPath();c.ellipse(100,96,60,72,0,3.14,6.29);c.fill();rr(c,42,60,116,120,40,'rgba(255,255,255,.18)');}
  if(ch.acc==='scarf'){rr(c,62,158,76,24,12,acc);rr(c,120,176,22,44,9,acc);}
  /* skull face variant */
  if(ch.skull){ell(c,100,102,50,58,'#efe8d8');ell(c,80,102,13,16,'#1a1626');ell(c,120,102,13,16,'#1a1626');
    ell(c,80,104,5,6,ch.eye);ell(c,120,104,5,6,ch.eye);tri(c,100,116,92,132,108,132,'#1a1626');
    for(var t=0;t<5;t++)line(c,82+t*9,142,82+t*9,154,'#8a7f68',3);line(c,76,148,124,148,'#8a7f68',3);
    if(emo==='angry'){line(c,64,84,94,94,'#1a1626',6);line(c,136,84,106,94,'#1a1626',6);}
    if(emo==='sad'){line(c,64,92,94,82,'#1a1626',5);line(c,136,92,106,82,'#1a1626',5);}
    return;}
  /* brows */
  var brow='#3a2c22';
  if(emo==='angry'){line(c,64,88,92,97,brow,6);line(c,136,88,108,97,brow,6);}
  else if(emo==='sad'){line(c,64,94,92,85,brow,5);line(c,136,94,108,85,brow,5);}
  else if(emo==='surprise'){arc(c,78,92,13,3.4,6.0,brow,4);arc(c,122,92,13,3.4,6.0,brow,4);}
  else if(emo==='resolve'){line(c,64,90,92,94,brow,6);line(c,136,90,108,94,brow,6);}
  else{arc(c,78,96,13,3.5,5.9,brow,4);arc(c,122,96,13,3.5,5.9,brow,4);}
  /* eyes */
  function eye(x){
    if(emo==='smile'){arc(c,x,108,11,3.35,6.05,'#2b2118',5);return;}
    if(emo==='shy'){line(c,x-10,106,x+10,106,'#2b2118',5);return;}
    var h=emo==='surprise'?15:(emo==='angry'?9:12);
    ell(c,x,106,10,h,'#fff');ell(c,x,107,6,h*.72,ch.eye);ell(c,x,108,3,h*.4,'#14100c');ell(c,x+2,102,2.4,2.4,'#fff');
    arc(c,x,104,11,3.3,6.1,'#2b2118',4);
    if(emo==='sad'){ell(c,x+9,124,3.4,6,'#7fd4ff');}
  }
  eye(78);eye(122);
  /* nose + mouth */
  line(c,100,116,97,126,'rgba(0,0,0,.28)',3);
  if(emo==='smile'){arc(c,100,130,14,.25,2.9,'#8a3b3b',5);}
  else if(emo==='angry'){arc(c,100,150,11,3.5,5.9,'#8a3b3b',5);line(c,88,138,112,138,'#fff',4);}
  else if(emo==='sad'){arc(c,100,148,10,3.6,5.8,'#8a3b3b',4);}
  else if(emo==='surprise'){ell(c,100,140,8,11,'#7a2e2e');}
  else if(emo==='resolve'){line(c,88,140,112,140,'#8a3b3b',5);}
  else if(emo==='shy'){arc(c,100,134,8,.4,2.7,'#8a3b3b',4);}
  else{arc(c,100,132,10,.35,2.8,'#8a3b3b',4);}
  if(emo==='shy'||emo==='smile'){ell(c,64,126,11,6,'rgba(255,120,140,.5)');ell(c,136,126,11,6,'rgba(255,120,140,.5)');}
}
function drawPortrait(c,ch,emo,x,y,s,opts){
  opts=opts||{};
  if(!opts.tint&&!opts.filter){c.save();c.translate(x,y);c.scale(s,s);drawPortraitRaw(c,ch,emo);c.restore();return;}
  var oc=document.createElement('canvas');oc.width=200;oc.height=240;
  drawPortraitRaw(oc.getContext('2d'),ch,emo);
  if(opts.tint){var g=oc.getContext('2d');g.globalCompositeOperation='source-atop';g.globalAlpha=opts.tintAlpha==null?.35:opts.tintAlpha;g.fillStyle=opts.tint;g.fillRect(0,0,200,240);}
  c.save();if(opts.filter)c.filter=opts.filter;c.drawImage(oc,x,y,200*s,240*s);c.restore();
}

/* ---- backgrounds: theme scenes, deterministic parallax by t ---- */
function grad(c,w,h,stops){var g=c.createLinearGradient(0,0,0,h);stops.forEach(function(s){g.addColorStop(s[0],s[1]);});c.fillStyle=g;c.fillRect(0,0,w,h);}
function ridge(c,w,h,base,amp,col,seed,off){c.fillStyle=col;c.beginPath();c.moveTo(0,h);
  for(var x=0;x<=w;x+=16){var y=base-Math.abs(Math.sin((x+off)*.011+seed))*amp-Math.sin((x+off)*.03+seed*2)*amp*.3;c.lineTo(x,y);}
  c.lineTo(w,h);c.closePath();c.fill();}
function dots(c,w,h,n,col,t,sp,size){c.fillStyle=col;for(var i=0;i<n;i++){var x=(i*97.3+t*sp*(1+i%3))%w,y=(i*57.7+Math.sin(t+i)*8)%h;c.globalAlpha=.35+.4*Math.abs(Math.sin(t*2+i));c.beginPath();c.arc(x,y,size*(1+i%3)*.6,0,6.29);c.fill();}c.globalAlpha=1;}
function castle(c,x,y,s,col,win){c.fillStyle=col;c.fillRect(x,y-70*s,90*s,70*s);c.fillRect(x-14*s,y-110*s,26*s,110*s);c.fillRect(x+78*s,y-110*s,26*s,110*s);
  tri(c,x-18*s,y-110*s,x+16*s,y-110*s,x-1*s,y-146*s,col);tri(c,x+74*s,y-110*s,x+108*s,y-110*s,x+91*s,y-146*s,col);
  tri(c,x+16*s,y-70*s,x+74*s,y-70*s,x+45*s,y-118*s,col);c.fillStyle=win;
  for(var i=0;i<6;i++)c.fillRect(x+(12+i%3*28)*s,y-(52-Math.floor(i/3)*26)*s,7*s,11*s);}
function cloud(c,x,y,s,col){ell(c,x,y,44*s,17*s,col);ell(c,x-30*s,y+5*s,30*s,13*s,col);ell(c,x+32*s,y+5*s,32*s,14*s,col);ell(c,x+2*s,y-11*s,28*s,15*s,col);}
function gearShape(c,x,y,r,col,rot){c.save();c.translate(x,y);c.rotate(rot);c.fillStyle=col;
  for(var i=0;i<8;i++){c.rotate(.785);c.fillRect(-r*.14,-r*1.18,r*.28,r*.36);}ell(c,0,0,r,r,col);c.restore();}
var BG={
 /* 088 dark gothic / lava */
 throne:function(c,w,h,t){grad(c,w,h,[[0,'#160d22'],[.6,'#33122b'],[1,'#571f1f']]);
   for(var i=0;i<5;i++){var x=w*(.08+i*.21);c.fillStyle='#241631';c.fillRect(x,h*.16,w*.07,h*.84);tri(c,x-6,h*.16,x+w*.07+6,h*.16,x+w*.035,h*.05,'#241631');}
   ell(c,w*.5,h*.34,w*.2,w*.2,'rgba(255,90,60,.16)');castle(c,w*.5-45,h*.86,1.5,'#120a1c','#ffb703');
   grad(c,w,h,[[.82,'rgba(0,0,0,0)'],[1,'rgba(255,80,20,.35)']]);dots(c,w,h,36,'#ff9a3c',t,14,2.4);},
 lava:function(c,w,h,t){grad(c,w,h,[[0,'#1c0a14'],[.55,'#4a1420'],[1,'#8a2a12']]);
   ridge(c,w,h,h*.72,h*.2,'#2c1020',3,t*6);ridge(c,w,h,h*.86,h*.14,'#1c0a16',7,t*12);
   c.strokeStyle='rgba(255,140,40,.8)';for(var i=0;i<4;i++){c.lineWidth=3;c.beginPath();
     for(var x=0;x<=w;x+=24)c.lineTo(x,h*(.86+i*.04)+Math.sin(x*.02+t*2+i)*5);c.stroke();}
   dots(c,w,h,50,'#ffb703',t,22,2.6);},
 field:function(c,w,h,t){grad(c,w,h,[[0,'#3a2438'],[.6,'#7a3040'],[1,'#2c1a26']]);
   ell(c,w*.78,h*.2,34,34,'#f5d9a8');ridge(c,w,h,h*.66,h*.16,'#3d2436',2,t*4);ridge(c,w,h,h*.84,h*.12,'#241422',5,t*9);
   castle(c,w*.66,h*.8,1.1,'#4a3a5e','#ffd75a');dots(c,w,h,26,'#ff8a6e',t,10,2);},
 castle:function(c,w,h,t){grad(c,w,h,[[0,'#232838'],[.65,'#4a4258'],[1,'#1c1a26']]);
   ell(c,w*.2,h*.18,28,28,'#e8ecf5');ridge(c,w,h,h*.78,h*.18,'#2e2c3e',4,t*5);
   castle(c,w*.38,h*.92,2.1,'#3c4666','#ffe9a8');dots(c,w,h,30,'#cfd8dc',t,8,1.8);},
 dawn88:function(c,w,h,t){grad(c,w,h,[[0,'#5a3a5e'],[.55,'#c96a5a'],[1,'#f2b88a']]);
   ell(c,w*.5,h*.62,52,52,'#fff0c8');ell(c,w*.5,h*.62,86,86,'rgba(255,220,160,.25)');
   ridge(c,w,h,h*.8,h*.16,'#4a2c44',6,t*5);castle(c,w*.4,h*.94,1.6,'#33203a','#ffd75a');dots(c,w,h,22,'#ffe9c8',t,9,2);},
 /* 089 watercolor sky */
 runway:function(c,w,h,t){grad(c,w,h,[[0,'#7ec8f7'],[.7,'#dff3ff'],[1,'#bfe8c8']]);
   ell(c,w*.82,h*.16,40,40,'#fff6cc');for(var i=0;i<6;i++)cloud(c,(i*173+t*12)%(w+160)-80,h*(.14+i*.1),1+i%3*.4,'rgba(255,255,255,.85)');
   ridge(c,w,h,h*.92,h*.1,'#57bd6e',3,t*16);},
 clouds:function(c,w,h,t){grad(c,w,h,[[0,'#6eb8e8'],[.6,'#cfeaff'],[1,'#ffe9f2']]);
   for(var i=0;i<9;i++)cloud(c,(i*149+t*(8+i*2))%(w+200)-100,h*(.1+i*.1),1.2+(i%3)*.5,i%2?'rgba(255,255,255,.9)':'rgba(255,214,232,.8)');
   dots(c,w,h,24,'#ffffff',t,16,2);},
 storm:function(c,w,h,t){grad(c,w,h,[[0,'#33486e'],[.6,'#5a7396'],[1,'#9eb8d8']]);
   for(var i=0;i<7;i++)cloud(c,(i*167+t*30)%(w+200)-100,h*(.12+i*.11),1.5,'rgba(70,88,120,.85)');
   c.strokeStyle='rgba(255,240,170,.9)';c.lineWidth=3;var lx=w*(.3+.4*Math.abs(Math.sin(Math.floor(t*2)*7)));
   if(Math.sin(t*7)>.55){c.beginPath();c.moveTo(lx,0);c.lineTo(lx-24,h*.3);c.lineTo(lx+8,h*.32);c.lineTo(lx-30,h*.62);c.stroke();}
   dots(c,w,h,44,'#cfe4ff',t,60,1.6);},
 dusk:function(c,w,h,t){grad(c,w,h,[[0,'#7a4a8e'],[.5,'#f79a5a'],[1,'#ffe3b3']]);
   ell(c,w*.5,h*.66,58,58,'#ffdf9e');for(var i=0;i<6;i++)cloud(c,(i*181+t*10)%(w+180)-90,h*(.16+i*.12),1.3,'rgba(255,200,190,.75)');
   ridge(c,w,h,h*.94,h*.1,'#5e4a72',8,t*12);},
 core:function(c,w,h,t){grad(c,w,h,[[0,'#2c3a6e'],[.6,'#5a6eb8'],[1,'#a8c8f0']]);
   dots(c,w,h,60,'#ffffff',t,5,1.7);castle(c,w*.36,h*.9,2.3,'#e8eef8','#ffd23f');
   ell(c,w*.5,h*.34,44,44,'rgba(140,220,255,.35)');ell(c,w*.5,h*.34,24,24,'#bfeaff');
   for(var i=0;i<4;i++)cloud(c,(i*211+t*14)%(w+180)-90,h*(.78+i*.06),1.4,'rgba(255,255,255,.85)');},
 dawn89:function(c,w,h,t){grad(c,w,h,[[0,'#8fd0f7'],[.65,'#fff2cc'],[1,'#ffe9f2']]);
   ell(c,w*.5,h*.58,54,54,'#fff8dc');for(var i=0;i<7;i++)cloud(c,(i*157+t*11)%(w+180)-90,h*(.14+i*.11),1.25,'rgba(255,255,255,.92)');},
 /* 090 glitch / film time */
 dawn90:function(c,w,h,t){grad(c,w,h,[[0,'#f7c98a'],[.6,'#e87a4a'],[1,'#8a4226']]);
   ell(c,w*.72,h*.26,44,44,'#fff0c8');ridge(c,w,h,h*.74,h*.2,'#b85e34',2,t*5);ridge(c,w,h,h*.9,h*.14,'#6e3a22',6,t*10);
   gearShape(c,w*.16,h*.2,30,'rgba(60,30,20,.5)',t*.3);dots(c,w,h,30,'#ffe0b0',t,12,2);},
 ruin:function(c,w,h,t){grad(c,w,h,[[0,'#2c2c54'],[.65,'#45456e'],[1,'#171733']]);
   ell(c,w*.8,h*.18,30,30,'#e8ecff');castle(c,w*.34,h*.92,1.9,'#23233e','#9fe8ff');
   gearShape(c,w*.14,h*.3,42,'rgba(120,130,200,.4)',t*.25);gearShape(c,w*.86,h*.55,28,'rgba(120,130,200,.35)',-t*.4);
   dots(c,w,h,36,'#aebfff',t,7,1.8);},
 city:function(c,w,h,t){grad(c,w,h,[[0,'#a8d8f0'],[.6,'#e8f2fa'],[1,'#8aa8c8']]);
   for(var i=0;i<9;i++){var bw=w/9,bh=h*(.3+((i*37)%40)/100);c.fillStyle=i%2?'#5a7296':'#46586e';
     c.fillRect(i*bw+3,h-bh,bw-6,bh);c.fillStyle='rgba(255,240,180,.9)';
     for(var j=0;j<8;j++)if((i+j)%3)c.fillRect(i*bw+9+(j%3)*12,h-bh+14+Math.floor(j/3)*22,6,8);}
   gearShape(c,w*.84,h*.16,26,'rgba(70,90,120,.45)',t*.5);},
 future:function(c,w,h,t){grad(c,w,h,[[0,'#173a3a'],[.6,'#2c5e58'],[1,'#0d2426']]);
   dots(c,w,h,50,'#8ae8dc',t,9,1.8);ridge(c,w,h,h*.88,h*.16,'#12302e',9,t*8);
   ell(c,w*.5,h*.3,60,18,'rgba(138,232,220,.5)');ell(c,w*.5,h*.27,30,16,'#c8fff6');
   gearShape(c,w*.15,h*.22,34,'rgba(138,232,220,.35)',t*.35);},
 rift:function(c,w,h,t){grad(c,w,h,[[0,'#160d26'],[.55,'#33184a'],[1,'#12081e']]);
   var cx=w*.5,cy=h*.42;for(var i=5;i>0;i--){c.strokeStyle='rgba('+(55+i*30)+',208,196,'+(.12+i*.1)+')';c.lineWidth=5;
     c.beginPath();c.ellipse(cx,cy,i*26+Math.sin(t*2+i)*5,i*40,0,0,6.29);c.stroke();}
   ell(c,cx,cy,20,34,'#eafffb');dots(c,w,h,54,'#bfeaff',t,26,2);
   gearShape(c,w*.13,h*.18,30,'rgba(160,120,220,.45)',t*.6);gearShape(c,w*.88,h*.7,38,'rgba(160,120,220,.4)',-t*.5);},
 clock:function(c,w,h,t){grad(c,w,h,[[0,'#241a33'],[.6,'#453060'],[1,'#17102c']]);
   var cx=w*.5,cy=h*.42,r=Math.min(w,h)*.34;ell(c,cx,cy,r,r,'#f5ecd7');
   c.strokeStyle='#8a6a3a';c.lineWidth=10;c.beginPath();c.arc(cx,cy,r,0,6.29);c.stroke();
   for(var i=0;i<12;i++){var a=i/12*6.283;line(c,cx+Math.cos(a)*r*.82,cy+Math.sin(a)*r*.82,cx+Math.cos(a)*r*.94,cy+Math.sin(a)*r*.94,'#5a4632',6);}
   line(c,cx,cy,cx+Math.cos(t*.5-1.57)*r*.55,cy+Math.sin(t*.5-1.57)*r*.55,'#333',9);
   line(c,cx,cy,cx+Math.cos(t*2-1.57)*r*.78,cy+Math.sin(t*2-1.57)*r*.78,'#a33',6);
   dots(c,w,h,30,'#ffe9c8',t,8,1.8);}
};
function drawBackground(c,bg,w,h,t,opts){
  opts=opts||{};var fn=BG[bg]||BG[Object.keys(BG)[0]];
  if(opts.filter||opts.tint){var oc=document.createElement('canvas');oc.width=w;oc.height=h;
    fn(oc.getContext('2d'),w,h,t||0);
    if(opts.tint){var g=oc.getContext('2d');g.globalCompositeOperation='source-atop';g.globalAlpha=opts.tintAlpha==null?.3:opts.tintAlpha;g.fillStyle=opts.tint;g.fillRect(0,0,w,h);}
    c.save();if(opts.filter)c.filter=opts.filter;c.drawImage(oc,0,0);c.restore();return;}
  fn(c,w,h,t||0);
}
window.__V2PORTRAIT={drawPortrait:drawPortrait,drawBackground:drawBackground,EMOTIONS:EMOTIONS,EMO_KO:EMO_KO,BG:Object.keys(BG)};
})();

(function(){
'use strict';
var CHARS={"morgana": {"name": "마왕 모르가나", "skin": "#f2c9b8", "hair": "#3a1f4e", "style": "long", "eye": "#e83a6e", "outfit": "#571f3a", "acc": "horns", "accCol": "#ffd23f", "side": "L"}, "pico": {"name": "참모 임프 피코", "skin": "#e88a5a", "hair": "#7a2a12", "style": "spiky", "eye": "#ffb703", "outfit": "#4a2c1a", "acc": "ears", "accCol": "#ffb703", "side": "R"}, "sedric": {"name": "해골기사단장 세드릭", "skin": "#efe8d8", "hair": "#efe8d8", "style": "none", "eye": "#7fd4ff", "outfit": "#2c3448", "acc": "none", "accCol": "#cfd8dc", "side": "L", "skull": 1}, "lilia": {"name": "다크메이지 릴리아", "skin": "#f7dcc8", "hair": "#8a4ae8", "style": "twin", "eye": "#c98aff", "outfit": "#33245e", "acc": "hat", "accCol": "#ffd23f", "side": "R"}, "growl": {"name": "가고일 장로 그로울", "skin": "#9aa3b8", "hair": "#5a6274", "style": "none", "eye": "#ffd23f", "outfit": "#3c4254", "acc": "ears", "accCol": "#cfd8dc", "side": "L"}, "aurelius": {"name": "빛의 왕 아우렐리우스", "skin": "#f2cfae", "hair": "#e8d9a8", "style": "short", "eye": "#3a7bd5", "outfit": "#efe4c8", "acc": "crown", "accCol": "#ffd23f", "side": "R"}, "seraphina": {"name": "성기사 세라피나", "skin": "#f7dcc8", "hair": "#f2e3b3", "style": "bun", "eye": "#57bd6e", "outfit": "#e8ecf5", "acc": "halo", "accCol": "#ffd75a", "side": "R"}};
window.GameSpritesV2={
  game:'088-demon-army', version:2,
  characters:Object.keys(CHARS),
  characterNames:Object.keys(CHARS).reduce(function(a,k){a[k]=CHARS[k].name;return a;},{}),
  emotions:__V2PORTRAIT.EMOTIONS.slice(),
  emotionNames:Object.assign({},__V2PORTRAIT.EMO_KO),
  backgrounds:["castle", "dawn88", "field", "lava", "throne"],
  drawPortrait:function(ctx,id,emotion,x,y,scale,opts){
    var ch=CHARS[id];if(!ch)return false;
    __V2PORTRAIT.drawPortrait(ctx,ch,emotion,x||0,y||0,scale||1,opts||{});return true;},
  drawBackground:function(ctx,bg,w,h,t,opts){
    __V2PORTRAIT.drawBackground(ctx,bg,w,h,t||0,opts||{});return true;}
};
})();
