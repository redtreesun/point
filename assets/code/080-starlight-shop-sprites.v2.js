/* 080-starlight-shop V2 sprites — 별빛 상점 (상점 방어 액션)
   window.GameSpritesV2: drawPortrait(id,emotion,x,y,w,h,opts) / drawHero / drawMonster(kind) /
   drawBoss / drawBackground(w,h,variant,t,opts) / drawFX(kind,...)
   emotions: normal smile angry shock sad resolve surprise (한국어 별칭 가능)
   opts: {palette:0|1|2, tint:'#rrggbb', filter:'none'|'neon'|'sepia'|'mono'|'halftone'|'ink', alpha} */
/* POINT V2 code-drawn sprites — standalone, no external requests.
   window.GameSpritesV2: portraits(7 emotions) / hero / monsters / boss / backgrounds / FX.
   opts: {palette:0|1|2|object, tint:'#rrggbb', filter:'none'|'neon'|'sepia'|'mono'|'halftone'|'ink', alpha} */
(function(){
'use strict';
var DATA={"num": "080", "id": "080-starlight-shop", "slug": "starlight-shop", "title": "별빛 상점", "genre": "상점 방어 액션", "style": "star", "bossName": "황금 간판 골디", "monsters": ["방패 손님", "혜성 손님", "폭탄 상자", "황금 손님", "먹구름 장부"], "palettes": [{"sky": [["#0b1026", "#2a1a5e", "#5e2a7a"], ["#120a33", "#3a1a6e", "#8a3a8a"], ["#050a1e", "#142a5e", "#2a7a8a"]], "deep": "#141033", "deep2": "#4a2a8a", "accent": "#ff6ec7", "accent2": "#00f5d4", "gold": "#fee440", "ink": "#ffffff", "enemy": "#fee440", "enemy2": "#9b5de5"}, {"sky": [["#1a0b2e", "#4a145e", "#c94a8a"], ["#0b1a33", "#1a3a6e", "#4aa8d8"], ["#140b26", "#33205e", "#7a5ec9"]], "deep": "#1c0f33", "deep2": "#5e2a7a", "accent": "#ff9ecb", "accent2": "#7ae8ff", "gold": "#ffd166", "ink": "#ffffff", "enemy": "#ffd166", "enemy2": "#c95ed9"}, {"sky": [["#081426", "#14304a", "#2a6e7a"], ["#160f2e", "#2e1a52", "#6e4ab8"], ["#0d1420", "#24344a", "#5e8aa8"]], "deep": "#0a1626", "deep2": "#2a4a6e", "accent": "#7ae8c9", "accent2": "#ffb7d9", "gold": "#ffe89e", "ink": "#ffffff", "enemy": "#ffe89e", "enemy2": "#7a9ed9"}], "characters": [{"id": "lumi", "name": "루미", "role": "별빛 상점 점장", "seed": 11, "skin": "#f7d7b8", "hair": "#ff6ec7", "hairStyle": 3, "eye": "#8a2a6e", "outfit": "#5e2a7a", "outfit2": "#00f5d4", "acc": "star"}, {"id": "popo", "name": "포포", "role": "달토끼 조수", "seed": 22, "skin": "#fff0e6", "hair": "#e8e8f2", "hairStyle": 5, "eye": "#c94a6e", "outfit": "#2a7a8a", "outfit2": "#ffd6f2", "acc": "ears"}, {"id": "noah", "name": "노아", "role": "혜성 배달부", "seed": 33, "skin": "#d99a68", "hair": "#2a6e8a", "hairStyle": 4, "eye": "#1a4a5e", "outfit": "#1a4a6e", "outfit2": "#fee440", "acc": "glasses"}, {"id": "mira", "name": "미라", "role": "별지도 제작자", "seed": 44, "skin": "#e8b088", "hair": "#3a2a6e", "hairStyle": 1, "eye": "#5e3ac9", "outfit": "#33205e", "outfit2": "#c9b8ff", "acc": "circlet"}, {"id": "aurora", "name": "오로라 할머니", "role": "초대 점장", "seed": 55, "skin": "#f2c9a0", "hair": "#d9d9e8", "hairStyle": 6, "eye": "#2a7a6e", "outfit": "#2e5e4a", "outfit2": "#a8e8c9", "acc": "scarf"}, {"id": "goldie", "name": "골디", "role": "황금 간판", "seed": 66, "skin": "#ffe8b8", "hair": "#e8a83a", "hairStyle": 0, "eye": "#b8860b", "outfit": "#8a6a1a", "outfit2": "#fee440", "acc": "crown"}, {"id": "inkcloud", "name": "먹구름", "role": "장부지기", "seed": 77, "skin": "#b8c4d9", "hair": "#2e3444", "hairStyle": 6, "eye": "#3a4a6e", "outfit": "#232a3a", "outfit2": "#8aa8c9", "acc": "hat"}]};
var EMOTIONS=['normal','smile','angry','shock','sad','resolve','surprise'];
var EMO_KO={'보통':'normal','미소':'smile','격노':'angry','경악':'shock','슬픔':'sad','결의':'resolve','놀람':'surprise'};
var FILTERS=['none','neon','sepia','mono','halftone','ink'];
function pal(o){o=o||{};if(o.palette&&typeof o.palette==='object')return o.palette;
 var p=DATA.palettes[(o.palette|0)%DATA.palettes.length];return p;}
function hexRGB(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(function(c){return c+c;}).join('');
 var n=parseInt(h,16);return[n>>16&255,n>>8&255,n&255];}
function rgba(c,a){var v=hexRGB(c);return 'rgba('+v[0]+','+v[1]+','+v[2]+','+a+')';}
function mix(c1,c2,t){var a=hexRGB(c1),b=hexRGB(c2);
 return 'rgb('+a.map(function(v,i){return Math.round(v+(b[i]-v)*t);}).join(',')+')';}
function seeded(s){var x=s*9301+49297;return function(){x=(x*9301+49297)%233280;return x/233280;};}
function rr(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);
 c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,6.2832);}
