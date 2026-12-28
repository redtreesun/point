/* 041-tower-of-dead shared sprites + FX, extracted from the original 041-tower-of-dead-ultra.html (read-only source). Constants copied from the same file. */
(function(){

const SLUG='tower-of-dead', NUM='041', KEY='point.041.tower-of-dead.v1';
const W=390,H=800, TOWER_X=195, TOP=300, GROUND=640, TW=90;
const CHAPTERS=[
  {name:'교외의 밤', sky:['#1b0f12','#3a1418'], accent:'#ff3b30', boss:'부패한 신부'},
  {name:'폐병원', sky:['#0c1a14','#1f3a2a'], accent:'#b6ff3b', boss:'수술대 거인'},
  {name:'잿빛 묘지', sky:['#0f0f1c','#2a2446'], accent:'#c58cff', boss:'묘지기 군주'}
];
const RELICS=[
  {id:'dmg', name:'녹슨 탄창 날', desc:'데미지 +1', apply:s=>s.dmg+=1},
  {id:'rel', name:'장전 스프링', desc:'장전 시간 -20%', apply:s=>s.reload*=0.8},
  {id:'multi', name:'삼중 발사대', desc:'3발 부채꼴 발사', apply:s=>s.multi=Math.min(3,s.multi+1)},
  {id:'pierce', name:'관통 못', desc:'적 1기 관통', apply:s=>s.pierce+=1},
  {id:'hp', name:'부적 붕대', desc:'최대 체력 +2', apply:s=>{s.maxhp+=2;s.hp+=2;}},
  {id:'coin', name:'금이빨 목걸이', desc:'코인 획득 +50%', apply:s=>s.coinMul*=1.5}
];
const ZTYPES={
  walker:{hp:1,spd:28,r:14,c:'#7aa86a',coin:1,name:'좀비'},
  runner:{hp:1,spd:60,r:11,c:'#b8d88a',coin:2,name:'질주 좀비'},
  brute:{hp:4,spd:18,r:22,c:'#4f6e4a',coin:5,name:'거한 좀비'},
  boss:{hp:40,spd:12,r:40,c:'#8a2b2b',coin:60,name:'보스'}
};

// ---------- save ----------

// ---------- GameSprites: ink-comic art ----------
const GameSprites={
  palette:{ink:'#0a0a0a',paper:'#ece2cc',blood:'#b5121b'},
  halftone(c,x,y,w,h,col,step=7){c.save();c.fillStyle=col;for(let yy=y;yy<y+h;yy+=step)for(let xx=x+((yy/step)%2)*step/2;xx<x+w;xx+=step){c.beginPath();c.arc(xx,yy,1.6,0,6.283);c.fill();}c.restore();},
  speedLines(c,cx,cy,r,n,col){c.save();c.strokeStyle=col;c.lineWidth=2;for(let i=0;i<n;i++){const a=i/n*6.283+Math.sin(i*9)*0.1;c.beginPath();c.moveTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);c.lineTo(cx+Math.cos(a)*(r+60),cy+Math.sin(a)*(r+60));c.stroke();}c.restore();},
  background(c,t,ch){
    const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,CHAPTERS[ch].sky[0]);g.addColorStop(1,CHAPTERS[ch].sky[1]);
    c.fillStyle=g;c.fillRect(0,0,W,H);
    // moon / sky ink wash
    c.save();c.fillStyle='rgba(236,226,204,.08)';c.beginPath();c.arc(320,110,46,0,6.283);c.fill();c.restore();
    this.halftone(c,0,0,W,H*0.6,'rgba(0,0,0,.35)',9);
    // ground
    c.fillStyle='#120d0c';c.fillRect(0,GROUND,W,H-GROUND);
    c.strokeStyle=this.palette.ink;c.lineWidth=4;c.beginPath();c.moveTo(0,GROUND);c.lineTo(W,GROUND);c.stroke();
    // cracked ground strokes
    c.strokeStyle='#2a1d1a';c.lineWidth=2;for(let i=0;i<14;i++){const x=(i*71)%W;c.beginPath();c.moveTo(x,GROUND+8+(i%3)*10);c.lineTo(x+18,GROUND+20+(i%4)*6);c.stroke();}
    // tombstones / props per chapter
    c.fillStyle='#1c1614';c.strokeStyle=this.palette.ink;c.lineWidth=3;
    for(let i=0;i<5;i++){const x=20+i*80+(ch*13)%20;c.beginPath();c.roundRect(x,GROUND-36,22,36,[10,10,0,0]);c.fill();c.stroke();}
  },
  tower(c,t,ch,hpRatio){
    const x=TOWER_X-TW/2, top=TOP, bottom=GROUND;
    c.save();c.fillStyle='#2b2220';c.strokeStyle=this.palette.ink;c.lineWidth=5;
    c.fillRect(x,top,TW,bottom-top);c.strokeRect(x,top,TW,bottom-top);
    this.halftone(c,x,top,TW,bottom-top,'rgba(0,0,0,.55)',6);
    // brick lines (ink)
    c.lineWidth=2;c.strokeStyle='#000';
    for(let yy=top+24;yy<bottom;yy+=24){c.beginPath();c.moveTo(x,yy);c.lineTo(x+TW,yy);c.stroke();}
    // top platform
    c.fillStyle='#4a3a34';c.fillRect(x-10,top-10,TW+20,12);c.strokeStyle=this.palette.ink;c.lineWidth=4;c.strokeRect(x-10,top-10,TW+20,12);
    // damage cracks
    if(hpRatio<0.6){c.strokeStyle=this.palette.blood;c.lineWidth=2;c.beginPath();c.moveTo(x+20,top+60);c.lineTo(x+40,top+100);c.lineTo(x+30,top+130);c.stroke();}
    c.restore();
  },
  survivor(c,t,x,y,aim,charge,flash){
    c.save();c.translate(x,y);
    // coat (ink)
    c.fillStyle='#1d2a3a';c.strokeStyle=this.palette.ink;c.lineWidth=4;
    c.beginPath();c.moveTo(-12,-40);c.lineTo(12,-40);c.lineTo(16,-6);c.lineTo(-16,-6);c.closePath();c.fill();c.stroke();
    // head
    c.fillStyle=this.palette.paper;c.beginPath();c.arc(0,-50,11,0,6.283);c.fill();c.stroke();
    c.fillStyle='#000';c.fillRect(-6,-52,4,3);c.fillRect(2,-52,4,3);
    // rifle along aim
    c.save();c.translate(0,-38);c.rotate(aim);c.fillStyle='#111';c.fillRect(0,-3,46,6);c.restore();
    if(flash){c.fillStyle='#ffd23b';c.beginPath();c.arc(Math.cos(aim)*50,-38+Math.sin(aim)*50,8,0,6.283);c.fill();}
    if(charge>0.05){c.strokeStyle='rgba(255,210,60,'+(0.3+charge*0.7)+')';c.lineWidth=3;c.beginPath();c.arc(0,-38,30+charge*10,-Math.PI,0);c.stroke();}
    c.restore();
  },
  zombie(c,t,type,x,y,flip,hit){
    const d=ZTYPES[type], s=d.r/14, wob=Math.sin(t*0.01+x)*3;
    c.save();c.translate(x,y);c.scale(flip?-s:s,s);
    c.fillStyle=hit?'#fff':d.c;c.strokeStyle=this.palette.ink;c.lineWidth=3/s;
    c.beginPath();c.ellipse(0,-14,9,12,0,0,6.283);c.fill();c.stroke();   // body
    c.beginPath();c.arc(2,-32,8,0,6.283);c.fill();c.stroke();              // head
    c.fillStyle='#ff2a2a';c.fillRect(4,-34,3,2);c.fillRect(-1,-34,3,2);     // eyes
    c.strokeStyle=d.c;c.lineWidth=4/s;c.beginPath();c.moveTo(-6,-10);c.lineTo(-14,-4+wob);c.moveTo(6,-10);c.lineTo(14,-2-wob);c.stroke();
    c.beginPath();c.moveTo(-4,0);c.lineTo(-8,12);c.moveTo(4,0);c.lineTo(8,12);c.stroke();
    c.restore();
  },
  projectile(c,x,y,a,col){c.save();c.strokeStyle=col;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x-Math.cos(a)*12,y-Math.sin(a)*12);c.stroke();c.restore();},
  icon(c,x,y,col){c.save();c.fillStyle=col;c.strokeStyle='#000';c.lineWidth=2;c.beginPath();c.arc(x,y,6,0,6.283);c.fill();c.stroke();c.restore();}
};
window.GameSprites=GameSprites;
// ---------- GameFX ----------
const parts=[]; let shake=0, hitstop=0;
const GameFX={
  burst(x,y,col,n=12){for(let i=0;i<n;i++){const a=Math.random()*6.283,s=40+Math.random()*160;parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-60,life:0.6,max:0.6,col});}},
  shake(a){shake=Math.max(shake,a);},
  hitstop(f){hitstop=Math.max(hitstop,f);},
  draw(c,dt){
    for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;if(p.life<=0){parts.splice(i,1);continue;}
      p.vy+=400*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.max(0,p.life/p.max);c.fillStyle=p.col;c.fillRect(p.x,p.y,4,4);}
    c.globalAlpha=1;
  }
};
window.GameFX=GameFX;
})();
