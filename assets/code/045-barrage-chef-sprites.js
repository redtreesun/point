/* 045-barrage-chef shared sprites + FX, extracted from the original 045-barrage-chef-ultra.html (read-only source). Constants copied from the same file. */
(function(){

const NUM='045', SLUG='barrage-chef', KEY='point.045.barrage-chef.v1';
const W=390,H=800, CHEF_Y=700;
const KITCHENS=[
  {name:'동네 식당', bg:['#ffb3c7','#ffe14f'], dot:'#ff4fa0', ink:'#111'},
  {name:'야시장', bg:['#4fd1ff','#ff9f4f'], dot:'#1a1a1a', ink:'#111'},
  {name:'우주 주방', bg:['#2a1b5a','#ff4fa0'], dot:'#ffe14f', ink:'#fff'}
];
const RELICS=[
  {id:'knife', name:'칼날 숫돌', desc:'식재료 피해 +1', apply:s=>s.dmg+=1},
  {id:'spice', name:'비법 양념', desc:'발사 속도 +30%', apply:s=>s.rate*=1.3},
  {id:'apron', name:'두꺼운 앞치마', desc:'최대 HP +2', apply:s=>{s.maxhp+=2;s.hp+=2;}},
  {id:'twin', name:'쌍둥이 국자', desc:'2갈래 발사', apply:s=>s.shots=Math.min(3,s.shots+1)},
  {id:'dash', name:'재빠른 신발', desc:'이동 속도 +25%', apply:s=>s.spd*=1.25},
  {id:'sauce', name:'마법 소스', desc:'명중 시 소량 회복', apply:s=>s.heal+=1}
];
const ENEMY={fly:{hp:2,r:14,c:'#ff4f6e',name:'날파리 손님'},grill:{hp:5,r:20,c:'#ffb020',name:'화구 오븐'},boss:{hp:60,r:42,c:'#7a2bd6',name:'미식 평론가'}};


// ---------- GameSprites: food pop-art ----------
const GameSprites={
  palette:{ink:'#111',pink:'#ff4fa0',yellow:'#ffe14f'},
  halftone(c,x,y,w,h,col,step){ c.save(); c.fillStyle=col; for(let yy=y;yy<y+h;yy+=step) for(let xx=x+((yy/step|0)%2)*step/2;xx<x+w;xx+=step){ c.beginPath(); c.arc(xx,yy,step*0.22,0,6.283); c.fill(); } c.restore(); },
  kitchen(c,t,k){
    const K=KITCHENS[k]; const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,K.bg[0]); g.addColorStop(1,K.bg[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
    this.halftone(c,0,0,W,H,K.dot+'33',14);
    // counter
    c.fillStyle='#fff'; c.strokeStyle=this.palette.ink; c.lineWidth=5; c.fillRect(0,CHEF_Y+34,W,60); c.strokeRect(0,CHEF_Y+34,W,60);
    c.fillStyle=this.palette.yellow; for(let i=0;i<8;i++){ c.beginPath(); c.arc(24+i*50,CHEF_Y+60,10,0,6.283); c.fill(); c.stroke(); }
  },
  chef(c,t,x,y,hpRatio,face){
    c.save(); c.translate(x,y);
    c.fillStyle='#fff'; c.strokeStyle=this.palette.ink; c.lineWidth=4; c.beginPath(); c.roundRect(-20,-26,40,44,8); c.fill(); c.stroke();
    c.beginPath(); c.arc(0,-40,16,0,6.283); c.fill(); c.stroke();
    c.fillStyle=this.palette.pink; c.beginPath(); c.moveTo(-18,-46); c.lineTo(-8,-64); c.lineTo(0,-50); c.lineTo(8,-64); c.lineTo(18,-46); c.fill(); c.stroke();
    c.fillStyle='#111'; c.beginPath(); c.arc(face*4,-40,2.5,0,6.283); c.fill();
    c.fillStyle=this.palette.yellow; c.fillRect(20,-6,6,30); c.strokeRect(20,-6,6,30);
    c.restore();
    c.fillStyle='#000'; c.fillRect(x-24,y+30,48,6); c.fillStyle=this.palette.pink; c.fillRect(x-24,y+30,48*hpRatio,6);
  },
  enemy(c,t,type,x,y,hit){
    const d=ENEMY[type]; c.save(); c.translate(x,y); c.rotate(Math.sin(t*4+x)*0.2);
    c.fillStyle=hit?'#fff':d.c; c.strokeStyle=this.palette.ink; c.lineWidth=4;
    if(type==='fly'){ c.beginPath(); c.arc(0,0,d.r,0,6.283); c.fill(); c.stroke(); c.fillStyle='rgba(255,255,255,.7)'; c.beginPath(); c.ellipse(-6,-12,8,5,0,0,6.283); c.fill(); c.stroke(); }
    else if(type==='grill'){ c.fillRect(-d.r,-d.r*0.7,d.r*2,d.r*1.4); c.strokeRect(-d.r,-d.r*0.7,d.r*2,d.r*1.4); c.fillStyle='#111'; for(let i=-2;i<=2;i++) c.fillRect(i*8-2,-6,3,12); }
    else { c.beginPath(); for(let i=0;i<10;i++){ const a=i/10*6.283, rr=d.r*(i%2?0.7:1); c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr); } c.closePath(); c.fill(); c.stroke(); c.fillStyle=this.palette.yellow; c.fillRect(-10,-6,20,6); }
    c.restore();
  },
  ingredient(c,t,x,y,col,kind){
    c.save(); c.translate(x,y); c.rotate(t*6+x);
    c.fillStyle=col; c.strokeStyle=this.palette.ink; c.lineWidth=3;
    if(kind==='bolt'){ c.beginPath(); c.arc(0,0,7,0,6.283); c.fill(); c.stroke(); } else { c.beginPath(); c.ellipse(0,0,10,6,0,0,6.283); c.fill(); c.stroke(); }
    c.restore();
  },
  enemyShot(c,x,y,col){ c.save(); c.fillStyle=col; c.strokeStyle=this.palette.ink; c.lineWidth=2; c.beginPath(); c.arc(x,y,5,0,6.283); c.fill(); c.stroke(); c.restore(); },
  pop(c,x,y,col,t){ c.save(); c.fillStyle=col; c.strokeStyle=this.palette.ink; c.lineWidth=3; c.beginPath(); c.arc(x,y,6+t*30,0,6.283); c.globalAlpha=Math.max(0,1-t); c.fill(); c.stroke(); c.restore(); }
};
window.GameSprites=GameSprites;
// ---------- GameFX ----------
const parts=[]; let shake=0, shakeAmt=0;
const GameFX={
  burst(x,y,col,n=10){ for(let i=0;i<n;i++){ const a=Math.random()*6.283,s=50+Math.random()*150; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.5,max:0.5,col}); } },
  shake(a){ shake=Math.max(shake,a); },
  draw(c){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=0.016; if(p.life<=0){ parts.splice(i,1); continue; } p.x+=p.vx*0.016; p.y+=p.vy*0.016; c.globalAlpha=p.life/p.max; c.fillStyle=p.col; c.fillRect(p.x,p.y,5,5); } c.globalAlpha=1; },
  tick(dt){ if(shake>0) shake=Math.max(0,shake-dt*18); shakeAmt=shake; }
};
window.GameFX=GameFX;
})();