function star(c,x,y,r,rot){c.beginPath();for(var i=0;i<10;i++){var a=(rot||-1.5708)+i*0.6283,rad=i%2?r*0.45:r;
 var px=x+Math.cos(a)*rad,py=y+Math.sin(a)*rad;i?c.lineTo(px,py):c.moveTo(px,py);}c.closePath();}
/* glow sprite cache (no shadowBlur) */
var glowCache={};
function glow(c,x,y,r,col,a){var k=col;if(!glowCache[k]&&typeof document!=='undefined'){
  var cv=document.createElement('canvas');cv.width=cv.height=128;var g=cv.getContext('2d');
  var gr=g.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,rgba(col,0.85));
  gr.addColorStop(0.4,rgba(col,0.32));gr.addColorStop(1,rgba(col,0));g.fillStyle=gr;g.fillRect(0,0,128,128);
  glowCache[k]=cv;}
 c.save();c.globalAlpha=a==null?0.8:a;
 if(glowCache[k])c.drawImage(glowCache[k],x-r,y-r,r*2,r*2);
 else{var gr2=c.createRadialGradient(x,y,1,x,y,r);gr2.addColorStop(0,rgba(col,0.8));gr2.addColorStop(1,rgba(col,0));
  c.fillStyle=gr2;ell(c,x,y,r,r);c.fill();}
 c.restore();}
function withFx(c,x,y,w,h,o,fn){o=o||{};var f=o.filter||'none';
 if((!o.tint&&f==='none')||typeof document==='undefined'){c.save();if(o.alpha!=null)c.globalAlpha=o.alpha;fn(c);c.restore();return;}
 var cv=document.createElement('canvas');cv.width=Math.max(2,Math.ceil(w));cv.height=Math.max(2,Math.ceil(h));
 var g=cv.getContext('2d');g.translate(-x,-y);fn(g);
 if(o.tint){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';
  g.fillStyle=rgba(o.tint,0.38);g.fillRect(0,0,cv.width,cv.height);}
 if(f==='halftone'){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';
  g.fillStyle='rgba(0,0,0,0.34)';var step=Math.max(5,w/26);
  for(var yy=step/2;yy<cv.height;yy+=step)for(var xx=step/2;xx<cv.width;xx+=step){
   g.beginPath();g.arc(xx,yy,step*0.22,0,6.2832);g.fill();}}
 if(f==='ink'){g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-atop';
  g.strokeStyle='rgba(10,8,20,0.28)';g.lineWidth=1;var st=Math.max(5,h/30);
  for(var ly=0;ly<cv.height+cv.width;ly+=st){g.beginPath();g.moveTo(ly,0);g.lineTo(ly-cv.height,cv.height);g.stroke();}}
 c.save();if(o.alpha!=null)c.globalAlpha=o.alpha;
 if(f==='neon')c.filter='saturate(2.1) contrast(1.15) brightness(1.12)';
 else if(f==='sepia')c.filter='sepia(0.85) contrast(1.05)';
 else if(f==='mono')c.filter='grayscale(1) contrast(1.12)';
 else if(f==='ink')c.filter='grayscale(0.9) contrast(1.45) brightness(1.06)';
 else if(f==='halftone')c.filter='saturate(1.35) contrast(1.1)';
 c.drawImage(cv,x,y,w,h);c.restore();}
