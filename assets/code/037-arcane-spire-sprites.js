/* 037 아케인 스파이어 GameSprites/GameFX (copied from /rooms/k9afe97b/files/037-arcane-spire-ultra.html) */
(function(){
'use strict';
const W=390,H=800;
let shake=0;
const parts=[];
const stars=Array.from({length:50},()=>({x:Math.random()*W,y:Math.random()*H,s:0.3+Math.random()*1.3}));
let glass=null,glassZone=0;
const frozen=new Map();
const TYPES={fire:{name:'화염진',cost:30,rate:0.7,range:92,dmg:4,col:'#ff7a3d'},frost:{name:'빙결진',cost:40,rate:1.0,range:88,dmg:2,col:'#7fe3ff'},bolt:{name:'뇌격진',cost:50,rate:1.25,range:120,dmg:5,col:'#ffe066'}};
const BOSSES=[{name:'돌 골렘',hp:200,c:'#9b8c7a'},{name:'서리 와이번',hp:320,c:'#8fd8ff'},{name:'합창의 리치',hp:450,c:'#c79bff'}];
const PATH=[[-20,120],[370,120],[370,190],[20,190],[20,260],[370,260],[370,330],[20,330],[20,760]];
/* ---------- GameFX ---------- */
const GameFX={
  burst(x,y,col,n){for(let i=0;i<n;i++){const a=Math.random()*6.28,v=40+Math.random()*130;parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,life:0.6,max:0.6,col});}},
  shake(n){shake=Math.max(shake,n);},
  update(dt){for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;if(p.life<=0)parts.splice(i,1);}},
  draw(g){for(const p of parts){g.globalAlpha=Math.max(0,p.life/p.max);g.fillStyle=p.col;g.fillRect(p.x-2,p.y-2,4,4);}g.globalAlpha=1;}
};


