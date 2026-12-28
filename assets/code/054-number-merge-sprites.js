/* POINT STUDIO — 054 수 배열 전투 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "054", "slug": "number-merge", "title": "수 배열 전투", "tagline": "숫자를 합쳐 수호수를 키우는 종이공예 합성 전략", "art": "종이공예", "pal": ["#fdf6e3", "#ff9f68", "#2a9d8f", "#ffe8c2", "#a8dadc"], "bgm": {"bpm": 88, "scale": "dor", "lead": "triangle", "bass": "sine", "perc": "lofi", "mel": [0, 3, 1, 4, 2, 5, 1, 3]}, "control": "같은 숫자 타일을 이어 붙여 합치면 큰 수가 적을 자동 공격해요", "loopText": "5개 책상 서사 · 유물 6종 · 강화 5종 · 수 도감 6종 · 구름 몬스터 · 보스전", "codex": ["2의 씨앗", "4의 싹", "8의 줄기", "16의 가지", "32의 열매", "64의 거목"], "story": [["첫 책상", "숫자들이 종이 위로 쏟아진다"], ["접힌 교실", "합치면 합칠수록 커지는 소리"], ["잉크 창고", "먹구름이 창고를 덮친다"], ["천 개의 종이", "숫자로 구름을 밀어내라"], ["거목의 책상", "64의 거목을 세워라"]], "relics": [{"n": "각도기", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "접는 손", "d": "합성 속도 +15%", "e": {"s": 0.15}}, {"n": "두꺼운 노트", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 지우개", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 연필", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "색종이 뭉치", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff6e0", "#ffe8d0", "#e6f0ff", "#fff2c9", "#e4fbe9"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* ===== 054 수 배열 전투 — 합성 전략 · 종이공예 ===== */
var PA=CFG.pal;
function paper(c,x,y,w,h,col,sh){ if(sh){ c.fillStyle='rgba(90,70,50,.18)'; c.fillRect(x+4,y+5,w,h); } c.fillStyle=col; c.fillRect(x,y,w,h); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  paper(c,0,0,W,150,PA[3],false); paper(c,-20,120,220,90,PA[4],true); paper(c,230,110,200,80,PA[2],true);
  c.fillStyle='rgba(255,255,255,.5)';
  for(var i=0;i<9;i++){ c.beginPath(); c.arc(40+i*44, 60+Math.sin(t+i)*6, 14, 0, 6.283); c.fill(); }
  c.strokeStyle='rgba(120,100,80,.15)'; c.lineWidth=1;
  for(var k=0;k<20;k++){ c.beginPath(); c.moveTo(0, 160+k*32); c.lineTo(W, 160+k*32); c.stroke(); }
}
function artFoe(c,e,t){
  c.save(); c.translate(e.x,e.y);
  c.fillStyle='rgba(90,70,50,.2)'; c.beginPath(); c.arc(4,5,e.r,0,6.283); c.fill();
  c.fillStyle=PA[4]; c.beginPath(); c.arc(0,0,e.r,0,6.283); c.fill();
  c.beginPath(); c.arc(-e.r*.7,e.r*.2,e.r*.5,0,6.283); c.fill(); c.beginPath(); c.arc(e.r*.7,e.r*.2,e.r*.5,0,6.283); c.fill();
  c.fillStyle='#fff'; c.beginPath(); c.arc(-e.r*.3,-e.r*.1,e.r*.15,0,6.283); c.fill(); c.beginPath(); c.arc(e.r*.3,-e.r*.1,e.r*.15,0,6.283); c.fill();
  c.restore();
}
window.GameSprites={bg:artBg, foe:artFoe};

  window.POINT_SPRITES = window.GameSprites;
})();
