/* POINT STUDIO — 073 마법 소녀 연대 v4 · 스프라이트 코드 (v4에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg,girl,shadow,boss}(ctx,...) · window.POINT_GIRLS */
(function(){
var W=390,H=800;
var PAL=["#1a0b2e","#ff77e1","#fff176","#7b2cbf","#4cc9f0"];
function rnd(a,b){return a+Math.random()*(b-a);}
var GIRLS=[
{id:'luna', nm:'루나', form:'달빛 변신', el:'달', rar:'SR', hair:'#cdb4ff', dress:'#7b2cbf', acc:'#fff176', hp:64, atk:13, skill:'문라이트 빔', sk:'dmg2', skd:'적 1명에게 공격력×2.2 피해'},
{id:'stella',nm:'스텔라',form:'별빛 변신',el:'별', rar:'SR', hair:'#ffd93d', dress:'#ff9f1c', acc:'#fff', hp:56, atk:15, skill:'메테오 샤워', sk:'aoe', skd:'모든 적에게 공격력×1.1 피해'},
{id:'flora', nm:'플로라',form:'꽃잎 변신',el:'꽃', rar:'R', hair:'#ff9ecb', dress:'#ff5a8a', acc:'#7bffcb', hp:60, atk:11, skill:'블룸 힐링', sk:'heal', skd:'아군 전체 체력 22 회복'},
{id:'yuki',  nm:'유키',  form:'눈꽃 변신',el:'눈', rar:'R', hair:'#dff6ff', dress:'#4cc9f0', acc:'#fff', hp:58, atk:12, skill:'프리즈 실드', sk:'shield', skd:'아군 전체 보호막 16 + 적 공격력↓'},
{id:'iris',  nm:'아이리스',form:'무지개 변신',el:'무지개',rar:'UR',hair:'#ff77e1',dress:'#b537f2',acc:'#fff176',hp:72,atk:17,skill:'레인보우 버스트',sk:'aoe2',skd:'모든 적에게 공격력×1.5 피해'},
{id:'prism', nm:'프리즘',form:'프리즘 변신',el:'프리즘',rar:'UR',hair:'#a0f0ff',dress:'#4361ee',acc:'#ff77e1',hp:68,atk:16,skill:'프리즘 리플렉트',sk:'reflect',skd:'보호막 24 + 게이지 +30'},
{id:'momo',  nm:'모모',  form:'벚꽃 변신',el:'꽃', rar:'N', hair:'#ffb3c6', dress:'#ff8fab', acc:'#fff', hp:52, atk:10, skill:'벚꽃 바람', sk:'draw', skd:'카드 2장 드로우 + 게이지 +10'},
{id:'sora',  nm:'소라',  form:'하늘 변신',el:'하늘',rar:'N', hair:'#90e0ff', dress:'#00b4d8', acc:'#fff176',hp:50,atk:11,skill:'스카이 다이브',sk:'dmg',skd:'적 1명에게 공격력×1.7 피해'},
{id:'hina',  nm:'히나',  form:'햇살 변신',el:'햇살',rar:'R', hair:'#ffcf56', dress:'#ff7b00', acc:'#fff', hp:57, atk:13, skill:'선샤인 차지', sk:'buff', skd:'아군 전체 공격력 +25% (이번 전투)'},
{id:'nene',  nm:'네네',  form:'꿈결 변신',el:'꿈', rar:'R', hair:'#b8a9ff', dress:'#5a189a', acc:'#ff9ecb', hp:55, atk:12, skill:'드림 슬립', sk:'sleep', skd:'적 1명 1턴 행동 불가'},
{id:'coco',  nm:'코코',  form:'초코 변신',el:'초코',rar:'N', hair:'#8a5a3b', dress:'#c97b4a', acc:'#ff9ecb', hp:62, atk:9, skill:'스위트 힐링', sk:'heal1', skd:'가장 다친 아군 30 회복'},
{id:'aria',  nm:'아리아',form:'노래 변신',el:'노래',rar:'SR',hair:'#7bffcb', dress:'#06d6a0', acc:'#fff176',hp:58,atk:14,skill:'하모니 코러스',sk:'energy',skd:'하트 +2 + 게이지 +20'}
];

window.POINT_GIRLS=GIRLS;
function starPath(c,x,y,r){c.beginPath();for(var i=0;i<10;i++){var a=i/10*6.283-1.571,rr=i%2?r*.45:r;
 var px=x+Math.cos(a)*rr,py=y+Math.sin(a)*rr;if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();}


/* ---------- 아트 (GameSprites): 밤하늘·마법진·소녀·그림자 ---------- */
var STARS=[];for(var si=0;si<110;si++)STARS.push({x:Math.random()*W,y:Math.random()*H*.75,r:rnd(.6,2.2),p:rnd(0,6.28)});
var GameSprites={
 bg:function(c,t,stage){
  var g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#12062b');g.addColorStop(.55,PAL[0]);g.addColorStop(1,'#3a1160');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  var mg=c.createRadialGradient(318,92,6,318,92,120);mg.addColorStop(0,'rgba(255,246,200,.85)');mg.addColorStop(.25,'rgba(255,241,118,.28)');mg.addColorStop(1,'rgba(255,241,118,0)');
  c.fillStyle=mg;c.fillRect(180,0,210,240);
  c.fillStyle='#fff6c9';c.beginPath();c.arc(318,92,30,0,6.283);c.fill();
  c.fillStyle='#2a1052';c.beginPath();c.arc(306,84,26,0,6.283);c.fill();
  STARS.forEach(function(s){c.globalAlpha=.45+.55*Math.abs(Math.sin(t*1.4+s.p));c.fillStyle='#fff';
   starPath(c,s.x,s.y,s.r*2.4);c.fill();});c.globalAlpha=1;
  /* 회전 마법진 2겹 */
  [[W/2,430,168,t*.12,PAL[1]],[W/2,430,128,-t*.18,PAL[4]],[W/2,430,86,t*.3,PAL[2]]].forEach(function(m){
   c.save();c.translate(m[0],m[1]);c.rotate(m[3]);c.strokeStyle=m[4];c.globalAlpha=.34;c.lineWidth=2;
   c.beginPath();c.arc(0,0,m[2],0,6.283);c.stroke();
   c.beginPath();for(var i=0;i<5;i++){var a=i/5*6.283-1.571;var px=Math.cos(a)*m[2],py=Math.sin(a)*m[2];if(i===0)c.moveTo(px,py);else c.lineTo(px,py);}c.closePath();c.stroke();
   for(var k=0;k<12;k++){var a2=k/12*6.283;c.fillStyle=m[4];starPath(c,Math.cos(a2)*m[2],Math.sin(a2)*m[2],5);c.fill();}
   c.restore();});c.globalAlpha=1;
  /* 도시 실루엣 + 창불 */
  c.fillStyle='rgba(10,4,26,.9)';
  for(var b=0;b<9;b++){var bw=48,bh=70+((b*53)%90);c.fillRect(b*45-6,H-bh,bw,bh);
   c.fillStyle='rgba(255,217,61,.75)';
   for(var wy=0;wy<4;wy++)for(var wx=0;wx<3;wx++){if((b*7+wy*3+wx)%3)c.fillRect(b*45+4+wx*13,H-bh+12+wy*20,5,7);}
   c.fillStyle='rgba(10,4,26,.9)';}
  /* 꽃잎 */
  c.fillStyle='rgba(255,158,203,.7)';
  for(var p=0;p<14;p++){var px=(p*61+t*22)% (W+30)-15,py=(p*97+t*34)%H;c.save();c.translate(px,py);c.rotate(t+p);
   c.beginPath();c.ellipse(0,0,5,3,0,0,6.283);c.fill();c.restore();}
 },
 girl:function(c,g,x,y,r,t,trans){ /* 치비 마법소녀: 머리·리본·드레스·요술봉 */
  c.save();c.translate(x,y+Math.sin(t*2.4+x)*2.5);
  if(trans){var gl=c.createRadialGradient(0,0,r*.3,0,0,r*1.9);gl.addColorStop(0,'rgba(255,241,118,.75)');gl.addColorStop(1,'rgba(255,241,118,0)');
   c.fillStyle=gl;c.beginPath();c.arc(0,0,r*1.9,0,6.283);c.fill();
   c.strokeStyle=PAL[2];c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.arc(0,r*.95,r*1.05,0,6.283);c.stroke();c.globalAlpha=1;
   c.fillStyle='rgba(255,255,255,.9)';[-1,1].forEach(function(s){c.beginPath();c.ellipse(s*r*.85,-r*.25,r*.62,r*.3,s*-.7,0,6.283);c.fill();});}
  /* 뒷머리 */
  c.fillStyle=g.hair;c.beginPath();c.ellipse(0,r*.08,r*.82,r*1.02,0,0,6.283);c.fill();
  /* 드레스 */
  c.fillStyle=g.dress;c.beginPath();c.moveTo(-r*.34,r*.18);c.lineTo(r*.34,r*.18);c.lineTo(r*.72,r*1.05);c.quadraticCurveTo(0,r*1.22,-r*.72,r*1.05);c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.85)';c.beginPath();c.ellipse(0,r*1.06,r*.7,r*.13,0,0,6.283);c.fill();
  c.fillStyle=g.acc;c.beginPath();c.arc(0,r*.3,r*.16,0,6.283);c.fill();starPath(c,0,r*.3,r*.13);c.fillStyle='#fff';c.fill();
  /* 얼굴 */
  c.fillStyle='#ffe3d3';c.beginPath();c.arc(0,-r*.34,r*.56,0,6.283);c.fill();
  /* 앞머리 */
  c.fillStyle=g.hair;c.beginPath();c.arc(0,-r*.46,r*.58,Math.PI,6.283);c.fill();
  [-0.42,-0.14,0.14,0.42].forEach(function(o){c.beginPath();c.ellipse(o*r,-r*.42,r*.17,r*.3,0,0,6.283);c.fill();});
  /* 트윈테일 */
  [-1,1].forEach(function(s){c.beginPath();c.ellipse(s*r*.72,r*.28,r*.24,r*.72,s*.18,0,6.283);c.fill();});
  /* 리본 */
  c.fillStyle=g.acc;[-1,1].forEach(function(s){c.beginPath();c.ellipse(s*r*.34,-r*.92,r*.3,r*.17,s*.5,0,6.283);c.fill();});
  c.beginPath();c.arc(0,-r*.92,r*.14,0,6.283);c.fill();
  /* 눈·볼·입 */
  [-1,1].forEach(function(s){c.fillStyle='#2a1245';c.beginPath();c.ellipse(s*r*.22,-r*.3,r*.09,r*.15,0,0,6.283);c.fill();
   c.fillStyle='#fff';c.beginPath();c.arc(s*r*.22-r*.03,-r*.37,r*.035,0,6.283);c.fill();
   c.fillStyle='rgba(255,119,170,.55)';c.beginPath();c.ellipse(s*r*.4,-r*.12,r*.12,r*.07,0,0,6.283);c.fill();});
  c.strokeStyle='#c94f7c';c.lineWidth=Math.max(1.4,r*.045);c.beginPath();c.arc(0,-r*.16,r*.1,.25,Math.PI-.25);c.stroke();
  /* 요술봉 */
  c.save();c.translate(r*.62,r*.34);c.rotate(-.5+Math.sin(t*3+x)*.12);
  c.strokeStyle='#ffd93d';c.lineWidth=Math.max(2,r*.07);c.beginPath();c.moveTo(0,r*.34);c.lineTo(0,-r*.3);c.stroke();
  c.fillStyle=g.acc;starPath(c,0,-r*.48,r*.3);c.fill();c.strokeStyle='#fff';c.lineWidth=1.4;c.stroke();c.restore();
  c.restore();
 },
 shadow:function(c,e,x,y,r,t){ /* 그림자 적: 뿔·발톱·빛나는 눈 */
  c.save();c.translate(x,y+Math.sin(t*2.8+x)*3);
  var g=c.createRadialGradient(-r*.3,-r*.4,r*.2,0,0,r*1.25);g.addColorStop(0,e.col);g.addColorStop(1,'#0a0418');
  c.fillStyle=g;c.beginPath();
  c.moveTo(-r,r*.75);
  for(var i=0;i<=6;i++){var px=-r+i*(2*r/6);c.lineTo(px,r*.75-(i%2?r*.28:0));}
  c.lineTo(r,-r*.15);c.quadraticCurveTo(r,-r*1.05,0,-r*1.05);c.quadraticCurveTo(-r,-r*1.05,-r,-r*.15);c.closePath();c.fill();
  c.strokeStyle='rgba(183,55,242,.65)';c.lineWidth=2;c.stroke();
  /* 뿔 */
  c.fillStyle='#1a0b2e';[-1,1].forEach(function(s){c.beginPath();c.moveTo(s*r*.55,-r*.85);c.quadraticCurveTo(s*r*1.05,-r*1.5,s*r*.82,-r*1.62);
   c.quadraticCurveTo(s*r*.72,-r*1.15,s*r*.3,-r*.95);c.closePath();c.fill();c.stroke();});
  /* 눈 */
  var ec=e.boss?'#ff2e55':'#fff176';
  [-1,1].forEach(function(s){c.fillStyle=ec;c.shadowColor=ec;c.shadowBlur=12;
   c.beginPath();c.ellipse(s*r*.34,-r*.32,r*.13,r*.2,s*.25,0,6.283);c.fill();c.shadowBlur=0;});
  /* 입 */
  c.strokeStyle=ec;c.lineWidth=Math.max(2,r*.05);c.beginPath();c.arc(0,r*.05,r*.34,.3,Math.PI-.3);c.stroke();
  c.fillStyle='#fff';[-0.2,0,0.2].forEach(function(o){c.beginPath();c.moveTo(o*r-r*.07,r*.3);c.lineTo(o*r+r*.07,r*.3);c.lineTo(o*r,r*.52);c.closePath();c.fill();});
  if(e.shield>0){c.strokeStyle='rgba(76,201,240,.9)';c.lineWidth=3;c.beginPath();c.arc(0,0,r*1.22,0,6.283);c.stroke();}
  c.restore();
 },
 boss:function(c,b,t){GameSprites.shadow(c,b,b.x||W/2,b.y||210,b.r||64,t);}
};
window.GameSprites=GameSprites;
function portrait(cvEl,g,trans){var c=cvEl.getContext('2d');var s=cvEl.width;c.clearRect(0,0,s,s);
 GameSprites.girl(c,g,s/2,s*.46,s*.36,performance.now()/1000,trans);}
function enemyPortrait(cvEl,e){var c=cvEl.getContext('2d');var s=cvEl.width;c.clearRect(0,0,s,s);
 GameSprites.shadow(c,e,s/2,s*.52,s*.34,performance.now()/1000);}


window.POINT_SPRITES=window.GameSprites;
})();