/* ---------- backgrounds: 3 variants, multi-layer parallax ---------- */
function bgRaw(c,w,h,variant,t,o){var p=pal(o);variant=((variant|0)%3+3)%3;t=t||0;
 var g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,p.sky[variant][0]);
 g.addColorStop(0.55,p.sky[variant][1]);g.addColorStop(1,p.sky[variant][2]);
 c.fillStyle=g;c.fillRect(0,0,w,h);
 var rnd=seeded(1234+variant*77),i,x,y;
 if(DATA.style==='clock'){ /* stained glass + great clock */
  var cx=w/2,cy=h*0.40,R=Math.min(w,h)*0.34;
  for(i=0;i<12;i++){var a0=i/12*6.2832+t*0.02,a1=(i+1)/12*6.2832+t*0.02;
   c.fillStyle=rgba(i%2?p.accent:p.accent2,0.20);c.beginPath();c.moveTo(cx,cy);
   c.arc(cx,cy,R*1.55,a0,a1);c.closePath();c.fill();}
  glow(c,cx,cy,R*1.5,p.accent,0.5);
  c.strokeStyle=rgba(p.accent,0.9);c.lineWidth=Math.max(3,w*0.008);
  ell(c,cx,cy,R,R);c.stroke();ell(c,cx,cy,R*0.82,R*0.82);c.stroke();
  for(i=0;i<60;i++){var a=i/60*6.2832,big=i%5===0;
   c.strokeStyle=rgba(big?p.accent:'#ffffff',big?0.95:0.4);c.lineWidth=big?4:1.5;
   c.beginPath();c.moveTo(cx+Math.cos(a)*R*0.90,cy+Math.sin(a)*R*0.90);
   c.lineTo(cx+Math.cos(a)*R*0.98,cy+Math.sin(a)*R*0.98);c.stroke();}
  function hand(ang,len,wd,col){c.strokeStyle=col;c.lineWidth=wd;c.lineCap='round';
   c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(ang)*len,cy+Math.sin(ang)*len);c.stroke();}
  hand(-1.5708+t*0.05,R*0.52,7,p.ink);hand(-1.5708+t*0.6,R*0.74,4.5,p.accent);
  hand(-1.5708+t*3.2,R*0.8,2,p.accent2);
  c.fillStyle=p.accent;ell(c,cx,cy,8,8);c.fill();
  /* arches (mid layer, parallax) */
  var off=(t*6)%(w/3);
  c.fillStyle=rgba(p.deep,0.72);
  for(i=-1;i<4;i++){x=i*(w/3)-off;c.beginPath();c.moveTo(x,h);c.lineTo(x,h*0.42);
   c.quadraticCurveTo(x+w/6,h*0.18,x+w/3,h*0.42);c.lineTo(x+w/3,h);c.lineTo(x+w/3-16,h);
   c.lineTo(x+w/3-16,h*0.46);c.quadraticCurveTo(x+w/6,h*0.27,x+16,h*0.46);c.lineTo(x+16,h);c.closePath();c.fill();}
  /* floating gears */
  for(i=0;i<7;i++){x=(rnd()*w+t*(4+i*2))%(w+60)-30;y=h*(0.12+rnd()*0.5);var gr2=12+rnd()*22;
   c.save();c.translate(x,y);c.rotate(t*(0.2+i*0.07)*(i%2?1:-1));
   c.strokeStyle=rgba(p.accent2,0.5);c.lineWidth=4;ell(c,0,0,gr2,gr2);c.stroke();
   for(var k=0;k<8;k++){var aa=k/8*6.2832;c.beginPath();
    c.moveTo(Math.cos(aa)*gr2,Math.sin(aa)*gr2);c.lineTo(Math.cos(aa)*gr2*1.3,Math.sin(aa)*gr2*1.3);c.stroke();}
   c.restore();}
 }else if(DATA.style==='star'){ /* watercolor nebula */
  for(i=0;i<26;i++){x=rnd()*w;y=rnd()*h*0.78;var br=30+rnd()*110;
   glow(c,x+Math.sin(t*0.3+i)*8,y,br,[p.accent,p.accent2,p.deep2][i%3],0.16+rnd()*0.14);}
  for(i=0;i<130;i++){x=rnd()*w;y=rnd()*h*0.85;var tw=0.35+0.65*Math.abs(Math.sin(t*1.6+i*1.7));
   c.fillStyle=rgba('#ffffff',tw);var sr=rnd()<0.12?2.6:1.3;
   ell(c,x,y,sr,sr);c.fill();
   if(sr>2){c.strokeStyle=rgba('#ffffff',tw*0.7);c.lineWidth=1;
    c.beginPath();c.moveTo(x-7,y);c.lineTo(x+7,y);c.moveTo(x,y-7);c.lineTo(x,y+7);c.stroke();}}
  /* planet + ring */
  var px=w*0.78,py=h*0.24,pr=Math.min(w,h)*0.13;
  glow(c,px,py,pr*2.1,p.accent2,0.45);
  var pg=c.createRadialGradient(px-pr*0.4,py-pr*0.4,pr*0.1,px,py,pr);
  pg.addColorStop(0,mix(p.accent2,'#ffffff',0.55));pg.addColorStop(1,p.deep2);
  c.fillStyle=pg;ell(c,px,py,pr,pr);c.fill();
  c.save();c.translate(px,py);c.rotate(-0.32);c.strokeStyle=rgba(p.accent,0.85);c.lineWidth=5;
  c.beginPath();c.ellipse(0,0,pr*1.7,pr*0.42,0,0,6.2832);c.stroke();c.restore();
  /* shop rooftops silhouette (mid) */
  var off2=(t*4)%(w/4);c.fillStyle=rgba(p.deep,0.8);
  for(i=-1;i<5;i++){x=i*(w/4)-off2;var bh=h*(0.16+((i*37)%10)/10*0.12);
   c.fillRect(x,h-bh,w/4-8,bh);
   c.beginPath();c.moveTo(x-4,h-bh);c.lineTo(x+w/8,h-bh-h*0.07);c.lineTo(x+w/4-4,h-bh);c.closePath();c.fill();
   c.fillStyle=rgba(p.gold,0.9);
   for(var wy=0;wy<3;wy++)for(var wx=0;wx<2;wx++)
    if(rnd()>0.35)c.fillRect(x+12+wx*(w/9),h-bh+14+wy*26,11,14);
   c.fillStyle=rgba(p.deep,0.8);}
  /* awning stripes near */
  for(i=0;i<10;i++){c.fillStyle=rgba(i%2?p.accent:'#ffffff',0.16);
   c.beginPath();c.moveTo(i*w/10,h);c.lineTo(i*w/10+w/20,h*0.9);c.lineTo((i+1)*w/10,h);c.closePath();c.fill();}
 }else{ /* twilight woodcut */
  var sx=w*0.5,sy=h*0.52,sr2=Math.min(w,h)*0.30;
  glow(c,sx,sy,sr2*1.9,p.accent,0.55);
  c.save();c.translate(sx,sy);
  for(i=0;i<24;i++){var a=i/24*6.2832+t*0.015;
   c.strokeStyle=rgba(i%2?p.accent:p.accent2,0.35);c.lineWidth=i%2?3:6;
   c.beginPath();c.moveTo(Math.cos(a)*sr2*1.05,Math.sin(a)*sr2*1.05);
   c.lineTo(Math.cos(a)*sr2*(1.35+(i%3)*0.16),Math.sin(a)*sr2*(1.35+(i%3)*0.16));c.stroke();}
  c.restore();
  var sg=c.createLinearGradient(0,sy-sr2,0,sy+sr2);
  sg.addColorStop(0,p.gold);sg.addColorStop(0.6,p.accent);sg.addColorStop(1,p.accent2);
  c.fillStyle=sg;ell(c,sx,sy,sr2,sr2);c.fill();
  c.strokeStyle=rgba(p.deep,0.55);c.lineWidth=2;
  for(i=0;i<7;i++){y=sy-sr2+i*(sr2*2/6);var hw=Math.sqrt(Math.max(0,sr2*sr2-(y-sy)*(y-sy)));
   c.beginPath();c.moveTo(sx-hw,y);c.lineTo(sx+hw,y);c.stroke();}
  /* fortress layers */
  function fort(baseY,scale,col,off){c.fillStyle=col;var tw2=w/5;
   for(var j=-1;j<6;j++){var fx=j*tw2-(off%tw2),fh=h*0.20*scale+((j*53)%40)*scale;
    c.fillRect(fx,baseY-fh,tw2-14,fh);
    for(var b=0;b<4;b++)c.fillRect(fx+b*(tw2/4),baseY-fh-12*scale,tw2/6,14*scale);
    c.beginPath();c.moveTo(fx+tw2/2-16*scale,baseY-fh);c.lineTo(fx+tw2/2,baseY-fh-46*scale);
    c.lineTo(fx+tw2/2+16*scale,baseY-fh);c.closePath();c.fill();
    c.fillRect(fx+tw2/2-2,baseY-fh-64*scale,4,20*scale);
    c.beginPath();c.moveTo(fx+tw2/2+2,baseY-fh-64*scale);
    c.lineTo(fx+tw2/2+22*scale,baseY-fh-57*scale);c.lineTo(fx+tw2/2+2,baseY-fh-50*scale);c.closePath();c.fill();}}
  fort(h*0.94,0.75,rgba(p.deep2,0.65),t*3);
  fort(h*1.0,1.05,rgba(p.deep,0.92),t*9);
  /* woodcut hatching */
  c.strokeStyle='rgba(0,0,0,0.20)';c.lineWidth=1.4;
  for(i=0;i<46;i++){y=h*0.62+i*(h*0.009);var hx=(i*47+t*14)%w;
   c.beginPath();c.moveTo(hx,y);c.lineTo(hx+34,y-7);c.stroke();}
  for(i=0;i<70;i++){x=rnd()*w;y=rnd()*h*0.4;
   c.fillStyle=rgba('#ffffff',0.25+0.5*Math.abs(Math.sin(t+i)));ell(c,x,y,1.3,1.3);c.fill();}
 }
 /* ground sheen + vignette */
 var vg=c.createRadialGradient(w/2,h*0.45,Math.min(w,h)*0.35,w/2,h*0.5,Math.max(w,h)*0.85);
 vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.42)');
 c.fillStyle=vg;c.fillRect(0,0,w,h);}
