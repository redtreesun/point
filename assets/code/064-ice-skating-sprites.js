/* POINT STUDIO — 064 빙상 점프 v4 · 스프라이트 코드 (v4 게임에서 추출)
   사용: <script src="064-ice-skating-sprites.js"></script>
   → window.GameSprites.{bg,skater,card,beatRing,note,boss}(ctx,...)
   장르: 카드수집형 × 피겨 루틴 카드 리듬 — 아레나·분절 스케이터·기술 카드 */
(function(){
'use strict';
var W=390,H=800;
function clamp(v,a,b){return v<a?a:(v>b?b:v);}
function rnd(a,b){return a+Math.random()*(b-a);}
function pick(a){return a[(Math.random()*a.length)|0];}
var save={cardLv:{}};
function cardLv(id){return save.cardLv[id]||1;}
function cardBase(id){return CARDS[id].base;}
var TYPE={J:{n:'점프',c:'#1565c0',c2:'#42a5f5'},S:{n:'스핀',c:'#7b1fa2',c2:'#ba68c8'},T:{n:'스텝',c:'#00838f',c2:'#4dd0e1'},L:{n:'리프트',c:'#ad1457',c2:'#f06292'},E:{n:'표현',c:'#ef6c00',c2:'#ffb74d'}};
var SYNERGY={'T>J':1.3,'J>S':1.25,'S>E':1.25,'E>J':1.2,'L>E':1.3,'T>S':1.15,'S>J':1.15,'E>T':1.15};
var CARDS=[
 {n:'싱글 악셀',t:'J',ic:'⛸️',base:60,cost:8,rar:0,inp:'tap',d:'기본 점프. 안정적'},
 {n:'더블 토룹',t:'J',ic:'🌀',base:92,cost:12,rar:0,inp:'tap',d:'두 바퀴 회전 점프'},
 {n:'트리플 러츠',t:'J',ic:'💎',base:142,cost:20,rar:1,inp:'tap',d:'고난도. 판정 좁음',un:2},
 {n:'쿼드 살코',t:'J',ic:'👑',base:215,cost:30,rar:3,inp:'tap',d:'네 바퀴! 판정 매우 좁음',un:8},
 {n:'업라이트 스핀',t:'S',ic:'🌪️',base:72,cost:8,rar:0,inp:'hold',d:'꾹 눌렀다 박자에 떼기'},
 {n:'캐멀 스핀',t:'S',ic:'🦢',base:108,cost:14,rar:1,inp:'hold',d:'길게 누를수록 회전 보너스'},
 {n:'비엘만 스핀',t:'S',ic:'🌸',base:168,cost:22,rar:2,inp:'hold',d:'유연성의 극치',un:5},
 {n:'스텝 시퀀스',t:'T',ic:'👣',base:66,cost:6,rar:0,inp:'swipe',d:'화살표 방향으로 스와이프'},
 {n:'코레오 시퀀스',t:'T',ic:'🎭',base:102,cost:10,rar:1,inp:'swipe',d:'음악을 타는 스텝'},
 {n:'이글 스텝',t:'T',ic:'🦅',base:86,cost:8,rar:0,inp:'swipe',d:'체력 +6 회복',heal:6},
 {n:'스파이럴',t:'L',ic:'🕊️',base:82,cost:10,rar:0,inp:'hold',d:'한 다리 활공 포즈'},
 {n:'데스 스파이럴',t:'L',ic:'💫',base:152,cost:20,rar:2,inp:'hold',d:'빙판에 닿을 듯 회전',un:4},
 {n:'미소 표현',t:'E',ic:'😊',base:46,cost:0,rar:0,inp:'tap',d:'체력 +12 · 관중 UP',heal:12},
 {n:'손키스',t:'E',ic:'💋',base:72,cost:0,rar:1,inp:'tap',d:'관중 게이지 크게 UP'},
 {n:'갈라 피날레',t:'E',ic:'🎆',base:182,cost:16,rar:3,inp:'tap',d:'마지막 요소면 ×1.6',un:7,fin:1},
 {n:'더블 악셀',t:'J',ic:'🚀',base:122,cost:16,rar:1,inp:'tap',d:'전방 도약 2.5회전'},
 {n:'플라잉 싯 스핀',t:'S',ic:'🪑',base:126,cost:16,rar:1,inp:'hold',d:'뛰어올라 앉아 회전'},
 {n:'트위즐',t:'T',ic:'🎡',base:96,cost:9,rar:1,inp:'swipe',d:'빠른 연속 회전 스텝'},
 {n:'리프트 콤비',t:'L',ic:'🏋️',base:122,cost:15,rar:1,inp:'hold',d:'높이 들어올리는 리프트'},
 {n:'호흡 고르기',t:'E',ic:'🌬️',base:32,cost:0,rar:0,inp:'tap',d:'체력 +24 회복',heal:24},
 {n:'트리플 악셀',t:'J',ic:'⚡',base:188,cost:26,rar:2,inp:'tap',d:'3.5회전의 벽',un:6},
 {n:'레이백 스핀',t:'S',ic:'🌙',base:92,cost:11,rar:0,inp:'hold',d:'등을 젖혀 회전'},
 {n:'하이드로블레이딩',t:'L',ic:'🌊',base:112,cost:12,rar:1,inp:'swipe',d:'빙판에 누워 활공'},
 {n:'앙코르 점프',t:'J',ic:'🔥',base:162,cost:18,rar:2,inp:'tap',d:'콤보 5+면 ×1.5',un:3,combo:1}
];
var GameSprites=(function(){
 function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
 var crowdSeed=[];for(var i=0;i<260;i++)crowdSeed.push({x:Math.random(),y:Math.random(),c:pick(['#7fb6e8','#e8a0bf','#f2d492','#9fd8c9','#c3b2e8','#f0f4f8']),ph:Math.random()*6.28});
 var snowSeed=[];for(var j=0;j<70;j++)snowSeed.push({x:Math.random(),y:Math.random(),s:rnd(.5,1.6),v:rnd(8,26)});
 function bg(c,t,excite,stageIdx){
  var g=c.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#081c38');g.addColorStop(.34,'#123a63');g.addColorStop(.52,'#2a5d8f');g.addColorStop(1,'#0d2a4a');
  c.fillStyle=g;c.fillRect(0,0,W,H);
  /* 스포트라이트 */
  for(var s=-1;s<=1;s+=2){var sx=W/2+s*150,tx=W/2+Math.sin(t*.5+s)*90;
   var lg=c.createLinearGradient(sx,0,tx,470);lg.addColorStop(0,'rgba(190,230,255,.20)');lg.addColorStop(1,'rgba(190,230,255,0)');
   c.fillStyle=lg;c.beginPath();c.moveTo(sx-14,0);c.lineTo(sx+14,0);c.lineTo(tx+95,480);c.lineTo(tx-95,480);c.closePath();c.fill();}
  /* 관중석 */
  c.fillStyle='#0a2444';c.fillRect(0,58,W,118);
  for(var i=0;i<crowdSeed.length;i++){var p=crowdSeed[i];
   var bob=Math.sin(t*(3+excite*7)+p.ph)*(1+excite*3.2);
   c.fillStyle=p.c;c.globalAlpha=.75;
   c.beginPath();c.arc(8+p.x*(W-16),68+p.y*98+bob,3.1,0,6.283);c.fill();}
  c.globalAlpha=1;
  if(excite>.45){c.font='900 13px sans-serif';c.textAlign='center';
   ['✨','💙','⛸️'].forEach(function(e,k){c.fillText(e,60+k*135,96+Math.sin(t*6+k*2)*5);});}
  /* 전광판 */
  c.fillStyle='rgba(4,16,34,.85)';rr(c,88,14,214,36,9);c.fill();
  c.strokeStyle='rgba(140,210,255,.6)';c.lineWidth=1.5;rr(c,88,14,214,36,9);c.stroke();
  c.fillStyle='#bfe8ff';c.font='900 14px sans-serif';c.textAlign='center';
  c.fillText('❄ POINT ICE ARENA ❄',W/2,37);
  /* 링크 보드 */
  c.fillStyle='#eaf6ff';c.fillRect(0,176,W,20);
  c.fillStyle='#1565c0';c.font='900 11px sans-serif';
  c.fillText('POINT STUDIO · ICE SKATING · No.064 · POINT STUDIO',W/2,190);
  /* 빙판 (원근 타원) */
  var ig=c.createRadialGradient(W/2,430,40,W/2,430,330);
  ig.addColorStop(0,'#ffffff');ig.addColorStop(.55,'#dff2ff');ig.addColorStop(1,'#a9d4f2');
  c.fillStyle=ig;c.beginPath();c.ellipse(W/2,448,196,252,0,0,6.283);c.fill();
  c.strokeStyle='rgba(21,101,192,.35)';c.lineWidth=2;
  [.32,.58,.84].forEach(function(k){c.beginPath();c.ellipse(W/2,448,196*k,252*k,0,0,6.283);c.stroke();});
  c.strokeStyle='rgba(123,31,162,.28)';c.beginPath();c.ellipse(W/2,448,64,82,0,0,6.283);c.stroke();
  c.fillStyle='rgba(21,101,192,.16)';c.font='900 26px sans-serif';c.fillText('064',W/2,458);
  /* 스케이트 자국 */
  c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=1.4;
  for(var q=0;q<9;q++){c.beginPath();c.ellipse(W/2+Math.sin(q*2.3)*70,300+q*34,44+q*7,13+q*2.4,0,.3,2.6);c.stroke();}
  /* 내리는 눈 */
  c.fillStyle='rgba(255,255,255,.8)';
  for(var n=0;n<snowSeed.length;n++){var sn=snowSeed[n];
   var yy=(sn.y*H+t*sn.v)%H,xx=(sn.x*W+Math.sin(t+sn.y*9)*9+W)%W;
   c.globalAlpha=.35+sn.s*.3;c.beginPath();c.arc(xx,yy,sn.s,0,6.283);c.fill();}
  c.globalAlpha=1;
 }
 /* 분절 스케이터: pose {kind,phase(0~1),dir} dress 색상 */
 function skater(c,x,y,scale,dress,pose,t){
  pose=pose||{kind:'glide',phase:0};
  var ph=pose.phase||0,kind=pose.kind;
  var jumpH=0,flip=1,lean=0,armUp=0,legBack=0,bow=0,spinA=0;
  if(kind==='jump'){jumpH=Math.sin(ph*Math.PI)*86;flip=Math.cos(ph*Math.PI*4);lean=.25*(1-ph);}
  else if(kind==='spin'){spinA=ph*Math.PI*10;flip=Math.cos(spinA);armUp=1;}
  else if(kind==='step'){lean=Math.sin(ph*6.28)*.3;x+=Math.sin(ph*6.28)*26;}
  else if(kind==='lift'){legBack=1;armUp=.7;lean=-.18;}
  else if(kind==='expr'){bow=Math.sin(ph*Math.PI)*.55;armUp=Math.sin(ph*Math.PI);}
  else if(kind==='fall'){lean=1.15*Math.min(1,ph*3);jumpH=-6*Math.min(1,ph*3);}
  else{lean=Math.sin(t*2)*.06;armUp=.25+Math.sin(t*2)*.12;}
  /* 그림자 + 반사 */
  c.fillStyle='rgba(21,80,140,.28)';
  c.beginPath();c.ellipse(x,y+4,30*scale*(1-jumpH/220),8*scale,0,0,6.283);c.fill();
  c.save();c.translate(x,y-jumpH*scale);c.scale(scale*(flip<0?-1:1)*Math.max(.22,Math.abs(flip)),scale);
  c.rotate(lean*.5);
  var sw=Math.sin(t*7)*3;
  /* 다리 */
  c.strokeStyle='#f6c9a8';c.lineWidth=7;c.lineCap='round';
  var tuck=kind==='jump'?Math.sin(ph*Math.PI):0;
  c.beginPath();c.moveTo(0,-34);c.lineTo(-9-tuck*4,-16+tuck*9);c.lineTo(-13,-2+tuck*14);c.stroke();
  if(legBack){c.beginPath();c.moveTo(0,-34);c.lineTo(30,-52);c.lineTo(48,-66);c.stroke();}
  else{c.beginPath();c.moveTo(0,-34);c.lineTo(11+tuck*3,-17+tuck*9);c.lineTo(16+sw*.4,-2+tuck*14);c.stroke();}
  /* 스케이트 날 */
  c.strokeStyle='#dfe9f2';c.lineWidth=2.4;
  c.beginPath();c.moveTo(-19,-1+tuck*14);c.lineTo(-6,-1+tuck*14);c.stroke();
  if(!legBack){c.beginPath();c.moveTo(9,-1+tuck*14);c.lineTo(23,-1+tuck*14);c.stroke();}
  else{c.beginPath();c.moveTo(42,-67);c.lineTo(55,-63);c.stroke();}
  /* 드레스 (치마) */
  var dg=c.createLinearGradient(0,-72,0,-26);dg.addColorStop(0,dress);dg.addColorStop(1,'#ffffff');
  c.fillStyle=dg;c.beginPath();
  c.moveTo(-9,-70);c.lineTo(9,-70);c.lineTo(24+Math.sin(t*9)*3,-30);c.quadraticCurveTo(0,-22,-24-Math.sin(t*9)*3,-30);
  c.closePath();c.fill();
  c.fillStyle='rgba(255,255,255,.85)';
  for(var sp=0;sp<7;sp++){c.beginPath();c.arc(-14+sp*4.6,-36-((sp*13)%22),1.5,0,6.283);c.fill();}
  /* 몸통 */
  c.fillStyle=dress;rr(c,-9,-78,18,16,6);c.fill();
  /* 팔 */
  c.strokeStyle='#f6c9a8';c.lineWidth=6;
  var ay=-72-armUp*26;
  c.beginPath();c.moveTo(-7,-72);c.lineTo(-26,ay+16);c.lineTo(-34,ay+(armUp?0:8));c.stroke();
  c.beginPath();c.moveTo(7,-72);c.lineTo(26,ay+16);c.lineTo(34,ay+(armUp?0:8));c.stroke();
  /* 머리 + 헤어 + 티아라 */
  c.save();c.translate(0,-86);c.rotate(bow);
  c.fillStyle='#ffe0bd';c.beginPath();c.arc(0,0,11,0,6.283);c.fill();
  c.fillStyle='#4a2c1a';c.beginPath();c.arc(0,-3,11.5,Math.PI,6.283);c.fill();
  c.beginPath();c.arc(9,-11,5.5,0,6.283);c.fill(); /* 번 */
  c.fillStyle='#263238';c.beginPath();c.arc(-4,1,1.5,0,6.283);c.fill();c.beginPath();c.arc(4,1,1.5,0,6.283);c.fill();
  c.strokeStyle='#c2185b';c.lineWidth=1.6;c.beginPath();c.arc(0,3.4,3.6,.25,Math.PI-.25);c.stroke();
  c.fillStyle='#ffd54f';c.beginPath();
  c.moveTo(-7,-12);c.lineTo(-4,-18);c.lineTo(0,-12.5);c.lineTo(4,-18);c.lineTo(7,-12);c.closePath();c.fill();
  c.restore();c.restore();
 }
 function card(c,x,y,w,h,id,opt){
  opt=opt||{};var cd=CARDS[id],ty=TYPE[cd.t];
  c.save();c.translate(x,y);if(opt.rot)c.rotate(opt.rot);
  if(opt.glow){c.shadowColor='#ffd54f';c.shadowBlur=18;}
  var g=c.createLinearGradient(0,-h/2,0,h/2);g.addColorStop(0,ty.c2);g.addColorStop(1,ty.c);
  c.fillStyle=g;rr(c,-w/2,-h/2,w,h,12);c.fill();c.shadowBlur=0;
  c.strokeStyle=cd.rar>=2?'#ffd54f':'rgba(255,255,255,.75)';c.lineWidth=cd.rar>=2?2.6:1.6;rr(c,-w/2,-h/2,w,h,12);c.stroke();
  if(cd.rar>=1){var sh=((opt.t||0)*.7+ (opt.seed||0))%1.6-.3;
   c.save();rr(c,-w/2,-h/2,w,h,12);c.clip();
   var sg=c.createLinearGradient(-w/2+sh*w*1.6,0,-w/2+sh*w*1.6+34,0);
   sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.5,'rgba(255,255,255,.4)');sg.addColorStop(1,'rgba(255,255,255,0)');
   c.fillStyle=sg;c.fillRect(-w/2,-h/2,w,h);c.restore();}
  c.fillStyle='rgba(255,255,255,.92)';rr(c,-w/2+5,-h/2+22,w-10,h-58,9);c.fill();
  c.textAlign='center';c.font=(w*.42)+'px sans-serif';c.fillText(cd.ic,0,-h/2+22+(h-58)*.68);
  c.fillStyle='#fff';c.font='900 12.5px sans-serif';
  c.fillText(cd.n,0,-h/2+16);
  c.font='900 15px sans-serif';c.fillText(cardBase(id),-w/2+20,h/2-10);
  c.font='10px sans-serif';c.globalAlpha=.9;c.fillText('점',-w/2+37,h/2-10);c.globalAlpha=1;
  /* 체력 코스트 */
  c.fillStyle=cd.cost?'#0d47a1':'#2e7d32';c.beginPath();c.arc(w/2-15,h/2-15,11,0,6.283);c.fill();
  c.strokeStyle='#fff';c.lineWidth=1.4;c.stroke();
  c.fillStyle='#fff';c.font='900 11px sans-serif';c.fillText(cd.cost||'♥',w/2-15,h/2-11);
  /* 입력 힌트 + 희귀도 */
  c.font='900 10.5px sans-serif';
  c.fillText(opt.hint||'',0,h/2-26);
  c.fillStyle='#ffe082';c.font='10px sans-serif';
  c.fillText('★'.repeat(cd.rar+1),0,-h/2+34);
  if(cardLv(id)>1){c.fillStyle='#fff';c.font='900 10px sans-serif';c.fillText('Lv'+cardLv(id),w/2-16,-h/2+15);}
  if(opt.dim){c.fillStyle='rgba(8,18,36,.55)';rr(c,-w/2,-h/2,w,h,12);c.fill();
   c.fillStyle='#ffcdd2';c.font='900 11px sans-serif';c.fillText('체력 부족',0,4);}
  c.restore();
 }
 function beatRing(c,x,y,k,perfect){
  /* k: 1(멀리)→0(큐 순간). 타깃 링에 겹칠 때 연기 */
  c.save();c.strokeStyle='rgba(255,255,255,.85)';c.lineWidth=2.5;
  c.beginPath();c.ellipse(x,y,54,20,0,0,6.283);c.stroke();
  var r=54+k*130;
  c.strokeStyle=perfect?'#ffd54f':'rgba(66,165,245,.95)';c.lineWidth=perfect?5:3.5;
  if(perfect){c.shadowColor='#ffd54f';c.shadowBlur=16;}
  c.beginPath();c.ellipse(x,y,r,r*.37,0,0,6.283);c.stroke();c.restore();
 }
 function note(c,x,y){beatRing(c,x,y,.4,false);}
 function boss(c,b,t){skater(c,b.x,b.y,1.05,'#7b1fa2',{kind:'spin',phase:(t%1)},t);}
 return{bg:bg,skater:skater,card:card,beatRing:beatRing,note:note,boss:boss,rrect:rr};
})();
window.GameSprites=GameSprites;
window.POINT_SPRITES=window.GameSprites;
window.POINT_CARDS=CARDS;
})();
