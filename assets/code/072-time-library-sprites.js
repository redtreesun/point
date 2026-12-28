/* POINT STUDIO — 072 시간 도서관 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "072", "slug": "time-library", "title": "시간 도서관", "tagline": "뒤섞인 페이지를 순서대로 맞추는 세피아 판화 퍼즐", "art": "세피아 판화", "pal": ["#f4e9d0", "#4a3a22", "#b08a4f", "#e8d8b8", "#d9c49a"], "bgm": {"bpm": 92, "scale": "major", "lead": "triangle", "bass": "sine", "perc": "lofi", "mel": [0, 2, 4, 5, 3, 1, 2, 4]}, "control": "뒤섞인 숫자를 1부터 차례로 탭해요", "loopText": "5개 서가 서사 · 유물 6종 · 강화 5종 · 책 도감 6종 · 보스전", "codex": ["시작의 책", "기억의 책", "시간의 책", "예언의 책", "끝의 책", "무한의 책"], "story": [["첫 서가", "먼지 쌓인 책이 열린다"], ["기억의 서가", "페이지가 뒤섞이고"], ["시간의 서고", "시계가 거꾸로 돌고"], ["예언의 페이지", "한 줄만 남았다"], ["무한의 서고", "시간의 책을 펼쳐라"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#fff6e0", "#f7ecd2", "#e9e0cf", "#fff2cc", "#e9f3e0"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 072 시간 도서관 — 순서 맞추기 퍼즐 · 세피아 판화 */
var PA=CFG.pal;
function etch(c,x,y,w,h){ c.strokeStyle=PA[1]; c.lineWidth=2; c.strokeRect(x,y,w,h); c.fillStyle='rgba(0,0,0,.05)'; c.fillRect(x,y,w,h); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<14;i++) etch(c, 20+i*30, 110, 24, H-220);
  for(var j=0;j<10;j++){ c.strokeStyle='rgba(80,60,30,.2)'; c.lineWidth=1; c.beginPath(); c.moveTo(0, 100+j*60); c.lineTo(W, 100+j*60); c.stroke(); }
}
function artBoss(c,b,t){ etch(c,b.x-b.r,b.y-b.r,b.r*2,b.r*2); c.fillStyle=PA[1]; c.font='bold '+b.r+'px serif'; c.textAlign='center'; c.fillText('?', b.x, b.y+b.r*.4); }
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
