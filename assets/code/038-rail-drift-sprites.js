/* 038 레일 드리프트 GameSprites/GameFX (copied from /rooms/k9afe97b/files/038-rail-drift-ultra.html) */
(function(){
'use strict';
const W=390,H=800;
let shake=0;
const parts=[];

/* ---------- GameFX ---------- */
const GameFX={
  burst(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*150;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.5,max:0.5,col});}},
  shake(n){shake=Math.max(shake,n);},
  update(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0)parts.splice(i,1);}},
  draw(g){for(const p of parts){g.globalAlpha=Math.max(0,p.life/p.max);g.fillStyle=p.col;g.fillRect(p.x-2,p.y-2,4,4);}g.globalAlpha=1;}
};


/* ---------- GameSprites (ukiyo-e woodblock) ---------- */
const GameSprites={
  bg(g,t,z){
    const sky=g.createLinearGradient(0,0,0,H);
    const pal=[['#f6d7a7','#d9825a'],['#c8e1d0','#4f7d6a'],['#e9f1f7','#7d93b6']][Math.min(2,z-1)];
    sky.addColorStop(0,pal[0]);sky.addColorStop(1,pal[1]);g.fillStyle=sky;g.fillRect(0,0,W,H);
    g.fillStyle='#fff3e0';g.beginPath();g.arc(300,140,46,0,6.3);g.fill();g.strokeStyle='#111';g.lineWidth=2;g.stroke();
    g.fillStyle='rgba(20,20,40,.55)';
    for(let i=0;i<4;i++){const y=520+i*40;g.beginPath();g.moveTo(0,y);for(let x=0;x<=W;x+=30){g.quadraticCurveTo(x+15,y-18,x+30,y);}g.lineTo(W,H);g.lineTo(0,H);g.fill();}
    g.strokeStyle='#111';g.lineWidth=1;
    for(let x=-20;x<W+40;x+=40){for(let y=t*30%40;y<H;y+=40){g.beginPath();g.arc(x+(Math.floor(y/40)%2)*20,y,18,Math.PI,0);g.stroke();}}
  },
  ground(g,x0,y0,L){
    g.fillStyle='#5d4a3a';g.fillRect(0,0,W,H);
  },
  rail(g,pts,col){
    g.save();g.strokeStyle='#111';g.lineWidth=14;g.lineJoin='round';
    g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle=col;g.lineWidth=8;g.stroke();
    g.strokeStyle='#111';g.lineWidth=1.5;
    g.restore();
  },
  train(g,x,y,col,lean,ghost){
    g.save();g.translate(x,y);g.rotate(lean);
    const gr=g.createLinearGradient(-20,0,20,0);gr.addColorStop(0,col);gr.addColorStop(1,'#2b1a12');
    g.fillStyle=gr;g.strokeStyle='#111';g.lineWidth=3;
    g.beginPath();g.roundRect(-18,-30,36,60,8);g.fill();g.stroke();
    g.fillStyle='#f3e6c8';g.fillRect(-12,-22,24,10);
    g.strokeStyle='#111';g.lineWidth=1.2;for(let i=-10;i<=10;i+=5){g.beginPath();g.moveTo(i,-10);g.lineTo(i,26);g.stroke();}
    g.fillStyle='#ffd166';g.fillRect(-8,-34,16,6);g.strokeStyle='#111';g.strokeRect(-8,-34,16,6);
    if(ghost){g.globalAlpha=0.4;g.fillStyle='#fff';g.fillRect(-18,-30,36,60);g.globalAlpha=1;}
    g.restore();
  },
  rock(g,o){
    g.save();g.translate(o.x,o.y);g.fillStyle='#8a7f72';g.strokeStyle='#111';g.lineWidth=2.5;
    g.beginPath();g.moveTo(-o.r,0);g.lineTo(-o.r*0.5,-o.r*0.9);g.lineTo(o.r*0.4,-o.r);g.lineTo(o.r,-o.r*0.2);g.lineTo(o.r*0.6,o.r*0.8);g.lineTo(-o.r*0.6,o.r*0.9);g.closePath();g.fill();g.stroke();
    g.fillStyle='#4a4238';g.beginPath();g.moveTo(-o.r*0.2,-o.r*0.1);g.lineTo(o.r*0.4,-o.r*0.5);g.lineTo(o.r*0.2,o.r*0.2);g.fill();
    g.restore();
  },
  cow(g,o){
    g.save();g.translate(o.x,o.y);g.fillStyle='#fff';g.strokeStyle='#111';g.lineWidth=2.5;
    g.beginPath();g.ellipse(0,0,20,12,0,0,6.3);g.fill();g.stroke();
    g.fillStyle='#111';g.beginPath();g.ellipse(-6,-2,5,4,0,0,6.3);g.fill();g.beginPath();g.ellipse(7,3,6,4,0,0,6.3);g.fill();
    g.restore();
  },
  coin(g,c){
    g.save();g.translate(c.x,c.y);g.rotate(c.t*3);g.fillStyle='#e8b04a';g.strokeStyle='#111';g.lineWidth=2;
    g.beginPath();g.arc(0,0,8,0,6.3);g.fill();g.stroke();g.fillStyle='#111';g.fillRect(-1.5,-4,3,8);
    g.restore();
  }
};

window.GameSprites=GameSprites;
window.GameFX=GameFX;
})();
