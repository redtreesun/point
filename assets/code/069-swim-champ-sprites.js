/* POINT STUDIO — 069 수영 선수권 · 스프라이트 코드 (v3에서 추출) */
/* 사용: <script src="...sprites.js"></script> → window.GameSprites.{bg, ...}(ctx, ...) */
(function(){
  var CFG = {"no": "069", "slug": "swim-champ", "title": "수영 선수권", "tagline": "좌우를 번갈아 탭해 물살을 가르는 모자이크 수영", "art": "모자이크", "pal": ["#e8fbff", "#0077b6", "#ffb703", "#caf0f8", "#90e0ef"], "bgm": {"bpm": 112, "scale": "major", "lead": "sine", "bass": "sine", "perc": "lofi", "mel": [0, 4, 2, 5, 3, 1, 4, 2]}, "control": "왼손·오른손을 번갈아 리듬에 맞춰 탭해요", "loopText": "5개 대회 서사 · 유물 6종 · 강화 5종 · 영법 도감 6종 · 보스전", "codex": ["자유형", "평영", "배영", "접영", "개인혼영", "계영"], "story": [["첫 레인", "물에 들어간다"], ["스타트대", "출발 신호와 함께"], ["접영", "팔이 무거워지고"], ["결승 레인", "물보라가 사방으로"], ["올림픽 레인", "마지막 한 번"]], "relics": [{"n": "공격의 표식", "d": "공격력 +18%", "e": {"p": 0.18}}, {"n": "빠른 발", "d": "속도 +15%", "e": {"s": 0.15}}, {"n": "단단한 보호구", "d": "체력 +25%", "e": {"h": 0.25}}, {"n": "큰 시야", "d": "범위 +25%", "e": {"m": 0.25}}, {"n": "동전 주머니", "d": "코인 +20%", "e": {"g": 0.2}}, {"n": "균형의 표식", "d": "공격력 +10%, 체력 +10%", "e": {"p": 0.1, "h": 0.1}}], "tints": ["#e6fbff", "#dff3ff", "#fff7cc", "#e6f0ff", "#e9ffee"], "mode": "custom"};
  var W=390, H=800;
  function rnd(a,b){ return a+Math.random()*(b-a); }
  function clamp(v,a,b){ return v<a?a:(v>b?b:v); }
  function dist(x1,y1,x2,y2){ var dx=x1-x2, dy=y1-y2; return Math.sqrt(dx*dx+dy*dy); }
  function lerp(a,b,t){ return a+(b-a)*t; }
/* 069 수영 선수권 — 좌우 교대 리듬 스트로크 · 모자이크 */
var PA=CFG.pal;
function tile(c,x,y,s,col){ c.fillStyle=col; c.fillRect(x,y,s,s); c.strokeStyle='rgba(255,255,255,.35)'; c.lineWidth=1; c.strokeRect(x,y,s,s); }
function artBg(c,t){
  c.fillStyle=PA[0]; c.fillRect(0,0,W,H);
  for(var i=0;i<W;i+=24) for(var j=0;j<H;j+=24) tile(c,i,j,22, ((i/24+j/24)%2)?PA[3]:PA[4]);
  c.fillStyle='rgba(255,255,255,.25)'; c.fillRect(0,0,W,H);
}
function artBoss(c,b,t){ tile(c,b.x-b.r,b.y-b.r,b.r*2,PA[2]); tile(c,b.x-b.r*.5,b.y-b.r*.5,b.r,PA[1]); }
window.GameSprites={bg:artBg, boss:artBoss};

  window.POINT_SPRITES = window.GameSprites;
})();
