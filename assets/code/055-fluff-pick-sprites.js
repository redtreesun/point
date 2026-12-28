/* POINT STUDIO — 055 복슬복슬 털 도깨비 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "055", "slug": "fluff-pick", "title": "복슬복슬 털 도깨비", "tagline": "리듬에 맞춰 털을 뽑는 청화백자 타이밍 액션", "art": "청화백자", "pal": ["#f7fbff", "#2654a4", "#1b3b6f", "#dce8f5", "#8fb3d9"], "bgm": {"bpm": 112, "scale": "pent", "lead": "sawtooth", "bass": "triangle", "perc": "janggu", "mel": [0, 4, 2, 5, 3, 2, 4, 1]}, "control": "원이 목표 구간에 들어올 때 탭해 털을 뽑아요", "loopText": "5개 굴 서사 · 유물 6종 · 강화 5종 · 도깨비 도감 6종 · 8연타 폭발 · 보스전", "codex": ["불 도깨비", "물 도깨비", "바람 도깨비", "산 도깨비", "쇠 도깨비", "왕 도깨비"], "story": [["첫 굴", "도자기 굴 안에서 털이 자란다"], ["푸른 가마", "가마 불꽃이 도깨비를 깨운다"], ["문양 회랑", "청화 문양이 하나씩 빛나고"], ["깊은 가마", "왕 도깨비의 숨소리"], ["왕의 방", "복슬복슬 왕 도깨비의 털을 뽑아라"]], "relics": [{"n": "청화 붓", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "가벼운 신", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "두꺼운 자기", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 접시", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 항아리", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "연꽃 문양", "d": "공격력 +10%, 속도 +10%", "e": {"p": 0.1, "s": 0.1}}], "tints": ["#f2f8ff", "#eaf2ff", "#e6eeff", "#f6f9ff", "#e8f0ff"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 055 복슬복슬 털 도깨비 — 리듬 타이밍 · 청화백자 ===== */
var PA=CFG.pal;
function porcelain(c,x,y,r,col){
  var g=c.createLinearGradient(x-r,y-r,x+r,y+r); g.addColorStop(0,'#fff'); g.addColorStop(1,'#e8eef7');
  c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill();
  c.strokeStyle=col; c.lineWidth=2; c.stroke();
}
function artBg(c,t){
  var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#f7fbff'); g.addColorStop(1,'#dce8f5');
  c.fillStyle=g; c.fillRect(0,0,W,H);
  c.strokeStyle='rgba(38,84,164,.55)'; c.lineWidth=2;
  for(var i=0;i<10;i++){ c.beginPath(); c.arc(20+i*42, 40, 16, 0, 6.283); c.stroke(); }
  for(var j=0;j<10;j++){ c.beginPath(); c.arc(20+j*42, H-36, 14, 0, 6.283); c.stroke(); }
  c.globalAlpha=.14;
  for(var k=0;k<26;k++){ c.beginPath(); c.moveTo((k*53)%W,0); c.lineTo((k*97)%W,H); c.stroke(); }
  c.globalAlpha=1;
}
function artBoss(c,t,scale){
  c.save(); c.translate(W/2, H/2-40); c.scale(scale||1,scale||1);
  var fur=8+Math.floor(Math.sin(t*4)*1.5);
  for(var i=0;i<fur;i++){ var a=i/fur*6.283+t*.2; c.strokeStyle='rgba(38,84,164,.45)'; c.lineWidth=3;
    c.beginPath(); c.moveTo(Math.cos(a)*56, Math.sin(a)*56); c.lineTo(Math.cos(a)*80, Math.sin(a)*80); c.stroke(); }
  porcelain(c,0,0,56,PA[2]);
  c.strokeStyle=PA[2]; c.lineWidth=3;
  c.beginPath(); c.arc(0,-6,20,Math.PI*1.1,Math.PI*1.9); c.stroke();
  c.fillStyle=PA[2]; c.beginPath(); c.arc(-18,-4,4,0,6.283); c.fill(); c.beginPath(); c.arc(18,-4,4,0,6.283); c.fill();
  c.beginPath(); c.arc(0,16,12,0,Math.PI); c.stroke();
  c.restore();
}
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
