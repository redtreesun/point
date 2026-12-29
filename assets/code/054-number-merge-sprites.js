/* POINT STUDIO — 054 수 배열 전투 · 스프라이트 코드 (v4에서 추출) */
/* 사용: window.GameSprites.{bg,guardian,foe,card}(ctx,...) · 종이공예 팔레트 */
(function(){
var W=390,H=800,PA=['#fdf6e3','#ff9f68','#2a9d8f','#ffe8c2','#a8dadc'];
var CFG={story:[['첫 책상'],['접힌 교실'],['잉크 창고'],['천 개의 종이'],['거목의 책상']]};
var CARDS={n2:{big:'2',nm:'씨앗 카드',col:'#57cc99'},n4:{big:'4',nm:'새싹 카드',col:'#2a9d8f'},n8:{big:'8',nm:'줄기 카드',col:'#1d7874',rare:1},wild:{big:'?',nm:'와일드 수',col:'#9b5de5',rare:1},mul:{big:'×2',nm:'곱셈 카드',col:'#f15bb5',rare:1},bolt:{big:'⚡',nm:'번개 카드',col:'#ffb703'},bomb:{big:'0',nm:'영의 폭발',col:'#ef476f'},heal:{big:'＋',nm:'회복 카드',col:'#06d6a0'},frost:{big:'❄',nm:'서리 카드',col:'#4cc9f0'}};
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function paperRect(c,x,y,w,h,col){c.fillStyle='rgba(90,70,50,.16)';rr(c,x+3,y+5,w,h,8);c.fill();
 c.fillStyle=col;rr(c,x,y,w,h,8);c.fill();}
var VCOL={2:'#8ce8b0',4:'#57cc99',8:'#2a9d8f',16:'#1d7874',32:'#f4a261',64:'#e76f51',128:'#9b5de5',256:'#5a189a'};
function artBg(c,t,stage){
 var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#cdeffd');g.addColorStop(.45,PA[0]);g.addColorStop(1,PA[3]);
 c.fillStyle=g;c.fillRect(0,0,W,H);
 c.fillStyle='#ffd166';c.beginPath();c.arc(332,86,30,0,6.283);c.fill();
 c.fillStyle='rgba(255,209,102,.35)';c.beginPath();c.arc(332,86,44+Math.sin(t*2)*3,0,6.283);c.fill();
 var i,x;
 c.fillStyle='rgba(255,255,255,.75)';
 for(i=0;i<6;i++){x=((i*97+t*9)%(W+90))-45;var y=64+(i%3)*44;
  c.beginPath();c.arc(x,y,17,0,6.283);c.arc(x+20,y+3,13,0,6.283);c.arc(x-20,y+4,12,0,6.283);c.fill();}
 paperRect(c,-30,392,250,120,'#b7e4c7');paperRect(c,190,404,240,110,'#95d5b2');
 paperRect(c,-20,452,430,90,'#74c69d');
 c.strokeStyle='rgba(122,90,50,.13)';c.lineWidth=1;
 for(i=0;i<16;i++){c.beginPath();c.moveTo(0,120+i*34);c.lineTo(W,120+i*34);c.stroke();}
 c.fillStyle='rgba(122,74,32,.5)';c.font='700 10px sans-serif';c.textAlign='left';
 c.fillText('CHAPTER '+stage+' · '+(CFG.story[(stage-1)%5][0]),12,60);
}
function artGuardian(c,x,y,v,t,pop){
 var s=(pop||1),bob=Math.sin(t*2.4+x)*2,lv=Math.round(Math.log2(v));
 c.save();c.translate(x,y+bob);c.scale(s,s);
 c.fillStyle='rgba(90,70,50,.22)';c.beginPath();c.ellipse(0,34,30,8,0,0,6.283);c.fill();
 c.strokeStyle='#7a4a20';c.lineWidth=5+lv;c.lineCap='round';
 c.beginPath();c.moveTo(0,34);c.quadraticCurveTo(Math.sin(t*1.7+x)*3,8,0,-8-lv*3);c.stroke();
 if(lv>=3){c.lineWidth=3.5;
  c.beginPath();c.moveTo(0,4);c.quadraticCurveTo(-16,-6,-22,-16-lv*2);c.stroke();
  c.beginPath();c.moveTo(0,-2);c.quadraticCurveTo(16,-12,22,-22-lv*2);c.stroke();}
 var cr=13+lv*4.6,cy=-16-lv*4,col=VCOL[v]||'#5a189a';
 c.fillStyle=col;
 [[0,cy,cr],[-cr*.75,cy+cr*.35,cr*.66],[cr*.75,cy+cr*.35,cr*.66],[0,cy-cr*.55,cr*.7]].forEach(function(b){
  c.beginPath();c.arc(b[0],b[1],b[2],0,6.283);c.fill();});
 c.fillStyle='rgba(255,255,255,.35)';c.beginPath();c.arc(-cr*.3,cy-cr*.35,cr*.34,0,6.283);c.fill();
 if(lv>=5){c.fillStyle=lv>=7?'#ffd6ff':'#ff8fa3';
  for(var i=0;i<6;i++){var a=i*1.047+t*.4;c.beginPath();
   c.arc(Math.cos(a)*cr*.8,cy+Math.sin(a)*cr*.55,3.4,0,6.283);c.fill();}}
 c.fillStyle='#fff';c.beginPath();c.arc(-5,cy+2,3.6,0,6.283);c.arc(5,cy+2,3.6,0,6.283);c.fill();
 c.fillStyle='#333';c.beginPath();c.arc(-5,cy+2.6,1.8,0,6.283);c.arc(5,cy+2.6,1.8,0,6.283);c.fill();
 c.strokeStyle='#333';c.lineWidth=1.6;c.beginPath();c.arc(0,cy+6,4,0.15*3.14,0.85*3.14);c.stroke();
 c.restore();
}
var FOECOL=['#a8dadc','#5a6b8a','#cfe8ff','#ffd166','#e8e4f5','#3d348b'];
function artFoe(c,e,t){
 var r=e.r,kind=e.kind||0;
 c.save();c.translate(e.x,e.y+Math.sin(t*3+e.seed)*2);
 if(kind===4)c.globalAlpha=.45+.4*Math.abs(Math.sin(t*1.6+e.seed));
 c.fillStyle='rgba(90,70,50,.18)';c.beginPath();c.ellipse(3,r*.75,r*.85,r*.28,0,0,6.283);c.fill();
 c.fillStyle=FOECOL[kind];
 [[0,0,r],[-r*.72,r*.22,r*.58],[r*.72,r*.22,r*.58],[0,-r*.42,r*.62]].forEach(function(b){
  c.beginPath();c.arc(b[0],b[1],b[2],0,6.283);c.fill();});
 c.fillStyle='rgba(255,255,255,.4)';c.beginPath();c.arc(-r*.3,-r*.35,r*.3,0,6.283);c.fill();
 if(kind===2){c.fillStyle='#fff';for(var i=-1;i<=1;i++){c.beginPath();
   c.moveTo(i*r*.5-r*.16,r*.55);c.lineTo(i*r*.5+r*.16,r*.55);c.lineTo(i*r*.5,r*1.05);c.closePath();c.fill();}}
 if(kind===3){c.fillStyle='#ffb703';c.beginPath();
  c.moveTo(2,-r*.1);c.lineTo(-7,r*.45);c.lineTo(0,r*.45);c.lineTo(-4,r*.95);c.lineTo(9,r*.28);c.lineTo(2,r*.28);
  c.closePath();c.fill();}
 if(e.shield){c.strokeStyle='rgba(76,201,240,.9)';c.lineWidth=3;
  c.beginPath();c.arc(0,0,r*1.28,t,t+4.4);c.stroke();
  c.beginPath();c.arc(0,0,r*1.28,t+3.14,t+7.5);c.stroke();}
 var angry=kind===1||kind===5,ex=r*.3,ey=-r*.05;
 c.fillStyle='#fff';c.beginPath();c.arc(-ex,ey,r*.17,0,6.283);c.arc(ex,ey,r*.17,0,6.283);c.fill();
 c.fillStyle='#263238';c.beginPath();c.arc(-ex,ey+1,r*.085,0,6.283);c.arc(ex,ey+1,r*.085,0,6.283);c.fill();
 c.strokeStyle='#263238';c.lineWidth=2.4;c.lineCap='round';
 c.beginPath();
 if(angry){c.moveTo(-ex-r*.16,ey-r*.3);c.lineTo(-ex+r*.14,ey-r*.16);
  c.moveTo(ex+r*.16,ey-r*.3);c.lineTo(ex-r*.14,ey-r*.16);}
 else{c.moveTo(-ex-r*.14,ey-r*.26);c.lineTo(-ex+r*.14,ey-r*.26);
  c.moveTo(ex-r*.14,ey-r*.26);c.lineTo(ex+r*.14,ey-r*.26);}
 c.stroke();
 c.beginPath();c.arc(0,r*.38,r*.18,3.35,6.05);c.stroke();
 c.restore();
}
function artCard(c,x,y,w,h,key,sel,t,flip){
 var d=CARDS[key];if(!d)return;
 var lift=sel?-16+Math.sin(t*6)*2:0,sx=flip!==undefined?Math.abs(Math.cos(flip*3.14)):1;
 c.save();c.translate(x+w/2,y+h/2+lift);c.scale(Math.max(.08,sx),sel?1.07:1);
 c.fillStyle='rgba(90,70,50,.25)';rr(c,-w/2+3,-h/2+6,w,h,10);c.fill();
 c.fillStyle='#fffdf4';rr(c,-w/2,-h/2,w,h,10);c.fill();
 c.strokeStyle=sel?'#ffb703':d.col;c.lineWidth=sel?4:2.6;rr(c,-w/2,-h/2,w,h,10);c.stroke();
 c.fillStyle=d.col;rr(c,-w/2+5,-h/2+5,w-10,h*.52,7);c.fill();
 c.fillStyle='#fff';c.textAlign='center';c.font='900 '+(d.big.length>1?24:32)+'px sans-serif';
 c.fillText(d.big,0,-h/2+h*.4);
 c.fillStyle='#4a3520';c.font='800 10.5px sans-serif';c.fillText(d.nm,0,h/2-16);
 if(d.rare){c.fillStyle='#ffb703';c.font='11px sans-serif';c.fillText('★',w/2-11,-h/2+15);}
 c.restore();
}
var GameSprites={bg:artBg,guardian:artGuardian,foe:artFoe,card:artCard,
 palette:function(){return PA.slice();}};
window.GameSprites=GameSprites;


window.POINT_SPRITES=window.GameSprites;
})();