function drawBackground(c,w,h,variant,t,o){withFx(c,0,0,w,h,o,function(g){bgRaw(g,w,h,variant,t,o);});}
/* ---------- portraits ---------- */
function charOf(id){if(typeof id==='number')return DATA.characters[((id%DATA.characters.length)+DATA.characters.length)%DATA.characters.length];
 for(var i=0;i<DATA.characters.length;i++)if(DATA.characters[i].id===id||DATA.characters[i].name===id)return DATA.characters[i];
 return DATA.characters[0];}
function portraitRaw(c,ch,emo,x,y,w,h,o){var p=pal(o);emo=EMO_KO[emo]||emo||'normal';
 var cx=x+w/2,headR=w*0.27,headY=y+h*0.40;
 /* backdrop arch */
 var g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,mix(p.deep,ch.outfit,0.35));g.addColorStop(1,p.deep);
 c.fillStyle=g;rr(c,x,y,w,h,Math.min(w,h)*0.07);c.fill();
 c.save();rr(c,x,y,w,h,Math.min(w,h)*0.07);c.clip();
 glow(c,cx,headY,headR*2.2,ch.outfit2,0.5);
 var rnd=seeded(ch.seed*13+5),i;
 for(i=0;i<22;i++){c.fillStyle=rgba('#ffffff',0.25+rnd()*0.5);
  ell(c,x+rnd()*w,y+rnd()*h*0.7,1.6,1.6);c.fill();}
 if(DATA.style==='clock'){c.strokeStyle=rgba(p.accent,0.5);c.lineWidth=3;
  ell(c,cx,headY,headR*1.55,headR*1.55);c.stroke();
  for(i=0;i<12;i++){var a=i/12*6.2832;c.beginPath();
   c.moveTo(cx+Math.cos(a)*headR*1.42,headY+Math.sin(a)*headR*1.42);
   c.lineTo(cx+Math.cos(a)*headR*1.55,headY+Math.sin(a)*headR*1.55);c.stroke();}}
 else if(DATA.style==='star'){star(c,x+w*0.16,y+h*0.16,w*0.07);c.fillStyle=rgba(p.gold,0.9);c.fill();
  star(c,x+w*0.85,y+h*0.24,w*0.05);c.fillStyle=rgba(p.accent2,0.9);c.fill();}
 else{c.strokeStyle=rgba(p.accent,0.4);c.lineWidth=2;
  for(i=0;i<16;i++){var a2=i/16*6.2832;c.beginPath();
   c.moveTo(cx+Math.cos(a2)*headR*1.35,headY+Math.sin(a2)*headR*1.35);
   c.lineTo(cx+Math.cos(a2)*headR*1.75,headY+Math.sin(a2)*headR*1.75);c.stroke();}}
 /* back hair */
 c.fillStyle=ch.hair;
 if(ch.hairStyle===1||ch.hairStyle===3){rr(c,cx-headR*1.12,headY-headR*1.05,headR*2.24,h*0.52,headR*0.9);c.fill();}
 if(ch.hairStyle===2){c.beginPath();c.moveTo(cx+headR*0.5,headY-headR*1.1);
  c.quadraticCurveTo(cx+headR*1.9,headY-headR*0.4,cx+headR*1.35,headY+headR*1.9);
  c.quadraticCurveTo(cx+headR*0.9,headY+headR*0.6,cx+headR*0.35,headY-headR*0.5);c.closePath();c.fill();}
 /* body / outfit */
 var shY=y+h*0.86;
 var bg2=c.createLinearGradient(0,shY-headR,0,y+h);bg2.addColorStop(0,ch.outfit);bg2.addColorStop(1,mix(ch.outfit,'#000000',0.45));
 c.fillStyle=bg2;c.beginPath();c.moveTo(cx-headR*1.55,y+h);
 c.quadraticCurveTo(cx-headR*1.5,shY-headR*0.55,cx-headR*0.62,shY-headR*0.72);
 c.lineTo(cx+headR*0.62,shY-headR*0.72);
 c.quadraticCurveTo(cx+headR*1.5,shY-headR*0.55,cx+headR*1.55,y+h);c.closePath();c.fill();
 /* collar + emblem */
 c.fillStyle=ch.outfit2;c.beginPath();c.moveTo(cx-headR*0.55,shY-headR*0.72);
 c.lineTo(cx,shY-headR*0.05);c.lineTo(cx+headR*0.55,shY-headR*0.72);
 c.lineTo(cx+headR*0.34,shY-headR*0.86);c.lineTo(cx-headR*0.34,shY-headR*0.86);c.closePath();c.fill();
 c.fillStyle=mix(ch.outfit,'#ffffff',0.25);ell(c,cx,shY+headR*0.28,headR*0.17,headR*0.17);c.fill();
 c.strokeStyle=ch.outfit2;c.lineWidth=2.5;ell(c,cx,shY+headR*0.28,headR*0.17,headR*0.17);c.stroke();
 if(ch.acc==='scarf'){c.fillStyle=ch.outfit2;rr(c,cx-headR*0.62,shY-headR*0.95,headR*1.24,headR*0.42,headR*0.2);c.fill();
  rr(c,cx+headR*0.25,shY-headR*0.6,headR*0.34,headR*0.95,headR*0.15);c.fill();}
 /* neck + face */
 c.fillStyle=mix(ch.skin,'#000000',0.12);rr(c,cx-headR*0.22,headY+headR*0.62,headR*0.44,headR*0.55,headR*0.16);c.fill();
 c.fillStyle=ch.skin;ell(c,cx-headR*0.92,headY+headR*0.05,headR*0.16,headR*0.24);c.fill();
 ell(c,cx+headR*0.92,headY+headR*0.05,headR*0.16,headR*0.24);c.fill();
 var fg=c.createRadialGradient(cx-headR*0.3,headY-headR*0.4,headR*0.2,cx,headY,headR*1.25);
 fg.addColorStop(0,mix(ch.skin,'#ffffff',0.28));fg.addColorStop(1,ch.skin);
 c.fillStyle=fg;c.beginPath();c.ellipse(cx,headY,headR*0.88,headR*1.02,0,0,6.2832);c.fill();
 /* front hair by style */
 c.fillStyle=ch.hair;
 if(ch.hairStyle===6){c.beginPath();c.ellipse(cx,headY-headR*0.18,headR*1.02,headR*1.12,0,3.35,6.08);
  c.quadraticCurveTo(cx,headY-headR*0.72,cx-headR*1.0,headY-headR*0.18);c.closePath();c.fill();}
 else if(ch.hairStyle===4){for(i=0;i<7;i++){var hx=cx-headR*0.85+i*headR*0.28;
   c.beginPath();c.moveTo(hx,headY-headR*0.55);c.lineTo(hx+headR*0.16,headY-headR*1.45-(i%2)*headR*0.18);
   c.lineTo(hx+headR*0.34,headY-headR*0.55);c.closePath();c.fill();}
  c.beginPath();c.ellipse(cx,headY-headR*0.62,headR*0.92,headR*0.52,0,3.14,6.29);c.fill();}
 else{c.beginPath();c.ellipse(cx,headY-headR*0.52,headR*0.94,headR*0.66,0,3.05,6.35);
  c.quadraticCurveTo(cx+headR*0.55,headY-headR*0.78,cx+headR*0.18,headY-headR*0.42);
  c.quadraticCurveTo(cx-headR*0.25,headY-headR*0.85,cx-headR*0.6,headY-headR*0.4);
  c.quadraticCurveTo(cx-headR*0.9,headY-headR*0.7,cx-headR*0.94,headY-headR*0.45);c.closePath();c.fill();
  if(ch.hairStyle===5){rr(c,cx-headR*1.0,headY-headR*0.7,headR*0.3,headR*1.25,headR*0.14);c.fill();
   rr(c,cx+headR*0.7,headY-headR*0.7,headR*0.3,headR*1.25,headR*0.14);c.fill();}
  if(ch.hairStyle===3){ell(c,cx-headR*1.05,headY-headR*0.75,headR*0.34,headR*0.34);c.fill();
   ell(c,cx+headR*1.05,headY-headR*0.75,headR*0.34,headR*0.34);c.fill();}}
 /* accessories */
 if(ch.acc==='crown'||ch.acc==='circlet'){c.fillStyle=p.gold;
  if(ch.acc==='crown'){c.beginPath();var cw=headR*0.95;
   c.moveTo(cx-cw/2,headY-headR*1.02);c.lineTo(cx-cw/2,headY-headR*1.42);c.lineTo(cx-cw/4,headY-headR*1.14);
   c.lineTo(cx,headY-headR*1.52);c.lineTo(cx+cw/4,headY-headR*1.14);c.lineTo(cx+cw/2,headY-headR*1.42);
   c.lineTo(cx+cw/2,headY-headR*1.02);c.closePath();c.fill();}
  else{rr(c,cx-headR*0.72,headY-headR*1.08,headR*1.44,headR*0.17,headR*0.08);c.fill();
   ell(c,cx,headY-headR*0.94,headR*0.13,headR*0.16);c.fillStyle=p.accent2;c.fill();}}
 if(ch.acc==='ears'){c.fillStyle=ch.hair;
  [[-1,0],[1,0]].forEach(function(s){c.beginPath();
   c.ellipse(cx+s[0]*headR*0.62,headY-headR*1.28,headR*0.2,headR*0.62,s[0]*0.18,0,6.2832);c.fill();
   c.fillStyle='#ffb7c9';c.beginPath();
   c.ellipse(cx+s[0]*headR*0.62,headY-headR*1.28,headR*0.1,headR*0.42,s[0]*0.18,0,6.2832);c.fill();c.fillStyle=ch.hair;});}
 if(ch.acc==='hat'){c.fillStyle=ch.outfit;ell(c,cx,headY-headR*0.98,headR*1.18,headR*0.26);c.fill();
  rr(c,cx-headR*0.66,headY-headR*1.72,headR*1.32,headR*0.82,headR*0.3);c.fill();
  c.fillStyle=ch.outfit2;rr(c,cx-headR*0.66,headY-headR*1.12,headR*1.32,headR*0.2,headR*0.09);c.fill();
  star(c,cx,headY-headR*1.42,headR*0.2);c.fillStyle=p.gold;c.fill();}
 if(ch.acc==='horn'){c.fillStyle=mix(p.gold,'#000000',0.15);
  [[-1],[1]].forEach(function(s){c.beginPath();c.moveTo(cx+s[0]*headR*0.72,headY-headR*0.82);
   c.quadraticCurveTo(cx+s[0]*headR*1.25,headY-headR*1.15,cx+s[0]*headR*1.1,headY-headR*1.6);
   c.quadraticCurveTo(cx+s[0]*headR*0.95,headY-headR*1.05,cx+s[0]*headR*0.5,headY-headR*0.95);c.closePath();c.fill();});}
 if(ch.acc==='helm'){c.fillStyle=mix(ch.outfit,'#ffffff',0.35);
  c.beginPath();c.ellipse(cx,headY-headR*0.42,headR*0.98,headR*0.8,0,3.14,6.29);c.fill();
  c.fillRect(cx-headR*0.98,headY-headR*0.46,headR*1.96,headR*0.16);
  c.fillStyle=ch.outfit2;rr(c,cx-headR*0.09,headY-headR*1.5,headR*0.18,headR*0.75,headR*0.08);c.fill();}
 if(ch.acc==='flower'){for(i=0;i<5;i++){var fa=i/5*6.2832;
   ell(c,cx+headR*0.78+Math.cos(fa)*headR*0.14,headY-headR*0.78+Math.sin(fa)*headR*0.14,headR*0.13,headR*0.13);
   c.fillStyle='#ff9ecb';c.fill();}
  ell(c,cx+headR*0.78,headY-headR*0.78,headR*0.1,headR*0.1);c.fillStyle=p.gold;c.fill();}
 if(ch.acc==='mask'){c.fillStyle='rgba(18,14,34,0.92)';
  c.beginPath();c.ellipse(cx,headY-headR*0.05,headR*0.9,headR*0.42,0,0,6.2832);c.fill();
  c.strokeStyle=p.accent;c.lineWidth=2.5;c.stroke();}
 if(ch.acc==='bell'){ell(c,cx+headR*0.85,headY-headR*0.55,headR*0.16,headR*0.16);c.fillStyle=p.gold;c.fill();}
 /* brows */
 var browY=headY-headR*0.28,ex=headR*0.36,ey=headY+headR*0.02;
 c.strokeStyle=mix(ch.hair,'#000000',0.25);c.lineWidth=Math.max(2.5,headR*0.07);c.lineCap='round';
 function brow(s,dy,tilt){c.beginPath();c.moveTo(cx+s*ex-headR*0.2,browY+dy+s*0);
  c.quadraticCurveTo(cx+s*ex,browY+dy-headR*0.09,cx+s*ex+headR*0.2,browY+dy+tilt*s);c.stroke();}
 if(emo==='angry'||emo==='resolve'){brow(-1,headR*0.05,headR*0.22);brow(1,headR*0.05,headR*0.22);}
 else if(emo==='sad'){brow(-1,-headR*0.06,-headR*0.2);brow(1,-headR*0.06,-headR*0.2);}
 else if(emo==='shock'||emo==='surprise'){brow(-1,-headR*0.17,0);brow(1,-headR*0.17,0);}
 else{brow(-1,0,headR*0.03);brow(1,0,headR*0.03);}
 /* eyes */
 function eye(s){var X=cx+s*ex;
  if(emo==='smile'){c.strokeStyle='#241a2e';c.lineWidth=Math.max(3,headR*0.08);
   c.beginPath();c.arc(X,ey+headR*0.05,headR*0.15,3.35,6.08);c.stroke();return;}
  var big=(emo==='shock'||emo==='surprise')?1.35:1;
  c.fillStyle='#ffffff';ell(c,X,ey,headR*0.155*big,headR*0.21*big);c.fill();
  c.fillStyle=ch.eye;ell(c,X,ey+headR*0.02,headR*0.105*big,headR*0.15*big);c.fill();
  c.fillStyle='#16101f';ell(c,X,ey+headR*0.03,headR*0.052*big,headR*0.085*big);c.fill();
  c.fillStyle='#ffffff';ell(c,X-headR*0.035,ey-headR*0.05,headR*0.032,headR*0.032);c.fill();
  c.strokeStyle='#241a2e';c.lineWidth=Math.max(2.5,headR*0.065);
  c.beginPath();c.ellipse(X,ey,headR*0.155*big,headR*0.21*big,0,3.3,6.1);c.stroke();
  if(emo==='sad'){c.fillStyle=rgba('#7fd4ff',0.9);
   c.beginPath();c.moveTo(X,ey+headR*0.2);c.quadraticCurveTo(X+headR*0.11,ey+headR*0.48,X,ey+headR*0.56);
   c.quadraticCurveTo(X-headR*0.11,ey+headR*0.48,X,ey+headR*0.2);c.fill();}}
 eye(-1);eye(1);
 if(ch.acc==='glasses'){c.strokeStyle=p.gold;c.lineWidth=3;
  ell(c,cx-ex,ey,headR*0.24,headR*0.24);c.stroke();ell(c,cx+ex,ey,headR*0.24,headR*0.24);c.stroke();
  c.beginPath();c.moveTo(cx-ex+headR*0.24,ey);c.lineTo(cx+ex-headR*0.24,ey);c.stroke();}
 /* nose, blush, mouth */
 c.strokeStyle=rgba('#b06a4a',0.65);c.lineWidth=2;c.beginPath();
 c.moveTo(cx+headR*0.03,headY+headR*0.24);c.quadraticCurveTo(cx-headR*0.04,headY+headR*0.38,cx+headR*0.05,headY+headR*0.42);c.stroke();
 if(emo==='smile'||emo==='surprise'){c.fillStyle=rgba('#ff8fab',0.5);
  ell(c,cx-headR*0.58,headY+headR*0.36,headR*0.17,headR*0.09);c.fill();
  ell(c,cx+headR*0.58,headY+headR*0.36,headR*0.17,headR*0.09);c.fill();}
 var my=headY+headR*0.62;c.strokeStyle='#8a3b4a';c.fillStyle='#8a3b4a';
 c.lineWidth=Math.max(3,headR*0.075);
 if(emo==='smile'){c.beginPath();c.arc(cx,my-headR*0.08,headR*0.2,0.25,2.9);c.stroke();
  c.fillStyle='rgba(255,255,255,0.9)';rr(c,cx-headR*0.15,my-headR*0.02,headR*0.3,headR*0.09,3);c.fill();}
 else if(emo==='angry'){c.beginPath();c.moveTo(cx-headR*0.17,my+headR*0.06);
  c.quadraticCurveTo(cx,my-headR*0.1,cx+headR*0.17,my+headR*0.06);c.stroke();
  c.strokeStyle=rgba('#ff5252',0.95);c.lineWidth=3;
  var vx=cx+headR*0.72,vy=headY-headR*0.62;
  c.beginPath();c.moveTo(vx-8,vy);c.lineTo(vx+8,vy);c.moveTo(vx,vy-8);c.lineTo(vx,vy+8);c.stroke();}
 else if(emo==='shock'){ell(c,cx,my,headR*0.13,headR*0.19);c.fill();}
 else if(emo==='surprise'){ell(c,cx,my,headR*0.1,headR*0.13);c.fill();
  star(c,cx-headR*0.95,headY-headR*0.35,headR*0.16);c.fillStyle=p.gold;c.fill();}
 else if(emo==='sad'){c.beginPath();c.arc(cx,my+headR*0.22,headR*0.17,3.5,5.95);c.stroke();}
 else if(emo==='resolve'){c.beginPath();c.moveTo(cx-headR*0.16,my);
  c.lineTo(cx+headR*0.16,my-headR*0.03);c.stroke();}
 else{c.beginPath();c.arc(cx,my-headR*0.1,headR*0.14,0.45,2.7);c.stroke();}
 c.restore();
 c.strokeStyle=rgba(p.accent,0.85);c.lineWidth=3;rr(c,x+1.5,y+1.5,w-3,h-3,Math.min(w,h)*0.07);c.stroke();}
