/* POINT STUDIO — 053 한 획 베기 v4 · 스프라이트+FX (v4에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,hero,foe,boss}, window.GameFX */
(function(){
var W=390,H=800;function rnd(a,b){return a+Math.random()*(b-a);}function pick(a){return a[(Math.random()*a.length)|0];}function clamp(v,a,b){return v<a?a:v>b?b:v;}function dist(x1,y1,x2,y2){var dx=x1-x2,dy=y1-y2;return Math.sqrt(dx*dx+dy*dy);}var PAL=['#e9e4d8','#2f2f2f','#b23a48','#cfc8b8','#8d99ae'];var save={bgm:1};function persist(){}
var CHAP=[['첫 산봉우리','먹이 스며드는 산에서 첫 획을 그어라','#efe9dc','#5a5a52'],
 ['대나무 숲','바람을 베면 소리가 난다','#e4ead9','#3f5a44'],
 ['구름 능선','구름 위로 오르는 검객','#dfe6ee','#4a5a72'],
 ['파도 협곡','물보라 사이로 검광이 번뜩','#dde8ea','#33555e'],
 ['달빛 봉우리','천년 검객의 그림자를 베어라','#e6dfd2','#3a3040']];
var GameSprites=(function(){
 function wash(c,x,y,r,a,col){c.save();c.globalAlpha=a;var g=c.createRadialGradient(x,y,r*.08,x,y,r);
  g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();
  c.ellipse(x,y,r,r*.46,-.12,0,6.283);c.fill();c.restore();}
 function ridge(c,base,amp,col,seed,t){c.fillStyle=col;c.beginPath();c.moveTo(0,H);
  for(var x=0;x<=W;x+=18){var y=base-Math.abs(Math.sin(x*.011+seed))*amp-Math.sin(x*.03+seed*2)*amp*.22;c.lineTo(x,y);}
  c.lineTo(W,H);c.closePath();c.fill();}
 function bg(c,chap,t){
  var ch=CHAP[(chap-1)%5];c.fillStyle=ch[2];c.fillRect(0,0,W,H);
  /* 달/해 */
  var mx=chap===5?300:76,my=chap===5?118:104;
  wash(c,mx,my,86,.5,chap===5?'rgba(240,230,200,.9)':'rgba(214,120,90,.55)');
  c.fillStyle=chap===5?'#f4ecd4':'#cf6a52';c.beginPath();c.arc(mx,my,chap===5?34:26,0,6.283);c.fill();
  wash(c,110+Math.sin(t*.05)*8,215,190,.75,'rgba(52,54,58,.5)');
  wash(c,300,300,150,.6,'rgba(52,54,58,.42)');
  ridge(c,430,120,'rgba(70,74,78,.20)',chap*1.7,t);
  ridge(c,540,105,'rgba(55,58,62,.30)',chap*3.1+2,t);
  if(chap===2){for(var b=0;b<9;b++){var x=14+b*46;c.strokeStyle='rgba(52,84,58,.55)';c.lineWidth=5;
    c.beginPath();c.moveTo(x,H);c.quadraticCurveTo(x+8,520,x+Math.sin(t*.7+b)*7,300+((b*61)%130));c.stroke();
    c.lineWidth=1.6;c.strokeStyle='rgba(52,84,58,.35)';
    for(var s2=0;s2<4;s2++){var yy=640-s2*80-((b*37)%40);c.beginPath();c.moveTo(x,yy);c.lineTo(x-22,yy-16);c.moveTo(x,yy);c.lineTo(x+24,yy-12);c.stroke();}}}
  if(chap===4){c.strokeStyle='rgba(60,110,125,.4)';c.lineWidth=3;
   for(var w2=0;w2<5;w2++){c.beginPath();for(var x2=0;x2<=W;x2+=14){var y2=560+w2*44+Math.sin(x2*.05+t*2+w2)*7;x2===0?c.moveTo(x2,y2):c.lineTo(x2,y2);}c.stroke();}}
  if(chap===3||chap===5){for(var cl=0;cl<5;cl++){var cx=((cl*131+t*(6+cl*2))%(W+180))-90;
   wash(c,cx,470+cl*56,86,.55,'rgba(255,255,255,.75)');}}
  ridge(c,700,66,ch[3]+'',chap*5.3+4,t);
  c.fillStyle='rgba(38,34,32,.16)';c.fillRect(0,H-96,W,96);
  c.strokeStyle='rgba(38,34,32,.25)';c.lineWidth=2;c.beginPath();c.moveTo(0,H-96);c.lineTo(W,H-96);c.stroke();
 }
 function hero(c,x,y,t,pose){ /* pose: 0 대기 1 베기 2 피격 */
  c.save();c.translate(x,y);
  c.fillStyle='rgba(0,0,0,.22)';c.beginPath();c.ellipse(0,44,30,8,0,0,6.283);c.fill();
  var bob=Math.sin(t*2.4)*2,lean=pose===1?.32:Math.sin(t*1.2)*.04;
  c.rotate(lean);
  /* 붉은 목도리 */
  c.strokeStyle=PAL[2];c.lineWidth=6;c.lineCap='round';c.beginPath();c.moveTo(-2,-30+bob);
  c.quadraticCurveTo(-30,-24+bob+Math.sin(t*5)*5,-48,-8+Math.sin(t*5+1)*7);c.stroke();
  /* 도복 */
  var g=c.createLinearGradient(0,-40,0,46);g.addColorStop(0,'#3a3a44');g.addColorStop(1,'#17171d');
  c.fillStyle=g;c.beginPath();c.moveTo(0,-38+bob);c.quadraticCurveTo(20,-18,17,14);c.lineTo(24,44);
  c.lineTo(6,38);c.lineTo(0,46);c.lineTo(-7,38);c.lineTo(-24,44);c.lineTo(-17,12);
  c.quadraticCurveTo(-20,-18,0,-38+bob);c.fill();
  c.strokeStyle='rgba(233,228,216,.75)';c.lineWidth=2.4;c.beginPath();
  c.moveTo(-9,-30+bob);c.lineTo(3,-8);c.lineTo(13,-30+bob);c.stroke();
  c.fillStyle=PAL[2];c.fillRect(-16,4,32,7);
  /* 머리·상투 */
  c.fillStyle='#e8c39a';c.beginPath();c.arc(0,-46+bob,12,0,6.283);c.fill();
  c.fillStyle='#1c1c22';c.beginPath();c.arc(0,-51+bob,12.4,3.4,6.1);c.fill();
  c.beginPath();c.arc(0,-62+bob,5,0,6.283);c.fill();
  c.strokeStyle=PAL[2];c.lineWidth=2;c.beginPath();c.moveTo(0,-62+bob);c.lineTo(12,-56+bob+Math.sin(t*6)*2);c.stroke();
  c.fillStyle='#1c1c22';c.fillRect(-7,-47+bob,4,2.4);c.fillRect(3,-47+bob,4,2.4);
  /* 검 */
  var ang=pose===1?-2.3+((t*14)%1)*2.6:-.7+Math.sin(t*2.4)*.08;
  c.save();c.translate(15,-6+bob);c.rotate(ang);
  c.strokeStyle='#dfe6ee';c.lineWidth=4;c.lineCap='round';c.beginPath();c.moveTo(8,0);c.lineTo(58,0);c.stroke();
  c.strokeStyle='#8d99ae';c.lineWidth=1.6;c.beginPath();c.moveTo(8,1.6);c.lineTo(56,1.6);c.stroke();
  c.fillStyle='#2f2f2f';c.fillRect(-9,-3,17,6);c.fillStyle='#c9a44a';c.beginPath();c.arc(9,0,5,0,6.283);c.fill();
  c.restore();c.restore();
 }
 var KINDS=['낙엽 검객','대나무 검객','구름 검객','파도 검객','달빛 검객','천년 검객'];
 function foe(c,e,t){
  c.save();c.translate(e.x,e.y);
  var fl=e.flash>0,wob=Math.sin(t*6+e.seed)*2;
  c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.ellipse(0,e.r*.95,e.r*.8,e.r*.24,0,0,6.283);c.fill();
  if(e.kind===0){ /* 낙엽: 잎 몸통 */
   c.rotate(Math.sin(t*3+e.seed)*.4);c.fillStyle=fl?'#fff':'#b25a3a';
   c.beginPath();c.moveTo(0,-e.r*1.25);c.quadraticCurveTo(e.r,e.r*.2,0,e.r*1.15);
   c.quadraticCurveTo(-e.r,e.r*.2,0,-e.r*1.25);c.fill();
   c.strokeStyle='rgba(70,30,15,.6)';c.lineWidth=2;c.beginPath();c.moveTo(0,-e.r*1.2);c.lineTo(0,e.r*1.25);c.stroke();
  }else if(e.kind===1){ /* 대나무: 마디 몸통+방패 */
   c.fillStyle=fl?'#fff':'#4d7a52';c.beginPath();c.ellipse(0,0,e.r*.72,e.r*1.15,0,0,6.283);c.fill();
   c.strokeStyle='rgba(25,50,30,.65)';c.lineWidth=3;
   [-.55,0,.55].forEach(function(s){c.beginPath();c.moveTo(-e.r*.68,e.r*s);c.lineTo(e.r*.68,e.r*s);c.stroke();});
   c.strokeStyle='#8a6b3f';c.lineWidth=6;c.beginPath();
   c.arc(0,0,e.r*1.12,e.weak+1.15,e.weak+5.13);c.stroke(); /* 방패호 (약점 반대) */
   c.fillStyle='#e0574f';var wx=Math.cos(e.weak)*e.r*1.3,wy=Math.sin(e.weak)*e.r*1.3;
   c.beginPath();c.moveTo(wx,wy);c.lineTo(wx-Math.cos(e.weak-.5)*11,wy-Math.sin(e.weak-.5)*11);
   c.lineTo(wx-Math.cos(e.weak+.5)*11,wy-Math.sin(e.weak+.5)*11);c.closePath();c.fill();
  }else if(e.kind===2){ /* 구름: 뭉게 몸통 */
   c.fillStyle=fl?'#fff':'rgba(240,244,248,.95)';
   [[0,0,1],[-.6,.25,.66],[.62,.22,.7],[0,.42,.8]].forEach(function(p){
    c.beginPath();c.arc(p[0]*e.r,p[1]*e.r+wob*.4,p[2]*e.r,0,6.283);c.fill();});
   c.strokeStyle='rgba(90,110,140,.5)';c.lineWidth=2;c.beginPath();c.arc(0,e.r*.3,e.r*.9,.3,2.8);c.stroke();
  }else if(e.kind===3){ /* 파도: 물결 소용돌이 */
   c.fillStyle=fl?'#fff':'#3d7a8c';c.beginPath();
   for(var i=0;i<=22;i++){var a=i/22*6.283,r=e.r*(.78+.3*Math.sin(a*3+t*5+e.seed));
    var px=Math.cos(a)*r,py=Math.sin(a)*r;i===0?c.moveTo(px,py):c.lineTo(px,py);}
   c.closePath();c.fill();
   c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=2.4;c.beginPath();c.arc(0,0,e.r*.5,t*3,t*3+4);c.stroke();
  }else if(e.kind===4){ /* 달빛: 초승달 그림자 */
   c.fillStyle=fl?'#fff':'#33304a';c.beginPath();c.arc(0,0,e.r,0,6.283);c.fill();
   c.fillStyle='rgba(233,228,216,.92)';c.beginPath();c.arc(e.r*.42,-e.r*.18,e.r*.8,0,6.283);c.fill();
   c.fillStyle=fl?'#fff':'#33304a';c.beginPath();c.arc(e.r*.62,-e.r*.3,e.r*.68,0,6.283);c.fill();
  }else{ /* 천년: 갑옷 정예 */
   var g=c.createLinearGradient(0,-e.r,0,e.r);g.addColorStop(0,fl?'#fff':'#4a4038');g.addColorStop(1,'#211c18');
   c.fillStyle=g;c.beginPath();c.moveTo(0,-e.r*1.3);c.lineTo(e.r*.9,-e.r*.3);c.lineTo(e.r*.65,e.r*1.1);
   c.lineTo(-e.r*.65,e.r*1.1);c.lineTo(-e.r*.9,-e.r*.3);c.closePath();c.fill();
   c.strokeStyle='#c9a44a';c.lineWidth=3;c.beginPath();c.moveTo(-e.r*.7,-e.r*.1);c.lineTo(e.r*.7,-e.r*.1);
   c.moveTo(-e.r*.6,e.r*.5);c.lineTo(e.r*.6,e.r*.5);c.stroke();
   c.strokeStyle='#c9a44a';c.beginPath();c.arc(0,-e.r*.95,e.r*.5,3.6,5.8);c.stroke();
  }
  /* 눈 */
  var ey=e.kind===1?-e.r*.8:-e.r*.12;
  c.fillStyle=e.windup>0?'#ff3b30':'#fff';
  c.beginPath();c.arc(-e.r*.3,ey,e.r*.15,0,6.283);c.fill();
  c.beginPath();c.arc(e.r*.3,ey,e.r*.15,0,6.283);c.fill();
  c.fillStyle='#1c1c22';
  c.beginPath();c.arc(-e.r*.3,ey,e.r*.07,0,6.283);c.fill();
  c.beginPath();c.arc(e.r*.3,ey,e.r*.07,0,6.283);c.fill();
  if(e.windup>0){c.strokeStyle='rgba(255,59,48,'+(0.5+0.5*Math.sin(t*22))+')';c.lineWidth=3;
   c.beginPath();c.arc(0,0,e.r*1.45,0,6.283);c.stroke();
   c.fillStyle='#ff3b30';c.font='900 17px sans-serif';c.textAlign='center';c.fillText('!',0,-e.r*1.7);}
  if(e.hp<e.max){c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-e.r,-e.r*1.55,e.r*2,5);
   c.fillStyle='#e0574f';c.fillRect(-e.r,-e.r*1.55,e.r*2*clamp(e.hp/e.max,0,1),5);}
  c.restore();
 }
 function boss(c,b,t){
  c.save();c.translate(b.x,b.y);
  var fl=b.flash>0;
  c.fillStyle='rgba(0,0,0,.25)';c.beginPath();c.ellipse(0,b.r*1.05,b.r,b.r*.26,0,0,6.283);c.fill();
  wash(c,0,0,b.r*2.1,.65,'rgba(40,36,48,.55)');
  var g=c.createLinearGradient(0,-b.r,0,b.r*1.2);g.addColorStop(0,fl?'#fff':'#453d4d');g.addColorStop(1,'#17141d');
  c.fillStyle=g;c.beginPath();
  for(var i=0;i<=26;i++){var a=i/26*6.283,r=b.r*(.9+.16*Math.sin(a*5+t*2.2));
   var px=Math.cos(a)*r,py=Math.sin(a)*r*1.08;i===0?c.moveTo(px,py):c.lineTo(px,py);}
  c.closePath();c.fill();
  /* 뿔·가면 */
  c.strokeStyle='#c9a44a';c.lineWidth=6;c.lineCap='round';
  c.beginPath();c.moveTo(-b.r*.55,-b.r*.75);c.quadraticCurveTo(-b.r*1.05,-b.r*1.25,-b.r*.8,-b.r*1.55);c.stroke();
  c.beginPath();c.moveTo(b.r*.55,-b.r*.75);c.quadraticCurveTo(b.r*1.05,-b.r*1.25,b.r*.8,-b.r*1.55);c.stroke();
  c.fillStyle=fl?'#fff':'#e9e4d8';c.beginPath();c.ellipse(0,-b.r*.28,b.r*.52,b.r*.62,0,0,6.283);c.fill();
  c.fillStyle=PAL[2];c.beginPath();c.arc(-b.r*.24,-b.r*.38,b.r*.11,0,6.283);c.fill();
  c.beginPath();c.arc(b.r*.24,-b.r*.38,b.r*.11,0,6.283);c.fill();
  c.strokeStyle='#2b2723';c.lineWidth=4;c.beginPath();c.arc(0,-b.r*.02,b.r*.26,.25,2.9);c.stroke();
  c.strokeStyle=PAL[2];c.lineWidth=3;c.beginPath();c.moveTo(0,-b.r*.9);c.lineTo(0,-b.r*.55);c.stroke();
  /* 코어 약점 */
  if(b.core>0){var pu=1+.18*Math.sin(t*12);
   wash(c,0,b.r*.48,b.r*.62*pu,.9,'rgba(224,87,79,.8)');
   c.fillStyle='#ff6b5e';c.beginPath();c.arc(0,b.r*.48,b.r*.24*pu,0,6.283);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(0,b.r*.48,b.r*.1*pu,0,6.283);c.fill();}
  else{c.strokeStyle='rgba(201,164,74,.85)';c.lineWidth=5;
   c.beginPath();c.arc(0,b.r*.48,b.r*.34,t*1.6,t*1.6+4.4);c.stroke();}
  c.restore();
 }
 return{bg:bg,hero:hero,foe:foe,boss:boss,kinds:KINDS};
})();
window.GameSprites=GameSprites;

var GameFX=(function(){
 var parts=[],texts=[],slashes=[],rings=[];
 function ink(x,y,n,col,sp){for(var i=0;i<n;i++){var a=rnd(0,6.283),v=rnd(30,sp||260);
  parts.push({x:x,y:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-40,r:rnd(1.5,5.5),life:rnd(.35,.85),t:0,col:col||'#2b2723'});}}
 function petals(x,y,n){for(var i=0;i<n;i++)parts.push({x:x+rnd(-30,30),y:y+rnd(-20,20),vx:rnd(-60,60),vy:rnd(-90,-10),
  r:rnd(3,6),life:rnd(.7,1.4),t:0,col:pick(['#e8a0a8','#d97b8c','#f2c4cc']),petal:1,rot:rnd(0,6)});}
 function text(x,y,str,col,size){texts.push({x:x,y:y,str:str,col:col||'#2b2723',size:size||17,t:0});}
 function slash(pts,col,wide){slashes.push({pts:pts.slice(),t:0,col:col||'#fff',wide:wide||1});}
 function ring(x,y,col,max){rings.push({x:x,y:y,t:0,col:col||'#b23a48',max:max||120});}
 function update(dt){
  parts=parts.filter(function(p){p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.petal?60:420)*dt;p.vx*=.96;return p.t<p.life;});
  texts=texts.filter(function(p){p.t+=dt;p.y-=44*dt;return p.t<1.05;});
  slashes=slashes.filter(function(p){p.t+=dt;return p.t<.34;});
  rings=rings.filter(function(p){p.t+=dt;return p.t<.5;});
 }
 function draw(c){
  rings.forEach(function(r){var k=r.t/.5;c.save();c.globalAlpha=(1-k)*.8;c.strokeStyle=r.col;c.lineWidth=4*(1-k)+1;
   c.beginPath();c.arc(r.x,r.y,14+k*r.max,0,6.283);c.stroke();c.restore();});
  slashes.forEach(function(s){var k=1-s.t/.34;
   for(var pass=0;pass<3;pass++){c.save();c.globalAlpha=k*(pass===0?.30:pass===1?.55:.95);
    c.strokeStyle=pass===2?'#ffffff':s.col;c.lineCap='round';c.lineJoin='round';
    c.lineWidth=(pass===0?22:pass===1?11:4.5)*s.wide*(0.4+k*.6);
    c.beginPath();s.pts.forEach(function(p,i){i===0?c.moveTo(p.x,p.y):c.lineTo(p.x,p.y);});c.stroke();c.restore();}});
  parts.forEach(function(p){var k=1-p.t/p.life;c.save();c.globalAlpha=k;c.fillStyle=p.col;
   if(p.petal){c.translate(p.x,p.y);c.rotate(p.rot+p.t*4);c.beginPath();c.ellipse(0,0,p.r,p.r*.55,0,0,6.283);c.fill();}
   else{c.beginPath();c.arc(p.x,p.y,p.r*k+.4,0,6.283);c.fill();}c.restore();});
  texts.forEach(function(p){var k=p.t;c.save();c.globalAlpha=k<.75?1:1-(k-.75)/.3;
   c.font='900 '+p.size+'px sans-serif';c.textAlign='center';
   c.lineWidth=4;c.strokeStyle='rgba(250,247,240,.9)';c.strokeText(p.str,p.x,p.y);
   c.fillStyle=p.col;c.fillText(p.str,p.x,p.y);c.restore();});
 }
 function clear(){parts=[];texts=[];slashes=[];rings=[];}
 return{ink:ink,petals:petals,text:text,slash:slash,ring:ring,update:update,draw:draw,clear:clear};
})();
window.GameFX=GameFX;


window.POINT_SPRITES=window.GameSprites;window.POINT_FX=window.GameFX;
})();
