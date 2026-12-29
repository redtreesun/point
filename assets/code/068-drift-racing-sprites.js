/* POINT STUDIO — 068 드리프트 레이싱 v4 · 스프라이트 코드 (밤배달 생존 경영) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,car,traffic,boss,fuel,parcel,cone,ring,garage}(ctx,...) */
(function(){
var W=390,H=800;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rnd(a,b){return a+Math.random()*(b-a);}
var DISTRICTS=[['첫 서킷','시동이 걸린다','#1f7aff'],['야간 도로','헤드라이트가 번쩍','#7b2ff7'],['터널','터널을 가르고','#00b8a9'],['결승선','결승선이 보인다','#ff8a00'],['전설의 서킷','전설의 라이벌과','#ff3b5c']];
var GameSprites=(function(){
 function outline(c){c.strokeStyle='#10131f';c.lineWidth=3.5;c.lineJoin='round';}
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 function bg(c,t,scroll,dist,eventId){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#0b1026');g.addColorStop(.55,'#16204d');g.addColorStop(1,'#241040');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 별·달 */
  c.fillStyle='rgba(255,255,255,.8)';
  for(var i=0;i<36;i++){var sx=(i*97)%W,sy=((i*61)+(scroll*0.06))%300;c.globalAlpha=.35+((i*7)%10)/18;c.fillRect(sx,sy,2,2);}
  c.globalAlpha=1;c.fillStyle='#f0f4ff';c.beginPath();c.arc(338,52,20,0,6.28);c.fill();
  c.fillStyle='#16204d';c.beginPath();c.arc(348,46,17,0,6.28);c.fill();
  /* 건물 양옆 (패럴랙스) */
  var cols=['#ff3b5c','#1f7aff','#ffd23f','#37e08b','#ff7ad9'];
  for(var side=0;side<2;side++){for(var b=0;b<7;b++){
   var bh=90+((b*53+side*31)%80),by=((b*150+scroll*0.55)%(H+180))-180,bx=side?W-52:0;
   c.fillStyle=side?'#121a3d':'#0e1533';c.fillRect(bx,by,52,bh);outline(c);c.strokeRect(bx,by,52,bh);
   for(var wy=0;wy<4;wy++)for(var wx=0;wx<2;wx++){if((b+wy+wx)%3===0)continue;
    c.fillStyle=eventId==='blackout'?'rgba(255,210,63,.15)':cols[(b+wy+wx)%5];
    c.globalAlpha=eventId==='blackout'?.35:.85;c.fillRect(bx+8+wx*22,by+10+wy*(bh/4.4),13,10);}
   c.globalAlpha=1;
   if(b%3===0){c.fillStyle=cols[b%5];c.font='900 13px sans-serif';c.textAlign='center';
    c.save();c.translate(bx+26,by+bh/2);c.rotate(side?-Math.PI/2:Math.PI/2);c.fillText(['배달','연료','24H','차고','야식'][b%5],0,4);c.restore();}
  }}
  /* 도로 */
  var roadX=52,roadW=W-104;
  c.fillStyle='#23283d';c.fillRect(roadX,0,roadW,H);
  c.fillStyle='#2b3150';c.fillRect(roadX+8,0,roadW-16,H);
  c.fillStyle=dist[2];c.fillRect(roadX,0,5,H);c.fillRect(roadX+roadW-5,0,5,H);
  /* 갓길 줄무늬 */
  for(var y=-40;y<H+40;y+=44){var yy=y+(scroll%44);c.fillStyle=((y/44)%2===0)?'#ff3b5c':'#f0f4ff';
   c.fillRect(roadX+5,yy,7,22);c.fillRect(roadX+roadW-12,yy,7,22);}
  /* 차선 */
  c.fillStyle='rgba(240,244,255,.9)';
  for(var lane=1;lane<4;lane++){var lx=roadX+roadW*lane/4;
   for(var dy=-60;dy<H+60;dy+=74)c.fillRect(lx-3,dy+(scroll%74),6,40);}
  if(eventId==='rain'){c.strokeStyle='rgba(160,200,255,.55)';c.lineWidth=2;c.beginPath();
   for(var r=0;r<46;r++){var rx=(r*83+t*420)%W,ry=(r*137+t*900)%H;c.moveTo(rx,ry);c.lineTo(rx-7,ry+18);}c.stroke();}
 }
 function car(c,x,y,col,angle,opts){
  opts=opts||{};c.save();c.translate(x,y);c.rotate(angle||0);
  if(opts.glow){var g=c.createRadialGradient(0,0,6,0,0,74);g.addColorStop(0,'rgba(255,240,170,.5)');g.addColorStop(1,'rgba(255,240,170,0)');
   c.fillStyle=g;c.beginPath();c.moveTo(-20,-30);c.lineTo(-46,-150);c.lineTo(46,-150);c.lineTo(20,-30);c.closePath();c.fill();}
  c.fillStyle='rgba(0,0,0,.35)';rr(c,-27,-40,58,88,16);c.fill();
  /* 바퀴 */
  c.fillStyle='#0c0e16';[[-30,-30],[20,-30],[-30,22],[20,22]].forEach(function(p){rr(c,p[0],p[1],11,22,4);c.fill();});
  /* 차체 */
  var bg2=c.createLinearGradient(-26,0,26,0);bg2.addColorStop(0,col);bg2.addColorStop(.5,'#ffffff');bg2.addColorStop(.56,col);bg2.addColorStop(1,col);
  c.fillStyle=bg2;rr(c,-26,-46,52,92,17);c.fill();outline(c);c.stroke();
  c.fillStyle=col;rr(c,-26,-46,52,20,14);c.fill();outline(c);c.stroke();
  /* 유리·지붕 */
  c.fillStyle='#bfe6ff';rr(c,-19,-24,38,24,8);c.fill();outline(c);c.stroke();
  c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.moveTo(-15,-22);c.lineTo(-4,-22);c.lineTo(-12,-4);c.lineTo(-18,-4);c.closePath();c.fill();
  c.fillStyle=col;rr(c,-20,-2,40,26,8);c.fill();outline(c);c.stroke();
  if(opts.parcel){c.fillStyle='#d99a4e';rr(c,-14,2,28,20,3);c.fill();outline(c);c.stroke();
   c.strokeStyle='#8a5a24';c.lineWidth=3;c.beginPath();c.moveTo(0,2);c.lineTo(0,22);c.moveTo(-14,12);c.lineTo(14,12);c.stroke();}
  c.fillStyle='#8fd0ff';rr(c,-18,26,36,13,6);c.fill();outline(c);c.stroke();
  /* 스포일러·줄무늬 */
  c.fillStyle='#10131f';rr(c,-31,40,62,9,4);c.fill();
  c.fillStyle='#ffd23f';c.fillRect(-4,-46,8,92);
  /* 라이트 */
  c.fillStyle='#fff6bf';c.beginPath();c.arc(-16,-43,6,0,6.28);c.arc(16,-43,6,0,6.28);c.fill();outline(c);c.stroke();
  c.fillStyle='#ff2233';rr(c,-21,34,13,6,3);c.fill();rr(c,8,34,13,6,3);c.fill();
  if(opts.flame){c.fillStyle='#ffd23f';c.beginPath();c.moveTo(-12,50);c.lineTo(0,50+rnd(26,52));c.lineTo(12,50);c.closePath();c.fill();
   c.fillStyle='#ff7a00';c.beginPath();c.moveTo(-6,50);c.lineTo(0,50+rnd(16,34));c.lineTo(6,50);c.closePath();c.fill();}
  c.restore();
 }
 function traffic(c,e,t){car(c,e.x,e.y,e.col,Math.sin(t*2+e.seed)*0.03,{parcel:e.truck});}
 function boss(c,b,t){car(c,b.x,b.y,'#ffd23f',Math.sin(t*4)*0.14,{glow:true,flame:true});
  c.fillStyle='#111';c.font='900 11px sans-serif';c.textAlign='center';c.fillText('라이벌',b.x,b.y-58);}
 function fuelCan(c,x,y,t){var bob=Math.sin(t*5+x)*3;c.save();c.translate(x,y+bob);
  c.fillStyle='rgba(255,210,63,.3)';c.beginPath();c.arc(0,0,26+Math.sin(t*6)*4,0,6.28);c.fill();
  c.fillStyle='#ff3b5c';rr(c,-14,-17,28,34,6);c.fill();outline(c);c.stroke();
  c.fillStyle='#ffd23f';c.font='900 17px sans-serif';c.textAlign='center';c.fillText('⛽',0,6);c.restore();}
 function parcel(c,x,y,t){var bob=Math.sin(t*5)*3;c.save();c.translate(x,y+bob);
  c.fillStyle='rgba(55,224,139,.3)';c.beginPath();c.arc(0,0,27+Math.sin(t*6)*4,0,6.28);c.fill();
  c.fillStyle='#d99a4e';rr(c,-17,-15,34,30,4);c.fill();outline(c);c.stroke();
  c.strokeStyle='#8a5a24';c.lineWidth=4;c.beginPath();c.moveTo(0,-15);c.lineTo(0,15);c.moveTo(-17,0);c.lineTo(17,0);c.stroke();
  c.fillStyle='#37e08b';c.beginPath();c.arc(12,-13,9,0,6.28);c.fill();outline(c);c.stroke();
  c.fillStyle='#fff';c.font='900 11px sans-serif';c.textAlign='center';c.fillText('₩',12,-9);c.restore();}
 function cone(c,x,y){c.save();c.translate(x,y);c.fillStyle='#ff7a00';
  c.beginPath();c.moveTo(0,-17);c.lineTo(13,13);c.lineTo(-13,13);c.closePath();c.fill();outline(c);c.stroke();
  c.fillStyle='#fff';c.fillRect(-8,-1,16,6);c.fillStyle='#c75100';c.fillRect(-16,12,32,6);c.restore();}
 function ring(c,x,y,t,col){c.save();c.translate(x,y);
  c.strokeStyle=col||'#37e08b';c.lineWidth=6;c.setLineDash([12,8]);c.lineDashOffset=-t*60;
  c.beginPath();c.arc(0,0,40+Math.sin(t*5)*4,0,6.28);c.stroke();c.setLineDash([]);
  c.font='24px sans-serif';c.textAlign='center';c.fillText('📍',0,8);c.restore();}
 function garage(c,t){bg(c,t,t*24,DISTRICTS[0],null);car(c,W/2,610,'#1f7aff',-0.35,{glow:true,parcel:true});
  fuelCan(c,96,650,t);parcel(c,300,640,t);cone(c,86,540);cone(c,306,540);}
 return{bg:bg,car:car,traffic:traffic,boss:boss,fuel:fuelCan,parcel:parcel,cone:cone,ring:ring,garage:garage};
})();
window.GameSprites=GameSprites;
window.POINT_SPRITES=window.GameSprites;
})();
