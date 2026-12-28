/* POINT STUDIO — 052 구슬 소용돌이 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "052", "slug": "ball-sort", "title": "구슬 소용돌이", "tagline": "떨어지는 구슬을 바구니로 받는 민화 캐치 액션", "art": "민화", "pal": ["#2b1b17", "#e63946", "#ffd166", "#6a4c93", "#1d3557"], "bgm": {"bpm": 128, "scale": "pent", "lead": "square", "bass": "sawtooth", "perc": "janggu", "mel": [0, 2, 4, 3, 5, 4, 2, 0]}, "control": "손가락으로 바구니를 끌어 구슬을 받고 폭탄은 피해요", "loopText": "5개 마당 서사 · 유물 6종 · 강화 5종 · 구슬 도감 6종 · 도깨비 방망이 x2 · 보스전", "codex": ["홍구슬", "청구슬", "금구슬", "호랑구슬", "까치구슬", "용구슬"], "story": [["첫 번째 마당", "구슬이 쏟아지기 시작한 날"], ["붉은 장터", "소용돌이가 사람들을 삼킨다"], ["깊은 우물", "우물 아래에서 도깨비의 웃음소리"], ["푸른 다락", "구슬을 모아 다락문을 열고"], ["용의 마당", "용구슬로 소용돌이를 잠재워라"]], "relics": [{"n": "도깨비 방망이", "d": "방망이 효과 2초 연장", "e": {"p": 0.15}}, {"n": "가벼운 바구니", "d": "바구니 이동 +20%", "e": {"s": 0.2}}, {"n": "단단한 대나무", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 아가리", "d": "받는 범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "오색 실타래", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#ffe8d6", "#ffd0c4", "#d9e4ff", "#e8f7ff", "#fff4cc"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 052 구슬 소용돌이 — 캐치 액션 · 민화 ===== */
var PA=CFG.pal;
function mhFlower(c,x,y,r,col){ c.fillStyle=col; for(var i=0;i<6;i++){ var a=i/6*6.283; c.beginPath(); c.arc(x+Math.cos(a)*r*.6, y+Math.sin(a)*r*.6, r*.42,0,6.283); c.fill(); } c.fillStyle='#fff'; c.beginPath(); c.arc(x,y,r*.3,0,6.283); c.fill(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.fillStyle=PA[4]; c.fillRect(0,0,W,84); c.fillRect(0,H-70,W,70);
  c.strokeStyle=PA[1]; c.lineWidth=3;
  for(var i=0;i<7;i++){ c.beginPath(); c.arc(28+i*56, 42, 20, 0, Math.PI); c.stroke(); }
  for(var k=0;k<8;k++) mhFlower(c, 30+k*50, H-36, 12, PA[2]);
  c.globalAlpha=.25; c.strokeStyle=PA[2]; c.lineWidth=2;
  for(var w=0;w<5;w++){ c.beginPath(); for(var x=0;x<=W;x+=20){ c.lineTo(x, 140+w*130 + Math.sin(x*.05+t*2+w)*8); } c.stroke(); }
  c.globalAlpha=1;
}
function ball(c,x,y,r,col,pat){
  c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill();
  c.strokeStyle='rgba(0,0,0,.35)'; c.lineWidth=2; c.stroke();
  c.fillStyle='rgba(255,255,255,.35)';
  if(pat===0){ c.beginPath(); c.arc(x-r*.3,y-r*.35,r*.28,0,6.283); c.fill(); }
  else if(pat===1){ c.fillRect(x-r*.7,y-2,r*1.4,4); }
  else { c.beginPath(); c.arc(x,y,r*.35,0,6.283); c.fill(); }
}
function artBasket(c,x,y,t){
  c.save(); c.translate(x,y);
  c.fillStyle=PA[1]; c.beginPath(); c.moveTo(-48,0); c.lineTo(48,0); c.lineTo(34,44); c.lineTo(-34,44); c.closePath(); c.fill();
  c.strokeStyle=PA[2]; c.lineWidth=3;
  for(var i=-2;i<=2;i++){ c.beginPath(); c.moveTo(i*18,-2); c.lineTo(i*13,42); c.stroke(); }
  c.strokeStyle=PA[2]; c.lineWidth=4; c.beginPath(); c.moveTo(-48,0); c.lineTo(48,0); c.stroke();
  c.restore();
}
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y+Math.sin(t*2)*8);
  c.fillStyle=PA[3]; c.beginPath(); c.arc(0,0,b.r,0,6.283); c.fill();
  c.strokeStyle=PA[2]; c.lineWidth=4; c.stroke();
  mhFlower(c,0,0,b.r*.6,PA[2]);
  c.fillStyle='#fff'; c.beginPath(); c.arc(-b.r*.35,-b.r*.25,b.r*.16,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.35,-b.r*.25,b.r*.16,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, basket:artBasket, ball:ball, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
