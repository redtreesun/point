/* POINT STUDIO — 058 물길 마법사 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "058", "slug": "water-pipe", "title": "물길 마법사", "tagline": "물길을 그어 물방울을 모으는 스테인드글라스 액션", "art": "스테인드글라스", "pal": ["#10101a", "#f2c14e", "#5fc9f8", "#2d6a9f", "#9b5de5"], "bgm": {"bpm": 100, "scale": "pent", "lead": "sine", "bass": "sine", "perc": "hat", "mel": [0, 3, 5, 4, 2, 3, 1, 0]}, "control": "손가락으로 물길을 그어 물방울을 모으고 유리를 피해요", "loopText": "5개 계곡 서사 · 유물 6종 · 강화 5종 · 정령 도감 6종 · 보스전", "codex": ["샘 정령", "시냇물 정령", "연못 정령", "강 정령", "바다 정령", "비 정령"], "story": [["첫 계곡", "유리 사이로 물이 스민다"], ["푸른 창", "빛이 물길을 따라 흐른다"], ["유리 회랑", "깨진 조각을 피해 흘러라"], ["깊은 수조", "물이 모여 드는 곳"], ["빛의 성당", "유리 대왕을 물길로 밀어내라"]], "relics": [{"n": "물의 지팡이", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "가벼운 물방울", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "유리 방패", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 깔때기", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 조약돌", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "무지개 유리", "d": "공격력 +10%, 속도 +10%", "e": {"p": 0.1, "s": 0.1}}], "tints": ["#dfe9ff", "#d6f0ff", "#e6e0ff", "#dff5ff", "#fff3d6"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 058 물길 마법사 — 유체 퍼즐 액션 · 스테인드글라스 ===== */
var PA=CFG.pal;
function glass(c,x,y,r,col){
  c.beginPath();
  for(var i=0;i<6;i++){ var a=i/6*6.283; c.lineTo(x+Math.cos(a)*r, y+Math.sin(a)*r); }
  c.closePath(); c.fillStyle=col; c.fill(); c.strokeStyle='#1b1b22'; c.lineWidth=3; c.stroke();
}
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<18;i++) glass(c, (i*67)%W, 60+((i*113)%(H-120)), 46, i%2?PA[3]:PA[4]);
  c.globalAlpha=.35; c.fillStyle='#0a0a10'; c.fillRect(0,0,W,H); c.globalAlpha=1;
  c.strokeStyle='rgba(255,255,255,.08)'; c.lineWidth=2;
  for(var k=0;k<8;k++){ c.beginPath(); c.moveTo(k*60,0); c.lineTo(k*60+30,H); c.stroke(); }
}
function artDrop(c,x,y,r,t){ c.fillStyle=PA[2]; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); c.strokeStyle='rgba(255,255,255,.8)'; c.lineWidth=2; c.stroke(); }
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  glass(c,0,0,b.r,PA[4]); glass(c,0,0,b.r*.5,PA[2]);
  c.fillStyle='#fff'; c.beginPath(); c.arc(-b.r*.3,-b.r*.15,b.r*.13,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.3,-b.r*.15,b.r*.13,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, drop:artDrop, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