/* ---------- GameSprites (stained glass + magic circles) ---------- */
function buildGlass(z){
  const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const pal=[['#5b2a86','#c9457a','#2f6fb8','#e0a53a'],['#1c5a7a','#3aa6a0','#2a4a9a','#8ad1e0'],['#4a1a5a','#9a2e6a','#5b2fa0','#e07aa8'],['#2a1040','#6a2a7a','#1a3a6a','#c08aff']][Math.min(3,z-1)];
  const cols=9,rows=15,pts=[];
  for(let j=0;j<=rows;j++){pts[j]=[];for(let i=0;i<=cols;i++){pts[j][i]=[i*W/cols+(Math.random()-0.5)*26,j*H/rows+(Math.random()-0.5)*26];}}
  for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){
    const a=pts[j][i],b=pts[j][i+1],cc=pts[j+1][i],d=pts[j+1][i+1];
    const tris=[[a,b,cc],[b,d,cc]];
    tris.forEach((t,k)=>{x.beginPath();x.moveTo(t[0][0],t[0][1]);x.lineTo(t[1][0],t[1][1]);x.lineTo(t[2][0],t[2][1]);x.closePath();
      const gr=x.createLinearGradient(t[0][0],t[0][1],t[2][0],t[2][1]);const col=pal[(i+j+k)%4];
      gr.addColorStop(0,col);gr.addColorStop(1,pal[(i*3+j+k+1)%4]);x.fillStyle=gr;x.globalAlpha=0.55;x.fill();x.globalAlpha=1;
      x.strokeStyle='#120a1e';x.lineWidth=3;x.stroke();});
  }
  return c;
}
const GameSprites={
  bg(g,t,z){
    if(!glass||glassZone!==z){glass=buildGlass(z);glassZone=z;}
    g.drawImage(glass,0,0);
    const dark=g.createLinearGradient(0,0,0,H);dark.addColorStop(0,'rgba(10,6,20,.35)');dark.addColorStop(1,'rgba(10,6,20,.6)');g.fillStyle=dark;g.fillRect(0,0,W,H);
    g.fillStyle='#fff';for(const s of stars){g.globalAlpha=0.15+0.25*Math.abs(Math.sin(t*2+s.x));g.fillRect(s.x,s.y,s.s*1.2,s.s*1.2);}g.globalAlpha=1;
  },
  path(g){
    g.save();g.strokeStyle='#2a1640';g.lineWidth=34;g.lineJoin='round';g.beginPath();
    PATH.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
    g.strokeStyle='#6d4aa0aa';g.lineWidth=2;g.setLineDash([8,6]);g.stroke();g.restore();
  },
  cell(g,x,y,free){
    g.save();g.fillStyle=free?'#ffffff1a':'#00000033';g.strokeStyle=free?'#d9b8ff88':'#0006';g.lineWidth=1.5;
    g.setLineDash(free?[4,4]:[]);g.fillRect(x-26,y-26,52,52);g.strokeRect(x-26,y-26,52,52);g.restore();
  },
  tower(g,tw,t){
    const d=TYPES[tw.type];const L=tw.lv;
    g.save();g.translate(tw.x,tw.y);
    const fr=frozen.has(tw);
    const gr=g.createRadialGradient(0,0,4,0,0,26);gr.addColorStop(0,'#fff');gr.addColorStop(0.4,d.col);gr.addColorStop(1,'#1a1030');
    g.fillStyle=gr;g.beginPath();g.arc(0,0,22,0,6.3);g.fill();g.lineWidth=2.5;g.strokeStyle='#0c0716';g.stroke();
    g.rotate(t*(fr?0.2:1.4));
    g.strokeStyle=fr?'#bff3ff':d.col;g.lineWidth=2;
    for(let i=0;i<8;i++){const a=i/8*6.28;g.beginPath();g.moveTo(Math.cos(a)*18,Math.sin(a)*18);g.lineTo(Math.cos(a)*24,Math.sin(a)*24);g.stroke();}
    g.rotate(-t*2.8);g.strokeStyle='#ffffff99';g.beginPath();g.arc(0,0,12,0,4.4);g.stroke();
    g.restore();
    g.fillStyle='#fff';g.font='bold 10px system-ui';g.textAlign='center';g.fillText('Lv'+L,tw.x,tw.y+36);
  },
  goblin(g,e){
    g.save();g.translate(e.x,e.y);const bob=Math.sin(e.t*12)*2;g.translate(0,bob);
    const gr=g.createLinearGradient(-10,-10,10,10);gr.addColorStop(0,'#9be36a');gr.addColorStop(1,'#2d5a22');
    g.fillStyle=gr;g.beginPath();g.ellipse(0,0,10,12,0,0,6.3);g.fill();g.lineWidth=2;g.strokeStyle='#0a1a06';g.stroke();
    g.fillStyle='#ff4d4d';g.fillRect(-5,-4,3,3);g.fillRect(2,-4,3,3);
    g.restore();
  },
  knight(g,e){
    g.save();g.translate(e.x,e.y);
    const gr=g.createLinearGradient(-14,-14,14,14);gr.addColorStop(0,'#eef3ff');gr.addColorStop(.5,'#8a97b8');gr.addColorStop(1,'#2c3550');
    g.fillStyle=gr;g.fillRect(-13,-15,26,30);g.lineWidth=2.5;g.strokeStyle='#080b14';g.strokeRect(-13,-15,26,30);
    g.fillStyle='#120b1e';g.fillRect(-8,-6,16,4);
    g.restore();
  },
  boss(g,e){
    g.save();g.translate(e.x,e.y);const c=BOSSES[e.kind].c;
    const gr=g.createRadialGradient(-10,-10,8,0,0,50);gr.addColorStop(0,'#fff');gr.addColorStop(.35,c);gr.addColorStop(1,'#120a1e');
    g.fillStyle=gr;g.lineWidth=3;g.strokeStyle='#060410';
    g.beginPath();g.arc(0,0,36,0,6.3);g.fill();g.stroke();
    g.strokeStyle='#ffffffaa';g.lineWidth=2;g.beginPath();g.arc(0,0,26,e.t,e.t+3.6);g.stroke();
    g.restore();
  },
  shot(g,s){
    g.save();g.strokeStyle=TYPES[s.type].col;g.lineWidth=s.type==='bolt'?3:2;g.globalAlpha=Math.max(0,s.life/0.15);
    g.beginPath();g.moveTo(s.x1,s.y1);g.lineTo(s.x2,s.y2);g.stroke();g.restore();
  }
};

window.GameSprites=GameSprites;
window.GameFX=GameFX;
})();
