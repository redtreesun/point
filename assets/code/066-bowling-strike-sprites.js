/* POINT STUDIO — 066 볼링 스트라이크 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "066", "slug": "bowling-strike", "title": "볼링 스트라이크", "tagline": "각도를 조준해 핀을 쓰러뜨리는 레트로 아케이드 볼링", "art": "레트로 아케이드", "pal": ["#12002b", "#ff00a8", "#00fff0", "#2b1a4a", "#ffd319"], "bgm": {"bpm": 120, "scale": "major", "lead": "square", "bass": "square", "perc": "hat", "mel": [0, 4, 2, 5, 3, 1, 4, 2]}, "control": "좌우로 조준하고 탭해 공을 굴려요", "loopText": "5개 레인 서사 · 유물 6종 · 강화 5종 · 볼 도감 6종 · 보스전", "codex": ["하우스 볼", "스페어 볼", "스핀 볼", "파워 볼", "터키 볼", "퍼펙트 볼"], "story": [["첫 레인", "공이 레인을 미끄러진다"], ["네온 레인", "핀 불빛이 번쩍이고"], ["스페어", "한 핀 남기고"], ["터키", "세 번의 스트라이크"], ["퍼펙트 레인", "퍼펙트를 노려라"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#ffe6f7", "#d9fbff", "#f3e6ff", "#fff2c9", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 066 볼링 스트라이크 — 각도 조준 롤링 · 레트로 아케이드 */
var PA=CFG.pal;
function crt(c){ c.fillStyle='rgba(0,0,0,.18)'; for(var y=0;y<H;y+=4) c.fillRect(0,y,W,2); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  c.fillStyle=PA[3]; c.beginPath(); c.moveTo(0,H-60); c.lineTo(W,H-60); c.lineTo(W,H); c.lineTo(0,H); c.fill();
  for(var i=0;i<10;i++){ c.fillStyle=i%2?PA[4]:PA[1]; c.fillRect(i*40, H-60, 40, 60); }
}
function artPin(c,x,y,s){ c.fillStyle=PA[2]; c.beginPath(); c.ellipse(x,y,10*s,18*s,0,0,6.283); c.fill(); c.fillStyle='#fff'; c.beginPath(); c.arc(x,y-12*s,6*s,0,6.283); c.fill(); }
function artBoss(c,b,t){ artPin(c,b.x,b.y,b.r/16); c.fillStyle=PA[4]; c.fillRect(b.x-26,b.y-56,52,10); }
window.GameSprites={bg:artBg, pin:artPin, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