function drawPortrait(c,id,emo,x,y,w,h,o){var ch=charOf(id);
 withFx(c,x,y,w,h,o,function(g){portraitRaw(g,ch,emo,x,y,w,h,o);});}
/* ---------- full-body hero / monsters / boss ---------- */
function bodyRaw(c,kind,x,y,s,t,o,isBoss){var p=pal(o);var bob=Math.sin(t*3.2)*s*0.04;
 c.save();c.translate(x,y+bob);
 c.fillStyle='rgba(0,0,0,0.35)';ell(c,0,s*0.52,s*0.42,s*0.1);c.fill();
 glow(c,0,-s*0.1,s*(isBoss?1.5:0.95),isBoss?p.accent2:p.accent,isBoss?0.65:0.4);
 var main=isBoss?mix(p.deep2,p.accent2,0.35):(kind==='hero'?DATA.characters[0].outfit:[p.enemy,p.enemy2,p.deep2,p.accent2,p.accent][kind%5]);
 var sub=isBoss?p.gold:(kind==='hero'?DATA.characters[0].outfit2:p.gold);
 /* cape / wings */
 c.fillStyle=mix(main,'#000000',0.4);c.beginPath();
 c.moveTo(-s*0.28,-s*0.42);c.quadraticCurveTo(-s*0.85,s*0.05,-s*0.55,s*0.5);
 c.quadraticCurveTo(0,s*0.3,s*0.55,s*0.5);c.quadraticCurveTo(s*0.85,s*0.05,s*0.28,-s*0.42);
 c.closePath();c.fill();
 if(isBoss||kind===4){c.fillStyle=rgba(p.accent2,0.75);
  [-1,1].forEach(function(sd){c.beginPath();c.moveTo(sd*s*0.25,-s*0.35);
   c.quadraticCurveTo(sd*s*1.15,-s*0.95,sd*s*1.25,-s*0.25);
   c.quadraticCurveTo(sd*s*0.8,-s*0.42,sd*s*0.95,s*0.05);
   c.quadraticCurveTo(sd*s*0.55,-s*0.12,sd*s*0.3,s*0.05);c.closePath();c.fill();});}
 /* legs */
 c.strokeStyle=mix(main,'#000000',0.55);c.lineWidth=s*0.15;c.lineCap='round';
 var step=Math.sin(t*6)*s*0.12;
 c.beginPath();c.moveTo(-s*0.16,s*0.18);c.lineTo(-s*0.2+step,s*0.48);c.stroke();
 c.beginPath();c.moveTo(s*0.16,s*0.18);c.lineTo(s*0.2-step,s*0.48);c.stroke();
 /* torso armor */
 var tg=c.createLinearGradient(0,-s*0.5,0,s*0.3);tg.addColorStop(0,mix(main,'#ffffff',0.3));tg.addColorStop(1,main);
 c.fillStyle=tg;c.beginPath();c.moveTo(-s*0.34,-s*0.42);c.lineTo(s*0.34,-s*0.42);
 c.lineTo(s*0.26,s*0.26);c.lineTo(-s*0.26,s*0.26);c.closePath();c.fill();
 c.strokeStyle=sub;c.lineWidth=s*0.045;c.stroke();
 c.fillStyle=sub;ell(c,0,-s*0.12,s*0.11,s*0.11);c.fill();
 star(c,0,-s*0.12,s*0.085);c.fillStyle=mix(main,'#000000',0.3);c.fill();
 /* arms + weapon */
 c.strokeStyle=mix(main,'#ffffff',0.15);c.lineWidth=s*0.13;
 c.beginPath();c.moveTo(-s*0.32,-s*0.36);c.lineTo(-s*0.52,s*0.02);c.stroke();
 var swing=Math.sin(t*2.4)*0.35;
 c.save();c.translate(s*0.32,-s*0.36);c.rotate(-0.5+swing);
 c.strokeStyle=mix(main,'#ffffff',0.15);c.beginPath();c.moveTo(0,0);c.lineTo(s*0.24,s*0.3);c.stroke();
 c.translate(s*0.24,s*0.3);
 if(DATA.style==='star'&&kind==='hero'){c.strokeStyle=sub;c.lineWidth=s*0.06;
  c.beginPath();c.moveTo(0,s*0.25);c.lineTo(0,-s*0.55);c.stroke();
  star(c,0,-s*0.68,s*0.22,t);c.fillStyle=p.gold;c.fill();}
 else{c.fillStyle='#e8ecff';c.beginPath();c.moveTo(-s*0.05,0);c.lineTo(0,-s*0.85);
  c.lineTo(s*0.07,0);c.closePath();c.fill();
  c.strokeStyle=sub;c.lineWidth=s*0.06;c.beginPath();c.moveTo(-s*0.18,s*0.02);c.lineTo(s*0.18,s*0.02);c.stroke();
  c.strokeStyle='#5a3a22';c.beginPath();c.moveTo(0,s*0.02);c.lineTo(0,s*0.22);c.stroke();}
 c.restore();
 /* head */
 var ch=kind==='hero'?DATA.characters[0]:null;
 c.fillStyle=ch?ch.skin:mix(main,'#ffffff',0.55);ell(c,0,-s*0.66,s*0.27,s*0.3);c.fill();
 c.fillStyle=ch?ch.hair:mix(main,'#000000',0.35);
 c.beginPath();c.ellipse(0,-s*0.8,s*0.29,s*0.2,0,3.14,6.29);c.fill();
 if(isBoss){c.fillStyle=p.gold;c.beginPath();
  c.moveTo(-s*0.3,-s*0.92);c.lineTo(-s*0.3,-s*1.22);c.lineTo(-s*0.13,-s*1.0);
  c.lineTo(0,-s*1.3);c.lineTo(s*0.13,-s*1.0);c.lineTo(s*0.3,-s*1.22);c.lineTo(s*0.3,-s*0.92);
  c.closePath();c.fill();
  c.strokeStyle=rgba(p.accent,0.9);c.lineWidth=s*0.04;
  ell(c,0,-s*1.02,s*0.46,s*0.13);c.stroke();}
 if(kind!== 'hero'&&!isBoss){c.fillStyle=sub;
  [-1,1].forEach(function(sd){c.beginPath();c.moveTo(sd*s*0.2,-s*0.88);
   c.lineTo(sd*s*0.42,-s*1.18);c.lineTo(sd*s*0.34,-s*0.8);c.closePath();c.fill();});}
 c.fillStyle=isBoss?'#ff3355':'#1c1428';
 ell(c,-s*0.1,-s*0.66,s*0.04,s*0.06);c.fill();ell(c,s*0.1,-s*0.66,s*0.04,s*0.06);c.fill();
 c.strokeStyle='#5a2a3a';c.lineWidth=s*0.035;c.beginPath();
 if(isBoss){c.moveTo(-s*0.1,-s*0.48);c.quadraticCurveTo(0,-s*0.58,s*0.1,-s*0.48);}
 else c.arc(0,-s*0.56,s*0.09,0.4,2.75);
 c.stroke();c.restore();}
