/* 036 갤럭시 플릿 GameSprites/GameFX (copied from /rooms/k9afe97b/files/036-galaxy-fleet-ultra.html) */
(function(){
'use strict';
const W=390,H=800;
let shake=0;
const stars=Array.from({length:70},()=>({x:Math.random()*W,y:Math.random()*H,s:0.3+Math.random()*1.4}));
const BOSSES=[{name:'드레드노트',hp:110,c:'#7d8fb0'},{name:'하이브 퀸',hp:160,c:'#5fd47a'},{name:'성운 간수',hp:220,c:'#b16bff'}];
/* ---------- GameFX ---------- */
const parts=[];
const GameFX={
  spark(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*160;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.5,max:0.5,col});}},
  shake(n){shake=Math.max(shake,n);},
  update(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0)parts.splice(i,1);}},
  draw(g){for(const p of parts){g.globalAlpha=Math.max(0,p.life/p.max);g.fillStyle=p.col;g.fillRect(p.x-2,p.y-2,4,4);}g.globalAlpha=1;}
};


/* ---------- GameSprites (cel-shaded) ---------- */
const GameSprites={
  bg(g,t,z){
    const gr=g.createLinearGradient(0,0,0,H);
    const pal=[['#0b0d2a','#2b1450'],['#0a1a2e','#0e4050'],['#1a0a2e','#5a1040'],['#050510','#2a0a40']][Math.min(3,z-1)||0];
    gr.addColorStop(0,pal[0]);gr.addColorStop(1,pal[1]);g.fillStyle=gr;g.fillRect(0,0,W,H);
    for(let i=0;i<3;i++){const cx=(i*170+t*6)%(W+200)-100,cy=180+i*240;
      const rg=g.createRadialGradient(cx,cy,10,cx,cy,170);rg.addColorStop(0,'rgba(255,120,200,.22)');rg.addColorStop(1,'rgba(255,120,200,0)');
      g.fillStyle=rg;g.fillRect(0,0,W,H);}
    g.fillStyle='#fff';
    for(const s of stars){g.globalAlpha=0.5+0.5*s.s/1.7;g.fillRect(s.x,s.y,s.s*1.4,s.s*1.4);}
    g.globalAlpha=1;
  },
  ship(g,x,y,merge){
    g.save();g.translate(x,y);
    g.fillStyle='rgba(120,220,255,.85)';g.beginPath();g.moveTo(-6,14);g.lineTo(0,24+Math.random()*8);g.lineTo(6,14);g.fill();
    const gr=g.createLinearGradient(-20,0,20,0);gr.addColorStop(0,'#2a6bb0');gr.addColorStop(.5,'#9fe8ff');gr.addColorStop(1,'#1b3f7a');
    g.fillStyle=gr;g.beginPath();g.moveTo(0,-24);g.lineTo(18,12);g.lineTo(0,6);g.lineTo(-18,12);g.closePath();g.fill();
    g.lineWidth=2.5;g.strokeStyle='#0a0f22';g.stroke();
    g.fillStyle='rgba(10,20,60,.4)';g.beginPath();g.moveTo(0,-24);g.lineTo(18,12);g.lineTo(0,2);g.fill();
    g.fillStyle='#ffd166';g.beginPath();g.arc(0,-4,4,0,6.3);g.fill();g.stroke();
    if(merge){g.fillStyle='#ff6b9a';g.beginPath();g.moveTo(-18,10);g.lineTo(-30,18);g.lineTo(-16,2);g.fill();g.stroke();
      g.beginPath();g.moveTo(18,10);g.lineTo(30,18);g.lineTo(16,2);g.fill();g.stroke();}
    g.restore();
  },
  scout(g,e){
    g.save();g.translate(e.x,e.y);g.rotate(Math.sin(e.t*3)*0.25);
    const gr=g.createRadialGradient(-4,-4,2,0,0,16);gr.addColorStop(0,'#ffe29a');gr.addColorStop(1,'#d9573b');
    g.fillStyle=gr;g.beginPath();g.ellipse(0,0,15,9,0,0,6.3);g.fill();g.lineWidth=2;g.strokeStyle='#120a0a';g.stroke();
    g.fillStyle='#2b0d0d';g.beginPath();g.ellipse(0,3,15,4,0,0,3.14);g.fill();
    g.fillStyle='#fff';g.fillRect(-3,-3,6,3);g.restore();
  },
  gunner(g,e,ang){
    g.save();g.translate(e.x,e.y);
    const gr=g.createLinearGradient(-16,0,16,0);gr.addColorStop(0,'#4d5b78');gr.addColorStop(.5,'#c3cde6');gr.addColorStop(1,'#2a3350');
    g.fillStyle=gr;g.fillRect(-16,-12,32,22);g.lineWidth=2;g.strokeStyle='#070a14';g.strokeRect(-16,-12,32,22);
    g.save();g.rotate(ang||Math.PI/2);g.fillStyle='#222';g.fillRect(-3,0,6,18);g.restore();
    g.fillStyle='#ff4d6d';g.fillRect(-4,-4,8,4);g.restore();
  },
  mine(g,e){
    g.save();g.translate(e.x,e.y);g.rotate(e.t*1.5);
    g.strokeStyle='#120a14';g.lineWidth=2;g.fillStyle='#ffb347';
    for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(Math.cos(a)*9,Math.sin(a)*9);g.lineTo(Math.cos(a)*17,Math.sin(a)*17);g.stroke();}
    const gr=g.createRadialGradient(-3,-3,1,0,0,12);gr.addColorStop(0,'#ffe9a8');gr.addColorStop(1,'#a0461a');
    g.fillStyle=gr;g.beginPath();g.arc(0,0,11,0,6.3);g.fill();g.stroke();g.restore();
  },
  boss(g,e){
    g.save();g.translate(e.x,e.y);const c=BOSSES[e.kind].c;
    const gr=g.createLinearGradient(-60,0,60,0);gr.addColorStop(0,'#1b2030');gr.addColorStop(.5,c);gr.addColorStop(1,'#0b0d18');
    g.fillStyle=gr;g.lineWidth=3;g.strokeStyle='#050608';
    if(e.kind===0){g.beginPath();g.moveTo(-60,10);g.lineTo(-30,-30);g.lineTo(30,-30);g.lineTo(60,10);g.lineTo(0,30);g.closePath();g.fill();g.stroke();
      g.fillStyle='#ffd166';g.beginPath();g.arc(0,-2,9,0,6.3);g.fill();g.stroke();}
    else if(e.kind===1){g.beginPath();for(let i=0;i<6;i++){const a=i/6*6.28+0.5;g.lineTo(Math.cos(a)*48,Math.sin(a)*40);}g.closePath();g.fill();g.stroke();
      g.fillStyle='#e8ffe0';for(let i=-2;i<=2;i++){g.beginPath();g.arc(i*16,0,6,0,6.3);g.fill();g.stroke();}}
    else{g.beginPath();g.arc(0,0,44,0,6.3);g.fill();g.stroke();g.strokeStyle='#e0b3ff';g.lineWidth=5;g.beginPath();g.arc(0,0,30,e.t,e.t+4);g.stroke();
      g.fillStyle='#fff';g.beginPath();g.arc(0,0,8,0,6.3);g.fill();}
    g.restore();
  }
};

window.GameSprites=GameSprites;
window.GameFX=GameFX;
})();
