/* POINT STUDIO — 071 별의 수호자 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "071", "slug": "star-guardian", "title": "별의 수호자", "tagline": "오로라를 가르며 별을 지키는 탄막 슈터", "art": "오로라", "pal": ["#05061a", "#c77dff", "#e0aaff", "#5a189a", "#48cae4"], "bgm": {"bpm": 130, "scale": "pent", "lead": "sine", "bass": "sine", "perc": "hat", "mel": [0, 3, 5, 4, 2, 3, 1, 0]}, "control": "손가락으로 별을 끌어 이동하며 자동으로 별탄을 쏴요", "loopText": "5개 별하늘 서사 · 유물 6종 · 강화 5종 · 별 도감 6종 · 보스전", "codex": ["별의 씨앗", "별의 새싹", "별의 수호자", "별의 기사", "별의 왕", "별의 신"], "story": [["첫 별하늘", "별이 하나 깜빡인다"], ["오로라", "빛의 장막이 내리고"], ["혜성", "혜성이 지나간다"], ["은하", "은하가 흔들린다"], ["별의 왕좌", "별의 왕과 마주하다"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#e6e0ff", "#dff0ff", "#fff2f7", "#e6ffe9", "#fff7cc"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 071 별의 수호자 — 탄막 슈터 · 오로라 */
var PA=CFG.pal;
function aura(c,x,y,r,col){ var g=c.createRadialGradient(x,y,0,x,y,r); g.addColorStop(0,col); g.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=g; c.beginPath(); c.arc(x,y,r,0,6.283); c.fill(); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  aura(c,W*.3,120+Math.sin(t*.5)*30,220,PA[4]); aura(c,W*.7,300+Math.cos(t*.4)*40,240,PA[3]);
  for(var i=0;i<40;i++){ c.fillStyle='#fff'; c.globalAlpha=.3+.5*Math.abs(Math.sin(t+i)); c.fillRect((i*83)%W, (i*61)%H, 2,2); } c.globalAlpha=1;
}
function artBoss(c,b,t){
  aura(c,b.x,b.y,b.r*2.2,PA[4]);
  c.fillStyle=PA[1]; c.beginPath(); for(var i=0;i<7;i++){ var a=i/7*6.283+t*.5; c.lineTo(b.x+Math.cos(a)*b.r, b.y+Math.sin(a)*b.r); } c.closePath(); c.fill();
}
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
