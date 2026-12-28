/* POINT STUDIO — 064 빙상 점프 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "064", "slug": "ice-skating", "title": "빙상 점프", "tagline": "4줄 레인 음표를 탭해 점프하는 빙결 리듬 액션", "art": "빙결", "pal": ["#eaf6ff", "#1565c0", "#7b1fa2", "#bbdefb", "#90caf9"], "bgm": {"bpm": 126, "scale": "major", "lead": "sine", "bass": "sine", "perc": "hat", "mel": [0, 4, 2, 5, 3, 2, 4, 1]}, "control": "4줄 레인에 떨어지는 음표를 타이밍에 맞춰 탭해요", "loopText": "5개 링크 서사 · 유물 6종 · 강화 5종 · 기술 도감 6종 · 보스전", "codex": ["싱글 점프", "더블 점프", "트리플 점프", "스핀", "리프트", "갈라쇼"], "story": [["첫 링크", "얼음 위에 첫 발을 딛고"], ["달빛 링크", "음악이 빙판을 울린다"], ["회전", "트리플 점프가 터지고"], ["밤의 갈라쇼", "관중이 일어선다"], ["빙상의 왕", "빙결의 왕과의 승부"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#e6f4ff", "#dff0ff", "#e8e6ff", "#dff6ff", "#f2f8ff"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 064 빙상 점프 — 4줄 리듬 레인 · 빙결 */
var PA=CFG.pal;
function ice(c,x,y,w,h){ c.fillStyle=PA[3]; c.fillRect(x,y,w,h); c.strokeStyle='rgba(255,255,255,.5)'; c.lineWidth=1; c.strokeRect(x,y,w,h); }
function artBg(c,t){
  var g=c.createLinearGradient(0,0,0,H); g.addColorStop(0,'#eaf6ff'); g.addColorStop(1,'#b9d8f0');
  c.fillStyle=g; c.fillRect(0,0,W,H);
  for(var i=0;i<30;i++){ c.strokeStyle='rgba(255,255,255,.7)'; c.lineWidth=2; c.beginPath(); c.moveTo((i*73)%W,(i*41)%H); c.lineTo((i*73)%W+18,(i*41)%H+18); c.stroke(); }
}
function artNote(c,x,y){ ice(c,x-30,y-10,60,22); }
function artBoss(c,b,t){
  c.save(); c.translate(b.x,b.y);
  c.fillStyle=PA[2]; c.beginPath();
  for(var i=0;i<8;i++){ var a=i/8*6.283+t*.3; c.lineTo(Math.cos(a)*b.r, Math.sin(a)*b.r); c.lineTo(Math.cos(a+.4)*b.r*.6, Math.sin(a+.4)*b.r*.6); }
  c.closePath(); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-b.r*.25,-b.r*.15,b.r*.13,0,6.283); c.fill(); c.beginPath(); c.arc(b.r*.25,-b.r*.15,b.r*.13,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, note:artNote, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