function drawHero(c,x,y,s,t,o){withFx(c,x-s,y-s*1.5,s*2,s*2.1,o,function(g){bodyRaw(g,'hero',x,y,s,t||0,o,false);});}
function drawMonster(c,kind,x,y,s,t,o){kind=kind|0;
 withFx(c,x-s,y-s*1.5,s*2,s*2.1,o,function(g){bodyRaw(g,((kind%5)+5)%5,x,y,s,(t||0)+kind,o,false);});}
function drawBoss(c,x,y,s,t,o){withFx(c,x-s*1.4,y-s*1.6,s*2.8,s*2.3,o,function(g){bodyRaw(g,0,x,y,s,t||0,o,true);});}
/* ---------- FX ---------- */
function fxRaw(c,kind,x,y,s,t,o){var p=pal(o);t=t||0;var ph=(t%1+1)%1;
 if(kind==='shockwave'){for(var i=0;i<3;i++){var q=(ph+i/3)%1;
   c.strokeStyle=rgba(i?p.accent2:p.accent,(1-q)*0.9);c.lineWidth=2+(1-q)*6;
   ell(c,x,y,s*q,s*q*0.62);c.stroke();}}
 else if(kind==='glow'){glow(c,x,y,s*(0.8+0.25*Math.sin(t*4)),p.accent,0.9);
  star(c,x,y,s*0.32,t*1.5);c.fillStyle='#ffffff';c.fill();}
 else if(kind==='trail'){for(var j=0;j<8;j++){var q2=j/8;
   c.fillStyle=rgba(p.accent2,(1-q2)*0.55);
   ell(c,x-q2*s*1.6,y+Math.sin(t*5+j)*s*0.08,s*0.22*(1-q2*0.7),s*0.22*(1-q2*0.7));c.fill();}}
 else if(kind==='slash'){c.save();c.translate(x,y);c.rotate(-0.7+ph*1.4);
  c.strokeStyle=rgba('#ffffff',1-ph*0.6);c.lineWidth=s*0.14;c.lineCap='round';
  c.beginPath();c.arc(0,0,s*0.8,-0.9,0.9);c.stroke();
  c.strokeStyle=rgba(p.accent,0.8-ph*0.5);c.lineWidth=s*0.07;
  c.beginPath();c.arc(0,0,s*0.95,-0.8,0.8);c.stroke();c.restore();}
 else{for(var k=0;k<14;k++){var a=k/14*6.2832+t,rr2=s*(0.35+0.55*((k*37)%10)/10);
   star(c,x+Math.cos(a)*rr2,y+Math.sin(a)*rr2,s*0.09,a);
   c.fillStyle=rgba(k%2?p.gold:p.accent2,0.95);c.fill();}}}
function drawFX(c,kind,x,y,s,t,o){withFx(c,x-s*1.8,y-s*1.2,s*3.6,s*2.4,o,function(g){fxRaw(g,kind,x,y,s,t,o);});}
window.GameSpritesV2={data:DATA,characters:DATA.characters,emotions:EMOTIONS,
 emotionNames:['보통','미소','격노','경악','슬픔','결의','놀람'],filters:FILTERS,
 palettes:DATA.palettes,monsters:DATA.monsters,bossName:DATA.bossName,style:DATA.style,
 drawPortrait:drawPortrait,drawHero:drawHero,drawMonster:drawMonster,drawBoss:drawBoss,
 drawBackground:drawBackground,drawFX:drawFX,glow:glow,charOf:charOf};
if(typeof module!=='undefined'&&module.exports)module.exports=window.GameSpritesV2;
})();
