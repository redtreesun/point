/* POINT STUDIO — 075 별자리 기사 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "075", "slug": "zodiac-knight", "title": "별자리 기사", "tagline": "빛나는 별을 순서대로 이어 그어 별자리를 완성하는 기사", "art": "별자리 선화", "pal": ["#06081c", "#f6f1d1", "#ffd166", "#1b2450", "#8ecae6"], "bgm": {"bpm": 124, "scale": "min", "lead": "sine", "bass": "sine", "perc": "hat", "mel": [0, 3, 5, 4, 2, 3, 1, 0]}, "control": "빛나는 별을 순서대로 그어 별자리를 완성해요", "loopText": "5개 별자리 서사 · 유물 6종 · 강화 5종 · 별자리 도감 6종 · 보스전", "codex": ["양자리", "황소자리", "쌍둥이자리", "사자자리", "전갈자리", "용자리"], "story": [["첫 별", "기사가 별을 든다"], ["별자리 길", "별이 길을 잇고"], ["황도", "별자리가 깨어난다"], ["북극성", "길을 밝힌다"], ["용자리", "마지막 별을 이어라"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#e6e9ff", "#e6f4ff", "#fff7cc", "#f0e6ff", "#e6ffe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 075 별자리 기사 — 별 잇기 패링 · 별자리 선화 */
var PA=CFG.pal;
function line(c,x1,y1,x2,y2){ c.strokeStyle=PA[2]; c.lineWidth=2; c.beginPath(); c.moveTo(x1,y1); c.lineTo(x2,y2); c.stroke(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<60;i++){ c.fillStyle='rgba(255,255,255,'+(.2+.6*Math.abs(Math.sin(t*.5+i)))+')'; c.fillRect((i*89)%W, (i*47)%H, 2,2); }
}
function star(c,x,y,r,col){ c.fillStyle=col; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); }
function artBoss(c,b,t){ star(c,b.x,b.y,b.r,PA[4]); c.strokeStyle=PA[2]; c.lineWidth=2; c.beginPath(); c.arc(b.x,b.y,b.r+10,0,6.283); c.stroke(); }
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
