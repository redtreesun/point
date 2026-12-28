/* 043-campfire-woods shared sprites + FX, extracted from the original 043-campfire-woods-ultra.html (read-only source). Constants copied from the same file. */
(function(){

const NUM='043', SLUG='campfire-woods', KEY='point.043.campfire-woods.v1';
const W=390,H=800, CAMP={x:195,y:400,r:34};
const SEASONS=[
  {name:'봄 숲', g:['#2f5a2a','#3e7a36'], tree:'#5ea35a', blossom:'#f7b6d2', tint:'rgba(255,200,230,.06)'},
  {name:'여름 숲', g:['#24502a','#2e6b30'], tree:'#2f8a3c', blossom:'#ffe08a', tint:'rgba(255,240,160,.05)'},
  {name:'겨울 숲', g:['#3a4e5c','#5b7585'], tree:'#8fb2c4', blossom:'#ffffff', tint:'rgba(200,230,255,.08)'}
];
const RELICS=[
  {id:'axe', name:'날선 도끼', desc:'도끼 피해 +1', apply:s=>s.dmg+=1},
  {id:'coat', name:'털외투', desc:'최대 HP +2', apply:s=>{s.maxhp+=2;s.hp+=2;}},
  {id:'fire', name:'모닥불 봉화', desc:'캠프 회복 +1/초', apply:s=>s.campRegen+=1},
  {id:'wall', name:'튼튼한 통나무', desc:'벽 내구 2배', apply:s=>s.wallHp*=2},
  {id:'wood', name:'목수의 손', desc:'나무 수확량 +1', apply:s=>s.woodMul+=1},
  {id:'swift', name:'가벼운 신발', desc:'이동속도 +20%', apply:s=>s.spd*=1.2}
];
const ENEMY={wolf:{hp:2,spd:70,r:14,c:'#7a6e62',name:'늑대'},bear:{hp:6,spd:45,r:20,c:'#6b4a2e',name:'곰'},boss:{hp:40,spd:35,r:34,c:'#3a2a20',name:'숲의 왕'}};


// ---------- GameSprites: storybook pixel ----------
const GameSprites={
  palette:{ink:'#1a120a',paper:'#f3ead2',axe:'#c8c8c0'},
  pix(c,x,y,px,rows,pal){ rows.forEach((r,j)=>{ for(let i=0;i<r.length;i++){ const ch=r[i]; if(ch!=='.'&&pal[ch]){ c.fillStyle=pal[ch]; c.fillRect(x+i*px,y+j*px,px,px);} } }); },
  ground(c,t,ch){
    const S=SEASONS[ch]; const g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,S.g[0]); g.addColorStop(1,S.g[1]); c.fillStyle=g; c.fillRect(0,0,W,H);
    c.fillStyle=S.tint; c.fillRect(0,0,W,H);
    for(let i=0;i<120;i++){ const x=(i*97)%W, y=(i*181)%H; c.fillStyle='rgba(0,0,0,.12)'; c.fillRect(x,y,3,2); c.fillStyle='rgba(255,255,220,.08)'; c.fillRect(x+4,y+1,2,2); }
  },
  tree(c,x,y,ch,hp){
    const S=SEASONS[ch]; c.save(); c.translate(x,y);
    c.fillStyle='#4a3121'; c.fillRect(-4,-4,8,16); c.strokeStyle=this.palette.ink; c.lineWidth=2; c.strokeRect(-4,-4,8,16);
    c.fillStyle=S.tree; c.strokeStyle=this.palette.ink; c.lineWidth=3; c.beginPath(); c.arc(0,-12,16,0,6.283); c.fill(); c.stroke();
    c.fillStyle=S.blossom; for(let i=0;i<5;i++){ c.beginPath(); c.arc(Math.cos(i*1.3)*9,-12+Math.sin(i*2.1)*7,2.5,0,6.283); c.fill(); }
    if(hp<3){ c.strokeStyle=this.palette.ink; c.beginPath(); c.moveTo(-6,-20); c.lineTo(2,-6); c.stroke(); }
    c.restore();
  },
  hero(c,t,x,y,face,swing,hpRatio){
    c.save(); c.translate(x,y);
    c.fillStyle='#8a4a2a'; c.strokeStyle=this.palette.ink; c.lineWidth=3; c.beginPath(); c.roundRect(-10,-8,20,22,4); c.fill(); c.stroke();
    c.fillStyle='#f0c9a0'; c.beginPath(); c.arc(0,-16,9,0,6.283); c.fill(); c.stroke();
    c.fillStyle='#3a2a1a'; c.beginPath(); c.arc(0,-20,9,Math.PI,0); c.fill();
    c.fillStyle='#000'; c.fillRect(face*3-3,-17,3,3);
    c.save(); c.rotate(face*(swing*1.6-0.8)); c.fillStyle='#5a3a20'; c.fillRect(-1,-4,2,22); c.fillStyle=this.palette.axe; c.beginPath(); c.moveTo(0,-4); c.lineTo(face*9,-8); c.lineTo(face*9,2); c.lineTo(0,4); c.fill(); c.stroke(); c.restore();
    c.restore();
  },
  wood(c,x,y,hp,max){ c.save(); c.translate(x,y); c.fillStyle='#a06a3a'; c.strokeStyle=this.palette.ink; c.lineWidth=2; c.fillRect(-14,-6,28,12); c.strokeRect(-14,-6,28,12); c.fillStyle='#e0b080'; c.fillRect(-14,-6,4,12); c.fillStyle='#000'; c.fillRect(-14,-6,28*(hp/max),2); c.restore(); },
  enemy(c,t,type,x,y,hit){
    const d=ENEMY[type]; c.save(); c.translate(x,y);
    c.fillStyle=hit?'#fff':d.c; c.strokeStyle=this.palette.ink; c.lineWidth=3;
    c.beginPath(); c.ellipse(0,0,d.r,d.r*0.75,0,0,6.283); c.fill(); c.stroke();
    if(type==='wolf'){ c.beginPath(); c.moveTo(-d.r*0.6,-d.r*0.5); c.lineTo(-d.r*0.3,-d.r*1.3); c.lineTo(0,-d.r*0.6); c.fill(); c.stroke(); }
    c.fillStyle='#ffd27a'; c.fillRect(-6,-3,3,3); c.fillRect(3,-3,3,3);
    c.restore();
  },
  campfire(c,t,hpRatio){
    c.save(); c.translate(CAMP.x,CAMP.y);
    c.fillStyle='rgba(255,140,40,.25)'; c.beginPath(); c.arc(0,0,CAMP.r+10+Math.sin(t*6)*3,0,6.283); c.fill();
    c.fillStyle='#5a3a20'; c.strokeStyle=this.palette.ink; c.lineWidth=3;
    for(let i=0;i<4;i++){ c.save(); c.rotate(i*Math.PI/4+0.4); c.fillRect(-3,-16,6,26); c.strokeRect(-3,-16,6,26); c.restore(); }
    const f=8+Math.sin(t*9)*3; c.fillStyle='#ff8a2a'; c.beginPath(); c.moveTo(-9,4); c.quadraticCurveTo(0,-f*2,9,4); c.fill(); c.fillStyle='#ffe08a'; c.beginPath(); c.moveTo(-4,4); c.quadraticCurveTo(0,-f,4,4); c.fill();
    c.restore();
  },
  wall(c,x,y,hp,max){ c.save(); c.translate(x,y); c.fillStyle='#8a5a30'; c.strokeStyle=this.palette.ink; c.lineWidth=2; for(let i=0;i<3;i++){ c.beginPath(); c.roundRect(-18,-12+i*8,36,7,3); c.fill(); c.stroke(); } c.fillStyle='#000'; c.fillRect(-18,-22,36*(hp/max),3); c.restore(); },
  coin(c,x,y){ c.fillStyle='#ffd27a'; c.strokeStyle=this.palette.ink; c.lineWidth=2; c.beginPath(); c.arc(x,y,5,0,6.283); c.fill(); c.stroke(); },
  ring(c,x,y,r,col){ c.save(); c.strokeStyle=col; c.lineWidth=4; c.beginPath(); c.arc(x,y,r,0,6.283); c.stroke(); c.restore(); }
};
window.GameSprites=GameSprites;
// ---------- GameFX ----------
const parts=[]; let shake=0, shakeAmt=0;
const GameFX={
  burst(x,y,col,n=10){ for(let i=0;i<n;i++){ const a=Math.random()*6.283,s=40+Math.random()*120; parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:0.5,max:0.5,col}); } },
  shake(a){ shake=Math.max(shake,a); },
  draw(c){ for(let i=parts.length-1;i>=0;i--){ const p=parts[i]; p.life-=0.016; if(p.life<=0){ parts.splice(i,1); continue; } p.x+=p.vx*0.016; p.y+=p.vy*0.016; c.globalAlpha=p.life/p.max; c.fillStyle=p.col; c.fillRect(p.x,p.y,4,4); } c.globalAlpha=1; },
  tick(dt){ if(shake>0) shake=Math.max(0,shake-dt*18); shakeAmt=shake; }
};
window.GameFX=GameFX;
})();
