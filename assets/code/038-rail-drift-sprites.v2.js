/* 038-rail-drift V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt)
   opts: tint(오버레이 색), filter(none|neon|sepia|mono|halftone|ink 또는 CSS 필터) */
const V2_CHARACTERS=[{"id": "haru", "name": "하루", "role": "기관사 · 주인공", "skin": "#ffd9c2", "hair": "#8b3a2a", "hairStyle": "short", "cloth": "#2f5d8a", "trim": "#e8705a", "bg1": "#f3c98b", "bg2": "#e8705a", "acc": "hat", "eye": "#5a3421"}, {"id": "momo", "name": "모모", "role": "차장", "skin": "#ffe6d6", "hair": "#3a2c4a", "hairStyle": "bun", "cloth": "#7a2a3a", "trim": "#ffd9a8", "bg1": "#f7d9b8", "bg2": "#c24b6b", "acc": "scarf", "eye": "#6e2a4a"}, {"id": "gen", "name": "겐", "role": "정비공", "skin": "#f2c49b", "hair": "#555a52", "hairStyle": "spiky", "cloth": "#3e5a44", "trim": "#b7d7a8", "bg1": "#d8e8c8", "bg2": "#3e6b4f", "acc": "goggles", "eye": "#3a5a34"}, {"id": "baba", "name": "바바", "role": "종착역 역장", "skin": "#eec39e", "hair": "#e8e2d4", "hairStyle": "bun", "cloth": "#5a4632", "trim": "#f3e6c8", "bg1": "#efe0c2", "bg2": "#a87a4a", "acc": "glasses", "eye": "#6e5232"}, {"id": "sayo", "name": "사요", "role": "해풍 특급 선장", "skin": "#ffdfc9", "hair": "#14608a", "hairStyle": "long", "cloth": "#0f3a56", "trim": "#7fe3ff", "bg1": "#bfe3f2", "bg2": "#2f5d8a", "acc": "earring", "eye": "#14608a"}, {"id": "roku", "name": "로쿠", "role": "산악 쾌속 기관사", "skin": "#e8bfa5", "hair": "#2c2c2c", "hairStyle": "mohawk", "cloth": "#4a3220", "trim": "#d98c52", "bg1": "#e8d3ae", "bg2": "#7a4a26", "acc": "none", "eye": "#4a2c14"}, {"id": "yuki", "name": "유키", "role": "설원 대장", "skin": "#fff0e6", "hair": "#dfe9f5", "hairStyle": "long", "cloth": "#4a5d80", "trim": "#c24b6b", "bg1": "#e6eef5", "bg2": "#7a90b8", "acc": "scarf", "eye": "#4a6a9a"}];
const V2_SEGMENTS=[{"id": "prologue", "title": "프롤로그 — 폐선 통보", "cuts": [["baba", "sad", "하루야, 철도청에서 통보가 왔단다. 세 노선 모두 올해로 폐선이란다."], ["haru", "surprised", "폐선이라뇨, 역장님! 해안 마을 사람들은 이 열차로 장을 보러 다녀요."], ["momo", "angry", "적자 노선이라는 이유만으로요? 승객 명단은 제가 매일 세고 있는데요!"], ["gen", "neutral", "방법이 하나 있어. 노선 대항 레이스에서 라이벌을 이기면 존속 심사를 받는 거야."], ["haru", "determined", "레이스요? 열차로 드리프트를 거는 그 대회 말이죠."], ["momo", "smile", "커브에서 드리프트 게이지를 충전하고, 풀 때 부스트! 하루 씨 특기잖아요."], ["gen", "smile", "엔진·보일러·화물칸, 정비는 내가 맡을게. 엽전은 주워 오고."], ["baba", "smile", "해안, 산악, 설원. 세 노선 전부 이겨야 한단다, 하루야."], ["haru", "determined", "알겠어요. 좌우 조향은 맡겨주세요. 커브는 제가 먹습니다."], ["momo", "determined", "출발 신호, 제가 울릴게요. 세 노선, 전부 지켜내요!"]]}, {"id": "enter1", "title": "해안 노선 진입", "cuts": [["momo", "neutral", "해안 노선 출발! 낙석과 길잡이 소를 조심하세요."], ["gen", "neutral", "소와 부딪히면 속도가 확 떨어져. 드리프트로 넘기는 게 상책이야."], ["haru", "smile", "바닷바람 좋다. 엽전까지 주우면 정비비도 벌겠네."], ["sayo", "smile", "어머, 폐선 노선의 기관사가 해풍 특급에 도전한다고?"]]}, {"id": "face1", "title": "대면 — 해풍 특급 사요", "cuts": [["sayo", "neutral", "나는 해안 노선을 십 년 달렸어. 커브마다 파도 소리가 다르지."], ["haru", "determined", "저도 알아요. 세 번째 커브에서 파도가 철썩이는 소리, 제일 좋아해요."], ["sayo", "surprised", "…그 소리를 아는 기관사는 오랜만이네. 그래도 봐주지는 않아."], ["haru", "smile", "봐주면 서운하죠. 정정당당하게, 부스트로 승부해요!"]]}, {"id": "after1", "title": "완주 후 — 해안 노선", "cuts": [["sayo", "hurt", "졌어… 마지막 커브 드리프트, 파도를 타는 것 같았어."], ["momo", "smile", "해안 노선 존속 심사 통과! 승객분들이 박수치고 있어요!"], ["sayo", "smile", "산악 노선의 로쿠는 거칠어. 낙석을 부스트로 튕겨내야 할 거야."], ["haru", "smile", "고마워요, 사요 선장. 다음에 해안에서 차 한잔 해요."]]}, {"id": "enter2", "title": "산악 노선 진입", "cuts": [["gen", "neutral", "산악 노선은 커브가 깊어. 드리프트 게이지가 빨리 차는 대신 위험해."], ["momo", "sad", "거대 낙석이 떨어졌다는 전보예요. 부스트로 튕겨내야 한대요."], ["haru", "determined", "충돌 피해는 화물칸이 막아줄 거야. 속도를 유지하자."], ["roku", "angry", "폐선 노선 따위가 산을 오른다고? 산악 쾌속의 매운맛을 봐라!"]]}, {"id": "face2", "title": "대면 — 산악 쾌속 로쿠", "cuts": [["roku", "neutral", "산은 정직해. 겁먹은 기관사의 열차는 커브에서 바로 티가 나지."], ["haru", "angry", "겁먹은 게 아니야. 승객의 내일이 실려 있어서 신중한 거야."], ["roku", "surprised", "…승객이라. 나는 화물만 실어 나른 지 오래됐군."], ["haru", "determined", "그럼 오늘은 승객의 무게를 느껴봐. 출발!"]]}, {"id": "after2", "title": "완주 후 — 산악 노선", "cuts": [["roku", "hurt", "완패다. 네 열차는 산을 이긴 게 아니라, 산과 춤을 췄어."], ["momo", "smile", "산악 노선도 존속 심사 통과! 두 노선 남았어요, 아니 하나요!"], ["roku", "smile", "설원의 유키는 차가워. 눈보라 속 드리프트는 각오해라."], ["gen", "smile", "보일러 점검 완료. 마지막 노선, 엔진이 노래하고 있어."]]}, {"id": "enter3", "title": "설원 노선 진입", "cuts": [["momo", "sad", "설원 노선은 눈이 레일을 덮어요. 조향 반응이 둔해질 거예요."], ["baba", "neutral", "하루야, 설원 끝 종착역에서 내가 기다리마. 따뜻한 차를 끓여 놓고."], ["haru", "determined", "역장님 차 마시러 꼭 완주할게요. 드리프트 게이지, 최대 충전으로 갑니다."], ["yuki", "neutral", "설원 대장 유키. 이 노선의 겨울은 내가 지킨다."]]}, {"id": "face3", "title": "대면 — 설원 대장 유키", "cuts": [["yuki", "neutral", "설원 노선은 적자가 가장 커. 지켜도 겨울마다 빚이 쌓일 뿐이야."], ["haru", "angry", "빚보다 무서운 건, 마을이 고립되는 거야. 겨울엔 이 열차뿐이라고."], ["yuki", "sad", "…나도 안다. 그래서 더 차갑게 굴 수밖에 없었어, 심사 때문에."], ["momo", "determined", "심사는 저희가 이겨서 바꿀게요. 유키 대장, 전력으로 와주세요!"], ["haru", "determined", "마지막 레이스야. 커브마다 게이지를 채워서, 부스트로 겨울을 뚫자!"]]}, {"id": "after3", "title": "완주 후 — 설원 노선", "cuts": [["yuki", "hurt", "…졌어. 하지만 이상하게, 마음이 따뜻하네."], ["baba", "smile", "세 노선 전부 존속 확정이란다, 하루야! 철도청에서 방금 전화가 왔어!"], ["momo", "smile", "승객분들이 종착역에서 환호하고 있어요!"], ["haru", "smile", "다들 고생했어요. 이 열차는 내일도, 모레도 달립니다."]]}, {"id": "ending", "title": "엔딩 — 세 노선을 모두 달렸다", "cuts": [["gen", "smile", "정비소 앞에 엽전이 산더미야. 화물칸을 새로 달 수 있겠어."], ["sayo", "smile", "해풍 특급과 정기 교류 운행을 제안할게. 해안은 함께 지키자."], ["roku", "smile", "산악 화물도 승객 열차와 시간을 맞춰 보지. 산이 좋아할 거야."], ["yuki", "smile", "설원 제설 열차는 내가 맡을게. 겨울은 이제 무섭지 않아."], ["momo", "neutral", "무한 노선 순찰 신청이 들어왔어요. 끝없는 철도를 달리는 일이래요."], ["haru", "determined", "좋아요, 전부 받죠. 레일이 이어진 곳이면 어디든 갑니다."]]}, {"id": "trueEnding", "title": "진엔딩 — 공동 운영 철도", "cuts": [["baba", "neutral", "하루야, 도감과 유물을 다 모았구나. 이 문서를 볼 자격이 있다."], ["haru", "surprised", "우승 상금 사용처가… '세 노선 공동 운영 기금'으로 지정돼 있어요?"], ["sayo", "smile", "해풍 특급도 출자할게. 노선은 경쟁이 아니라 연결이니까."], ["roku", "determined", "산악 쾌속의 정비 기술도 내놓지. 거대 낙석은 이제 걱정 마라."], ["yuki", "smile", "설원 제설과 겨울 운행표는 내가 짤게. 고립되는 마을은 없어."], ["momo", "smile", "승객 대표 회의에서 만장일치로 통과됐어요!"], ["haru", "determined", "선언합니다. 세 노선은 누구의 것도 아니에요. 철도는, 타는 모두의 것입니다."]]}];

/* ===== V2 코드 드로잉 엔진: 초상화 감정 7종 / 주인공 / 몬스터 / 보스 / 배경 / FX =====
   tint: 오버레이 색상 문자열, filter: none|neon|sepia|mono|halftone|ink 또는 CSS 필터 문자열 */
"use strict";
const V2_EMOTIONS=["neutral","smile","angry","sad","surprised","determined","hurt"];
const V2_EMOTION_KO={neutral:"평온",smile:"미소",angry:"분노",sad:"슬픔",surprised:"놀람",determined:"결의",hurt:"고통"};
const V2_FILTERS={none:"",neon:"saturate(2.3) hue-rotate(16deg) contrast(1.18)",sepia:"sepia(0.85) contrast(1.05) brightness(1.02)",
 mono:"grayscale(1) contrast(1.12)",halftone:"grayscale(0.55) contrast(1.55) brightness(1.06)",ink:"grayscale(1) contrast(1.75) brightness(1.08)"};
function v2FilterCss(f){if(!f||f==="none")return "";return V2_FILTERS[f]!==undefined?V2_FILTERS[f]:f;}
function v2Shade(hex,f){if(!hex||hex[0]!=="#")return hex||"#888";const n=parseInt(hex.slice(1),16);
 let r=Math.max(0,Math.min(255,Math.round(((n>>16)&255)*f))),g=Math.max(0,Math.min(255,Math.round(((n>>8)&255)*f))),b=Math.max(0,Math.min(255,Math.round((n&255)*f)));
 return "rgb("+r+","+g+","+b+")";}
function v2RR(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);
 c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath();}
function v2Ell(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill();}
const V2_GLOW_CACHE={};
function v2Glow(c,x,y,r,col,alpha){let s=V2_GLOW_CACHE[col];
 if(!s){s=document.createElement("canvas");s.width=s.height=128;const q=s.getContext("2d");
  const gr=q.createRadialGradient(64,64,2,64,64,64);gr.addColorStop(0,col);gr.addColorStop(0.35,col+"aa");gr.addColorStop(1,col+"00");
  q.fillStyle=gr;q.fillRect(0,0,128,128);V2_GLOW_CACHE[col]=s;}
 c.save();c.globalAlpha=alpha===undefined?0.8:alpha;c.globalCompositeOperation="lighter";
 c.drawImage(s,x-r,y-r,r*2,r*2);c.restore();}

function drawPortraitV2(c,x,y,w,h,ch,emo,opts){
 opts=opts||{};if(V2_EMOTIONS.indexOf(emo)<0)emo="neutral";
 c.save();v2RR(c,x,y,w,h,Math.min(20,w*0.07));c.clip();
 const fc=v2FilterCss(opts.filter);if(fc){try{c.filter=fc;}catch(e){}}
 const bg=c.createLinearGradient(x,y,x+w*0.3,y+h);bg.addColorStop(0,ch.bg2);bg.addColorStop(1,ch.bg1);
 c.fillStyle=bg;c.fillRect(x,y,w,h);
 const cx=x+w/2,u=w/220,bob=opts.bob?Math.sin(opts.bob)*2.2*u:0;
 // 후광 + 장식 링 + 떠다니는 입자(결정적 패턴)
 v2Glow(c,cx,y+h*0.44,Math.min(w,h)*0.52,ch.trim,0.34);
 c.strokeStyle=ch.trim;c.globalAlpha=0.55;c.lineWidth=Math.max(1.6,2.4*u);
 c.beginPath();c.arc(cx,y+h*0.44,Math.min(w,h)*0.40,0,7);c.stroke();
 c.globalAlpha=0.28;c.beginPath();c.arc(cx,y+h*0.44,Math.min(w,h)*0.46,0.6,4.4);c.stroke();c.globalAlpha=1;
 c.fillStyle="rgba(255,255,255,.20)";
 for(let i=0;i<30;i++){const px=x+((i*83+17)%100)/100*w,py=y+((i*47+11)%100)/100*h;
  c.beginPath();c.arc(px,py,(1.1+(i%3)*0.8)*u,0,7);c.fill();}
 const fy=y+h*0.435+bob,fr=w*0.20; // 얼굴 중심/반경
 // 뒷머리(긴 머리 계열)
 if(ch.hairStyle==="long"||ch.hairStyle==="twin"||ch.hairStyle==="veil"){
  c.fillStyle=v2Shade(ch.hair,0.82);
  c.beginPath();c.moveTo(cx-fr*1.12,fy-fr*0.55);
  c.quadraticCurveTo(cx-fr*1.30,fy+fr*1.55,cx-fr*0.92,y+h*0.985);
  c.lineTo(cx+fr*0.92,y+h*0.985);
  c.quadraticCurveTo(cx+fr*1.30,fy+fr*1.55,cx+fr*1.12,fy-fr*0.55);
  c.quadraticCurveTo(cx,fy-fr*1.45,cx-fr*1.12,fy-fr*0.55);c.closePath();c.fill();
  c.fillStyle="rgba(255,255,255,.10)";
  c.beginPath();c.moveTo(cx-fr*0.95,fy-fr*0.3);c.quadraticCurveTo(cx-fr*1.05,fy+fr*1.2,cx-fr*0.72,y+h*0.97);
  c.lineTo(cx-fr*0.5,y+h*0.97);c.quadraticCurveTo(cx-fr*0.78,fy+fr*0.9,cx-fr*0.66,fy-fr*0.45);c.closePath();c.fill();}
 if(ch.hairStyle==="twin"){c.fillStyle=ch.hair;
  for(const sd of[-1,1]){c.beginPath();c.ellipse(cx+sd*fr*1.22,fy+fr*0.55,fr*0.34,fr*0.95,sd*0.22,0,7);c.fill();
   c.fillStyle=ch.trim;c.beginPath();c.arc(cx+sd*fr*1.05,fy-fr*0.42,fr*0.16,0,7);c.fill();c.fillStyle=ch.hair;}}
 // 목 + 몸통/의상
 c.fillStyle=v2Shade(ch.skin,0.88);c.fillRect(cx-fr*0.24,fy+fr*0.72,fr*0.48,fr*0.62);
 c.fillStyle="rgba(0,0,0,.14)";c.fillRect(cx-fr*0.24,fy+fr*0.72,fr*0.48,fr*0.20);
 const shY=y+h*0.715;
 c.fillStyle=ch.cloth;c.beginPath();
 c.moveTo(cx-w*0.47,y+h);c.quadraticCurveTo(cx-w*0.45,shY+8*u,cx-w*0.205,shY);
 c.lineTo(cx+w*0.205,shY);c.quadraticCurveTo(cx+w*0.45,shY+8*u,cx+w*0.47,y+h);c.closePath();c.fill();
 c.fillStyle=v2Shade(ch.cloth,0.70);c.beginPath();
 c.moveTo(cx,shY);c.lineTo(cx+w*0.205,shY);c.quadraticCurveTo(cx+w*0.45,shY+8*u,cx+w*0.47,y+h);
 c.lineTo(cx,y+h);c.closePath();c.fill();
 c.fillStyle="rgba(255,255,255,.13)";c.beginPath();
 c.moveTo(cx-w*0.40,y+h);c.quadraticCurveTo(cx-w*0.40,shY+16*u,cx-w*0.19,shY+6*u);
 c.lineTo(cx-w*0.13,shY+6*u);c.quadraticCurveTo(cx-w*0.30,shY+22*u,cx-w*0.28,y+h);c.closePath();c.fill();
 // 옷깃 V + 트림 라인 + 브로치
 c.fillStyle=ch.trim;c.beginPath();
 c.moveTo(cx-w*0.135,shY-2*u);c.lineTo(cx,y+h*0.875);c.lineTo(cx+w*0.135,shY-2*u);
 c.lineTo(cx+w*0.075,shY-2*u);c.lineTo(cx,y+h*0.815);c.lineTo(cx-w*0.075,shY-2*u);c.closePath();c.fill();
 c.strokeStyle=ch.trim;c.lineWidth=2.6*u;c.globalAlpha=0.85;
 c.beginPath();c.moveTo(cx-w*0.30,y+h*0.93);c.lineTo(cx+w*0.30,y+h*0.93);c.stroke();c.globalAlpha=1;
 v2Glow(c,cx,y+h*0.845,17*u,ch.trim,0.75);
 c.fillStyle="#fff";c.beginPath();c.arc(cx,y+h*0.845,4.6*u,0,7);c.fill();
 // 귀
 c.fillStyle=ch.skin;
 v2Ell(c,cx-fr*0.97,fy+fr*0.08,fr*0.15,fr*0.22);v2Ell(c,cx+fr*0.97,fy+fr*0.08,fr*0.15,fr*0.22);
 // 얼굴
 const fg=c.createLinearGradient(cx-fr,fy-fr,cx+fr,fy+fr*1.2);
 fg.addColorStop(0,v2Shade(ch.skin,1.07));fg.addColorStop(0.62,ch.skin);fg.addColorStop(1,v2Shade(ch.skin,0.90));
 c.fillStyle=fg;c.beginPath();c.ellipse(cx,fy,fr*0.94,fr*1.08,0,0,7);c.fill();
 c.fillStyle="rgba(255,255,255,.20)";c.beginPath();c.ellipse(cx-fr*0.34,fy-fr*0.42,fr*0.34,fr*0.20,-0.5,0,7);c.fill();
 // 앞머리
 c.fillStyle=ch.hair;const hs=ch.hairStyle;
 if(hs==="spiky"){c.beginPath();c.moveTo(cx-fr*1.0,fy-fr*0.28);
  const pts=[[-0.98,-0.72],[-0.72,-0.42],[-0.55,-1.06],[-0.28,-0.55],[-0.05,-1.18],[0.18,-0.58],[0.42,-1.04],[0.62,-0.48],[0.86,-0.86],[1.0,-0.30],[0.94,0.02],[0.55,-0.30],[0.1,-0.16],[-0.4,-0.28],[-0.86,0.0]];
  for(const p of pts)c.lineTo(cx+p[0]*fr,fy+p[1]*fr);c.closePath();c.fill();}
 else if(hs==="slick"){c.beginPath();c.moveTo(cx-fr*0.99,fy-fr*0.10);
  c.quadraticCurveTo(cx-fr*1.02,fy-fr*1.22,cx+fr*0.15,fy-fr*1.24);
  c.quadraticCurveTo(cx+fr*1.05,fy-fr*1.05,cx+fr*0.99,fy-fr*0.18);
  c.quadraticCurveTo(cx+fr*0.55,fy-fr*0.72,cx-fr*0.05,fy-fr*0.66);
  c.quadraticCurveTo(cx-fr*0.62,fy-fr*0.60,cx-fr*0.99,fy-fr*0.10);c.closePath();c.fill();
  c.strokeStyle="rgba(255,255,255,.35)";c.lineWidth=3*u;
  c.beginPath();c.moveTo(cx-fr*0.7,fy-fr*0.92);c.quadraticCurveTo(cx,fy-fr*1.16,cx+fr*0.72,fy-fr*0.86);c.stroke();}
 else if(hs==="bun"){c.beginPath();c.arc(cx,fy-fr*1.28,fr*0.42,0,7);c.fill();
  c.fillStyle=ch.trim;c.beginPath();c.arc(cx+fr*0.34,fy-fr*1.42,fr*0.13,0,7);c.fill();c.fillStyle=ch.hair;
  c.beginPath();c.moveTo(cx-fr*0.99,fy-fr*0.05);
  c.quadraticCurveTo(cx-fr*1.0,fy-fr*1.25,cx,fy-fr*1.28);
  c.quadraticCurveTo(cx+fr*1.0,fy-fr*1.25,cx+fr*0.99,fy-fr*0.05);
  c.quadraticCurveTo(cx+fr*0.5,fy-fr*0.55,cx,fy-fr*0.48);
  c.quadraticCurveTo(cx-fr*0.5,fy-fr*0.55,cx-fr*0.99,fy-fr*0.05);c.closePath();c.fill();}
 else if(hs==="mohawk"){c.beginPath();c.moveTo(cx-fr*0.34,fy-fr*0.72);
  c.quadraticCurveTo(cx-fr*0.30,fy-fr*1.85,cx+fr*0.05,fy-fr*1.72);
  c.quadraticCurveTo(cx+fr*0.38,fy-fr*1.55,cx+fr*0.34,fy-fr*0.70);
  c.quadraticCurveTo(cx,fy-fr*0.95,cx-fr*0.34,fy-fr*0.72);c.closePath();c.fill();
  c.fillStyle=v2Shade(ch.hair,0.75);c.beginPath();c.ellipse(cx,fy-fr*0.72,fr*0.97,fr*0.42,0,Math.PI,7);c.fill();}
 else if(hs==="hood"||hs==="veil"){c.fillStyle=ch.cloth;c.beginPath();
  c.moveTo(cx-fr*1.28,y+h*0.80);c.quadraticCurveTo(cx-fr*1.38,fy-fr*1.30,cx,fy-fr*1.42);
  c.quadraticCurveTo(cx+fr*1.38,fy-fr*1.30,cx+fr*1.28,y+h*0.80);
  c.lineTo(cx+fr*1.02,y+h*0.80);c.quadraticCurveTo(cx+fr*1.06,fy-fr*0.95,cx,fy-fr*1.06);
  c.quadraticCurveTo(cx-fr*1.06,fy-fr*0.95,cx-fr*1.02,y+h*0.80);c.closePath();c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=3*u;c.beginPath();
  c.moveTo(cx-fr*1.02,y+h*0.79);c.quadraticCurveTo(cx-fr*1.06,fy-fr*0.95,cx,fy-fr*1.06);
  c.quadraticCurveTo(cx+fr*1.06,fy-fr*0.95,cx+fr*1.02,y+h*0.79);c.stroke();
  c.fillStyle=ch.hair;c.beginPath();c.moveTo(cx-fr*0.9,fy-fr*0.35);
  c.quadraticCurveTo(cx,fy-fr*1.05,cx+fr*0.9,fy-fr*0.35);
  c.quadraticCurveTo(cx+fr*0.4,fy-fr*0.62,cx,fy-fr*0.55);
  c.quadraticCurveTo(cx-fr*0.4,fy-fr*0.62,cx-fr*0.9,fy-fr*0.35);c.closePath();c.fill();}
 else{ /* long/short/twin 기본 앞머리 + 옆머리 */
  c.beginPath();c.moveTo(cx-fr*1.0,fy+fr*0.30);
  c.quadraticCurveTo(cx-fr*1.08,fy-fr*1.18,cx,fy-fr*1.26);
  c.quadraticCurveTo(cx+fr*1.08,fy-fr*1.18,cx+fr*1.0,fy+fr*0.30);
  c.quadraticCurveTo(cx+fr*0.86,fy-fr*0.18,cx+fr*0.52,fy-fr*0.42);
  c.quadraticCurveTo(cx+fr*0.22,fy-fr*0.10,cx-fr*0.05,fy-fr*0.40);
  c.quadraticCurveTo(cx-fr*0.42,fy-fr*0.12,cx-fr*0.66,fy-fr*0.40);
  c.quadraticCurveTo(cx-fr*0.90,fy-fr*0.16,cx-fr*1.0,fy+fr*0.30);c.closePath();c.fill();
  if(hs==="short"){c.fillStyle=v2Shade(ch.hair,0.9);
   for(const sd of[-1,1]){c.beginPath();c.ellipse(cx+sd*fr*0.96,fy+fr*0.16,fr*0.17,fr*0.40,sd*0.12,0,7);c.fill();}}
  c.strokeStyle="rgba(255,255,255,.30)";c.lineWidth=3.4*u;c.lineCap="round";
  c.beginPath();c.moveTo(cx-fr*0.62,fy-fr*0.98);c.quadraticCurveTo(cx-fr*0.1,fy-fr*1.16,cx+fr*0.48,fy-fr*1.0);c.stroke();}
 // 눈썹 (감정)
 const browY=fy-fr*0.06,browCol=v2Shade(ch.hair,0.72);
 c.strokeStyle=browCol;c.lineWidth=4.6*u;c.lineCap="round";
 const brow={neutral:[0,0],smile:[-4,-4],angry:[9,9],sad:[-8,-8],surprised:[-10,-10],determined:[6,6],hurt:[-6,-6]}[emo];
 for(const sd of[-1,1]){const bx=cx+sd*fr*0.38,tilt=(emo==="angry"||emo==="determined")?-sd*7*u:(emo==="sad"||emo==="hurt")?sd*7*u:0;
  c.beginPath();c.moveTo(bx-fr*0.20,browY+brow[0]*u+tilt);
  c.quadraticCurveTo(bx,browY+brow[0]*u-4*u,bx+fr*0.20,browY+brow[0]*u-tilt);c.stroke();}
 // 눈
 const eyeY=fy+fr*0.20;
 for(const sd of[-1,1]){const ex=cx+sd*fr*0.38;
  if(emo==="smile"||emo==="hurt"){c.strokeStyle="#2a1c22";c.lineWidth=4.4*u;
   c.beginPath();if(emo==="smile")c.arc(ex,eyeY+3*u,fr*0.15,Math.PI*1.08,Math.PI*1.92);
   else{c.moveTo(ex-fr*0.14,eyeY-4*u);c.lineTo(ex+fr*0.14,eyeY+5*u);
    c.moveTo(ex+fr*0.14,eyeY-4*u);c.lineTo(ex-fr*0.14,eyeY+5*u);}c.stroke();continue;}
  const eh=emo==="surprised"?fr*0.20:emo==="sad"?fr*0.13:fr*0.165;
  c.fillStyle="#fff";c.beginPath();c.ellipse(ex,eyeY,fr*0.155,eh,0,0,7);c.fill();
  const look=emo==="sad"?3.5*u:0;
  const ig=c.createRadialGradient(ex,eyeY+look-2*u,1,ex,eyeY+look,fr*0.11);
  ig.addColorStop(0,v2Shade(ch.eye,1.35));ig.addColorStop(1,v2Shade(ch.eye,0.62));
  c.fillStyle=ig;c.beginPath();c.arc(ex,eyeY+look,fr*0.098,0,7);c.fill();
  c.fillStyle="#1c1218";c.beginPath();c.arc(ex,eyeY+look,fr*0.046,0,7);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(ex-fr*0.035,eyeY+look-fr*0.04,fr*0.028,0,7);c.fill();
  c.beginPath();c.arc(ex+fr*0.04,eyeY+look+fr*0.045,fr*0.016,0,7);c.fill();
  c.strokeStyle="#2a1c22";c.lineWidth=3.6*u;
  c.beginPath();c.ellipse(ex,eyeY,fr*0.16,eh+1.5*u,0,Math.PI*1.04,Math.PI*1.96);c.stroke();
  c.beginPath();c.moveTo(ex+sd*fr*0.15,eyeY-2*u);c.lineTo(ex+sd*fr*0.21,eyeY-6*u);c.stroke();}
 // 코
 c.strokeStyle="rgba(120,70,60,.55)";c.lineWidth=2.4*u;
 c.beginPath();c.moveTo(cx+2*u,fy+fr*0.38);c.quadraticCurveTo(cx+5*u,fy+fr*0.50,cx,fy+fr*0.54);c.stroke();
 // 볼터치
 if(emo==="smile"||emo==="surprised"||emo==="neutral"){c.fillStyle="rgba(255,120,150,.30)";
  v2Ell(c,cx-fr*0.58,fy+fr*0.46,fr*0.17,fr*0.09);v2Ell(c,cx+fr*0.58,fy+fr*0.46,fr*0.17,fr*0.09);}
 // 입 (감정)
 const my=fy+fr*0.72;c.strokeStyle="#8a3b46";c.fillStyle="#a44a56";c.lineWidth=4*u;c.lineCap="round";
 if(emo==="smile"){c.beginPath();c.arc(cx,my-4*u,fr*0.20,Math.PI*0.12,Math.PI*0.88);c.closePath();c.fill();
  c.fillStyle="#fff";c.fillRect(cx-fr*0.16,my-3*u,fr*0.32,5*u);}
 else if(emo==="angry"){c.beginPath();c.arc(cx,my+11*u,fr*0.15,Math.PI*1.15,Math.PI*1.85);c.stroke();
  c.strokeStyle="#fff";c.lineWidth=3*u;c.beginPath();c.moveTo(cx-fr*0.11,my+3*u);c.lineTo(cx+fr*0.11,my+3*u);c.stroke();}
 else if(emo==="sad"||emo==="hurt"){c.beginPath();c.arc(cx,my+12*u,fr*0.14,Math.PI*1.18,Math.PI*1.82);c.stroke();}
 else if(emo==="surprised"){c.beginPath();c.ellipse(cx,my+3*u,fr*0.10,fr*0.14,0,0,7);c.fill();
  c.fillStyle="#e88a96";c.beginPath();c.ellipse(cx,my+9*u,fr*0.06,fr*0.05,0,0,7);c.fill();}
 else if(emo==="determined"){c.beginPath();c.moveTo(cx-fr*0.15,my+2*u);
  c.quadraticCurveTo(cx,my-2*u,cx+fr*0.15,my+2*u);c.stroke();}
 else{c.beginPath();c.arc(cx,my-3*u,fr*0.13,Math.PI*0.18,Math.PI*0.82);c.stroke();}
 // 감정 이펙트
 if(emo==="angry"){c.strokeStyle="#ff5a5a";c.lineWidth=4.4*u;const ax=cx+fr*0.92,ay=fy-fr*0.78;
  for(let i=0;i<4;i++){const a=i*Math.PI/2+0.5;c.beginPath();
   c.moveTo(ax+Math.cos(a)*7*u,ay+Math.sin(a)*7*u);
   c.quadraticCurveTo(ax+Math.cos(a+0.7)*14*u,ay+Math.sin(a+0.7)*14*u,ax+Math.cos(a+1.2)*7*u,ay+Math.sin(a+1.2)*7*u);c.stroke();}}
 if(emo==="sad"||emo==="hurt"){c.fillStyle="rgba(120,200,255,.85)";
  for(const sd of[-1,1]){const tx=cx+sd*fr*0.40,ty=eyeY+fr*0.24;
   c.beginPath();c.moveTo(tx,ty);c.quadraticCurveTo(tx+7*u,ty+13*u,tx,ty+19*u);
   c.quadraticCurveTo(tx-7*u,ty+13*u,tx,ty);c.fill();}}
 if(emo==="surprised"){c.fillStyle="rgba(160,225,255,.9)";const sx2=cx-fr*1.02,sy2=fy-fr*0.55;
  c.beginPath();c.moveTo(sx2,sy2);c.quadraticCurveTo(sx2+8*u,sy2+15*u,sx2,sy2+22*u);
  c.quadraticCurveTo(sx2-8*u,sy2+15*u,sx2,sy2);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=3.4*u;
  for(let i=0;i<3;i++){const a=-2.2+i*0.55;c.beginPath();
   c.moveTo(cx+Math.cos(a)*fr*1.08,fy+Math.sin(a)*fr*1.08);
   c.lineTo(cx+Math.cos(a)*fr*1.24,fy+Math.sin(a)*fr*1.24);c.stroke();}}
 if(emo==="determined"){c.strokeStyle=ch.trim;c.lineWidth=3.6*u;c.globalAlpha=0.9;
  for(let i=0;i<5;i++){const a=Math.PI*(0.15+i*0.175);c.beginPath();
   c.moveTo(cx+Math.cos(a)*fr*1.14,fy-fr*0.2-Math.sin(a)*fr*0.9);
   c.lineTo(cx+Math.cos(a)*fr*1.30,fy-fr*0.2-Math.sin(a)*fr*1.02);c.stroke();}c.globalAlpha=1;}
 // 액세서리
 const acc=ch.acc;
 if(acc==="headset"){c.strokeStyle=ch.trim;c.lineWidth=6*u;
  c.beginPath();c.arc(cx,fy-fr*0.12,fr*1.04,Math.PI*1.05,Math.PI*1.95);c.stroke();
  c.fillStyle=ch.trim;v2RR(c,cx-fr*1.16,fy-fr*0.05,fr*0.22,fr*0.42,6*u);c.fill();
  v2RR(c,cx+fr*0.94,fy-fr*0.05,fr*0.22,fr*0.42,6*u);c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=3.4*u;c.beginPath();
  c.moveTo(cx+fr*1.02,fy+fr*0.36);c.quadraticCurveTo(cx+fr*0.85,fy+fr*0.78,cx+fr*0.42,fy+fr*0.82);c.stroke();
  c.fillStyle="#fff";c.beginPath();c.arc(cx+fr*0.40,fy+fr*0.82,4.4*u,0,7);c.fill();}
 else if(acc==="visor"){c.fillStyle="rgba(20,30,60,.88)";v2RR(c,cx-fr*0.78,fy-fr*0.02,fr*1.56,fr*0.34,10*u);c.fill();
  c.fillStyle=ch.trim;c.globalAlpha=0.85;v2RR(c,cx-fr*0.70,fy+fr*0.03,fr*1.40,fr*0.10,5*u);c.fill();c.globalAlpha=1;
  c.fillStyle="rgba(255,255,255,.5)";c.beginPath();
  c.moveTo(cx-fr*0.55,fy+fr*0.28);c.lineTo(cx-fr*0.2,fy-fr*0.0);c.lineTo(cx-fr*0.02,fy-fr*0.0);c.lineTo(cx-fr*0.38,fy+fr*0.28);c.closePath();c.fill();}
 else if(acc==="crown"){c.fillStyle="#ffd23f";c.strokeStyle="#b8860b";c.lineWidth=2.2*u;
  c.beginPath();c.moveTo(cx-fr*0.52,fy-fr*1.02);c.lineTo(cx-fr*0.52,fy-fr*1.38);c.lineTo(cx-fr*0.24,fy-fr*1.14);
  c.lineTo(cx,fy-fr*1.48);c.lineTo(cx+fr*0.24,fy-fr*1.14);c.lineTo(cx+fr*0.52,fy-fr*1.38);
  c.lineTo(cx+fr*0.52,fy-fr*1.02);c.closePath();c.fill();c.stroke();
  c.fillStyle=ch.trim;c.beginPath();c.arc(cx,fy-fr*1.14,fr*0.09,0,7);c.fill();}
 else if(acc==="mask"){c.fillStyle="rgba(24,20,38,.92)";c.beginPath();
  c.moveTo(cx-fr*0.72,fy-fr*0.30);c.quadraticCurveTo(cx,fy-fr*0.52,cx+fr*0.72,fy-fr*0.30);
  c.quadraticCurveTo(cx+fr*0.55,fy+fr*0.42,cx,fy+fr*0.52);
  c.quadraticCurveTo(cx-fr*0.55,fy+fr*0.42,cx-fr*0.72,fy-fr*0.30);c.closePath();c.fill();
  c.strokeStyle=ch.trim;c.lineWidth=2.6*u;c.stroke();}
 else if(acc==="goggles"){c.strokeStyle="#3a2c20";c.lineWidth=6*u;
  c.beginPath();c.moveTo(cx-fr*1.0,fy-fr*0.78);c.lineTo(cx+fr*1.0,fy-fr*0.78);c.stroke();
  for(const sd of[-1,1]){c.fillStyle="rgba(140,220,255,.75)";c.beginPath();c.arc(cx+sd*fr*0.38,fy-fr*0.78,fr*0.27,0,7);c.fill();
   c.strokeStyle=ch.trim;c.lineWidth=4.4*u;c.stroke();
   c.fillStyle="rgba(255,255,255,.65)";c.beginPath();c.arc(cx+sd*fr*0.38-fr*0.09,fy-fr*0.87,fr*0.07,0,7);c.fill();}}
 else if(acc==="hat"){c.fillStyle=ch.cloth;c.beginPath();c.ellipse(cx,fy-fr*0.86,fr*1.22,fr*0.26,0,0,7);c.fill();
  c.fillStyle=v2Shade(ch.cloth,1.12);v2RR(c,cx-fr*0.66,fy-fr*1.52,fr*1.32,fr*0.72,12*u);c.fill();
  c.fillStyle=ch.trim;c.fillRect(cx-fr*0.66,fy-fr*1.02,fr*1.32,fr*0.18);}
 else if(acc==="scarf"){c.fillStyle=ch.trim;c.beginPath();c.ellipse(cx,shY+6*u,w*0.21,fr*0.34,0,0,7);c.fill();
  c.fillStyle=v2Shade(ch.trim,0.82);c.beginPath();
  c.moveTo(cx+w*0.10,shY+10*u);c.lineTo(cx+w*0.24,y+h*0.97);c.lineTo(cx+w*0.10,y+h*0.97);
  c.lineTo(cx+w*0.02,shY+14*u);c.closePath();c.fill();}
 else if(acc==="earring"){for(const sd of[-1,1]){v2Glow(c,cx+sd*fr*1.0,fy+fr*0.42,13*u,ch.trim,0.8);
  c.fillStyle=ch.trim;c.beginPath();c.arc(cx+sd*fr*1.0,fy+fr*0.42,4.6*u,0,7);c.fill();}}
 else if(acc==="glasses"){c.strokeStyle="#2c2430";c.lineWidth=3.6*u;
  for(const sd of[-1,1]){v2RR(c,cx+sd*fr*0.38-fr*0.24,eyeY-fr*0.20,fr*0.48,fr*0.40,8*u);c.stroke();}
  c.beginPath();c.moveTo(cx-fr*0.14,eyeY-fr*0.05);c.lineTo(cx+fr*0.14,eyeY-fr*0.05);c.stroke();}
 else if(acc==="antenna"){c.strokeStyle=ch.trim;c.lineWidth=3.4*u;
  c.beginPath();c.moveTo(cx+fr*0.3,fy-fr*1.1);c.quadraticCurveTo(cx+fr*0.62,fy-fr*1.55,cx+fr*0.55,fy-fr*1.78);c.stroke();
  v2Glow(c,cx+fr*0.55,fy-fr*1.82,16*u,ch.trim,0.9);
  c.fillStyle="#fff";c.beginPath();c.arc(cx+fr*0.55,fy-fr*1.82,5*u,0,7);c.fill();}
 else if(acc==="horns"){c.fillStyle=v2Shade(ch.hair,1.25);
  for(const sd of[-1,1]){c.beginPath();c.moveTo(cx+sd*fr*0.72,fy-fr*0.88);
   c.quadraticCurveTo(cx+sd*fr*1.25,fy-fr*1.35,cx+sd*fr*1.18,fy-fr*1.72);
   c.quadraticCurveTo(cx+sd*fr*0.92,fy-fr*1.28,cx+sd*fr*0.48,fy-fr*1.05);c.closePath();c.fill();}}
 else if(acc==="bell"){c.strokeStyle=ch.trim;c.lineWidth=3*u;
  c.beginPath();c.arc(cx,shY+fr*0.30,fr*0.34,0.25,Math.PI-0.25);c.stroke();
  c.fillStyle="#ffd23f";c.beginPath();c.arc(cx,shY+fr*0.66,fr*0.17,0,7);c.fill();
  c.fillStyle="#b8860b";c.fillRect(cx-fr*0.17,shY+fr*0.64,fr*0.34,3*u);}
 // 틴트 오버레이 + 비네트
 if(opts.tint){c.globalAlpha=0.22;c.fillStyle=opts.tint;c.fillRect(x,y,w,h);c.globalAlpha=1;}
 const vg=c.createRadialGradient(cx,y+h*0.45,Math.min(w,h)*0.34,cx,y+h*0.5,Math.max(w,h)*0.78);
 vg.addColorStop(0,"rgba(0,0,0,0)");vg.addColorStop(1,"rgba(0,0,0,.30)");
 c.fillStyle=vg;c.fillRect(x,y,w,h);
 c.restore();
 c.save();v2RR(c,x+1,y+1,w-2,h-2,Math.min(19,w*0.07));
 c.strokeStyle=ch.trim;c.globalAlpha=0.75;c.lineWidth=2.4;c.stroke();c.restore();
}

function drawFXV2(c,kind,x,y,s,t,col){
 col=col||"#ffd23f";c.save();c.translate(x,y);
 if(kind==="shockwave"||kind==="ring"){for(let i=0;i<3;i++){const r=s*(0.35+i*0.3)*(0.75+0.25*Math.sin(t*6-i));
   c.strokeStyle=col;c.globalAlpha=0.85-i*0.24;c.lineWidth=Math.max(1.6,s*0.05-i);
   c.beginPath();c.arc(0,0,r,0,7);c.stroke();}}
 else if(kind==="burst"){for(let i=0;i<14;i++){const a=i/14*6.283+t*0.7,r1=s*0.18,r2=s*(0.55+0.3*Math.sin(t*9+i*2.1));
   c.strokeStyle=i%2?col:"#ffffff";c.globalAlpha=0.9;c.lineWidth=Math.max(1.6,s*0.045);c.lineCap="round";
   c.beginPath();c.moveTo(Math.cos(a)*r1,Math.sin(a)*r1);c.lineTo(Math.cos(a)*r2,Math.sin(a)*r2);c.stroke();}
  v2Glow(c,0,0,s*0.55,col,0.85);}
 else if(kind==="trail"){for(let i=0;i<7;i++){c.globalAlpha=0.55-i*0.07;
   v2Glow(c,-i*s*0.16,Math.sin(t*7+i)*s*0.05,s*(0.34-i*0.035),col,0.8);}}
 else if(kind==="sparkle"){for(let i=0;i<9;i++){const a=i*2.399,r=s*(0.25+0.55*((i*37)%10)/10);
   const px=Math.cos(a)*r,py=Math.sin(a)*r*0.8,sz=s*0.10*(0.7+0.5*Math.sin(t*8+i*1.7));
   c.fillStyle=i%2?col:"#ffffff";c.globalAlpha=0.95;c.beginPath();
   c.moveTo(px,py-sz);c.quadraticCurveTo(px,py,px+sz,py);c.quadraticCurveTo(px,py,px,py+sz);
   c.quadraticCurveTo(px,py,px-sz,py);c.quadraticCurveTo(px,py,px,py-sz);c.fill();}}
 else if(kind==="slash"){c.rotate(-0.6+0.15*Math.sin(t*5));
  const gr=c.createLinearGradient(-s,0,s,0);gr.addColorStop(0,col+"00");gr.addColorStop(0.5,"#ffffff");gr.addColorStop(1,col+"00");
  c.fillStyle=gr;c.beginPath();c.moveTo(-s,s*0.16);c.quadraticCurveTo(0,-s*0.34,s,s*0.10);
  c.quadraticCurveTo(0,-s*0.05,-s,s*0.16);c.fill();}
 c.restore();c.globalAlpha=1;
}

/* ===== 038 테마 드로잉: 우키요에 목판 × 세가이하 파도 ===== */
const V2_CHAPTERS=[{name:"해안 노선",sky:["#f3c98b","#e8705a"],accent:"#2f5d8a"},
 {name:"산악 노선",sky:["#b7d7a8","#3e6b4f"],accent:"#d98c52"},
 {name:"설원 노선",sky:["#e6eef5","#4a5d80"],accent:"#c24b6b"}];
function v2Seigaiha(c,x,y,r,col,alpha){c.save();c.globalAlpha=alpha;c.strokeStyle=col;c.lineWidth=2.2;
 for(let i=1;i<=3;i++){c.beginPath();c.arc(x,y,r*i/3,Math.PI,7);c.stroke();}c.restore();}
function v2DrawTrain(c,x,y,s,t,body,trim,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 c.fillStyle="rgba(255,255,255,.85)";
 for(let i=0;i<4;i++){const py=-s*0.85-i*s*0.24,px=Math.sin(t*3+i*1.4)*s*0.10-i*s*0.06;
  c.globalAlpha=0.75-i*0.16;c.beginPath();c.arc(px,py,s*(0.16+i*0.055),0,7);c.fill();}
 c.globalAlpha=1;
 c.fillStyle="#2c2c2c";c.fillRect(-s*0.10,-s*0.86,s*0.20,s*0.34);
 c.fillRect(-s*0.16,-s*0.94,s*0.32,s*0.10);
 const bg4=c.createLinearGradient(-s*0.55,0,s*0.55,0);
 bg4.addColorStop(0,body);bg4.addColorStop(0.5,"#ffffff");bg4.addColorStop(0.52,body);bg4.addColorStop(1,body);
 c.fillStyle=body;c.strokeStyle="#1a1a1a";c.lineWidth=s*0.045;
 v2RR(c,-s*0.52,-s*0.55,s*1.04,s*1.02,s*0.14);c.fill();c.stroke();
 c.fillStyle="rgba(255,255,255,.28)";v2RR(c,-s*0.52,-s*0.55,s*0.30,s*1.02,s*0.14);c.fill();
 c.fillStyle="#20303f";v2RR(c,-s*0.36,-s*0.42,s*0.72,s*0.40,s*0.09);c.fill();
 c.strokeStyle="#1a1a1a";c.stroke();
 c.fillStyle="rgba(190,235,255,.75)";c.beginPath();
 c.moveTo(-s*0.28,-s*0.06);c.lineTo(-s*0.05,-s*0.38);c.lineTo(s*0.08,-s*0.38);
 c.lineTo(-s*0.14,-s*0.06);c.closePath();c.fill();
 v2Glow(c,0,s*0.22,s*0.34,"#ffd23f",0.85);
 c.fillStyle="#ffe9a8";c.beginPath();c.arc(0,s*0.22,s*0.13,0,7);c.fill();
 c.strokeStyle="#1a1a1a";c.lineWidth=s*0.035;c.stroke();
 c.fillStyle=trim;c.fillRect(-s*0.52,s*0.36,s*1.04,s*0.11);
 c.strokeStyle="#1a1a1a";c.strokeRect(-s*0.52,s*0.36,s*1.04,s*0.11);
 c.fillStyle="#2c2c2c";
 for(const sd of[-1,1]){c.beginPath();c.arc(sd*s*0.36,s*0.56,s*0.15,0,7);c.fill();
  c.strokeStyle="#888";c.lineWidth=s*0.03;
  c.beginPath();c.moveTo(sd*s*0.36-s*0.11,s*0.56);c.lineTo(sd*s*0.36+s*0.11,s*0.56);c.stroke();}
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.95,0,7);c.fill();}
 c.restore();}
function v2DrawHero(c,x,y,s,t,opts){v2DrawTrain(c,x,y,s,t,"#2f5d8a","#e8705a",opts);}
function v2DrawMonster(c,x,y,s,t,kind,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 kind=kind||"rock";
 if(kind==="cow"){c.fillStyle="#f5efe2";c.strokeStyle="#2c2118";c.lineWidth=s*0.045;
  c.beginPath();c.ellipse(0,s*0.05,s*0.58,s*0.40,0,0,7);c.fill();c.stroke();
  c.fillStyle="#4a3428";c.beginPath();c.ellipse(-s*0.18,-s*0.05,s*0.24,s*0.18,0.4,0,7);c.fill();
  c.beginPath();c.ellipse(s*0.28,s*0.16,s*0.18,s*0.13,-0.3,0,7);c.fill();
  c.fillStyle="#f5efe2";c.beginPath();c.ellipse(s*0.62,-s*0.18,s*0.26,s*0.24,0,0,7);c.fill();c.stroke();
  c.fillStyle="#e8a8b8";c.beginPath();c.ellipse(s*0.74,-s*0.06,s*0.16,s*0.12,0,0,7);c.fill();
  c.fillStyle="#2c2118";c.beginPath();c.arc(s*0.58,-s*0.26,s*0.045,0,7);c.fill();
  c.strokeStyle="#d8c9a8";c.lineWidth=s*0.07;c.lineCap="round";
  c.beginPath();c.moveTo(s*0.44,-s*0.40);c.quadraticCurveTo(s*0.52,-s*0.58,s*0.66,-s*0.56);c.stroke();
  c.fillStyle="#ffd23f";c.beginPath();c.arc(s*0.48,s*0.08,s*0.09,0,7);c.fill();
  c.strokeStyle="#2c2118";c.lineWidth=s*0.09;
  for(const lx of[-0.38,-0.12,0.22,0.44]){c.beginPath();
   c.moveTo(lx*s,s*0.36);c.lineTo(lx*s+Math.sin(t*3+lx*9)*s*0.05,s*0.72);c.stroke();}}
 else if(kind==="coin"){v2Glow(c,0,0,s*0.75,"#ffd23f",0.8);
  const sq=Math.abs(Math.cos(t*4))*0.75+0.25;c.scale(sq,1);
  c.fillStyle="#e8b04a";c.strokeStyle="#8a5c14";c.lineWidth=s*0.05;
  c.beginPath();c.arc(0,0,s*0.46,0,7);c.fill();c.stroke();
  c.strokeStyle="#b87f22";c.lineWidth=s*0.035;c.beginPath();c.arc(0,0,s*0.34,0,7);c.stroke();
  c.fillStyle="#8a5c14";c.font="900 "+Math.round(s*0.42)+"px serif";
  c.textAlign="center";c.textBaseline="middle";c.fillText("엽",0,s*0.03);}
 else{const big=kind==="rockB"?1.35:1;c.scale(big,big);
  const rg=c.createLinearGradient(-s*0.5,-s*0.5,s*0.5,s*0.5);
  rg.addColorStop(0,"#b8b0a2");rg.addColorStop(0.55,"#7d7668");rg.addColorStop(1,"#4c463c");
  c.fillStyle=rg;c.strokeStyle="#1f1c16";c.lineWidth=s*0.05;
  c.beginPath();c.moveTo(-s*0.55,s*0.42);c.lineTo(-s*0.42,-s*0.18);c.lineTo(-s*0.08,-s*0.52);
  c.lineTo(s*0.38,-s*0.34);c.lineTo(s*0.58,s*0.14);c.lineTo(s*0.40,s*0.44);
  c.closePath();c.fill();c.stroke();
  c.strokeStyle="rgba(31,28,22,.65)";c.lineWidth=s*0.035;
  c.beginPath();c.moveTo(-s*0.08,-s*0.52);c.lineTo(s*0.02,-s*0.05);c.lineTo(-s*0.22,s*0.30);c.stroke();
  c.beginPath();c.moveTo(s*0.38,-s*0.34);c.lineTo(s*0.16,s*0.05);c.stroke();
  c.fillStyle="rgba(255,255,255,.35)";c.beginPath();
  c.moveTo(-s*0.42,-s*0.18);c.lineTo(-s*0.08,-s*0.52);c.lineTo(s*0.02,-s*0.05);
  c.lineTo(-s*0.22,s*0.02);c.closePath();c.fill();}
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.9,0,7);c.fill();}
 c.restore();}
function v2DrawBoss(c,x,y,s,t,zone,opts){
 const bodies=["#14608a","#7a4a26","#4a5d80"],trims=["#7fe3ff","#d98c52","#c24b6b"];
 const k=((zone||1)-1)%3;
 v2DrawTrain(c,x,y,s*1.12,t,bodies[k],trims[k],opts);
 c.save();c.translate(x,y);
 c.fillStyle="#f3e6c8";c.strokeStyle="#1a1a1a";c.lineWidth=s*0.035;
 v2RR(c,-s*0.30,-s*1.28,s*0.60,s*0.34,s*0.06);c.fill();c.stroke();
 c.fillStyle="#1a1a1a";c.font="900 "+Math.round(s*0.24)+"px serif";
 c.textAlign="center";c.textBaseline="middle";
 c.fillText(["해풍","쾌속","설원"][k],0,-s*1.10);c.restore();}
function v2DrawBackground(c,w,h,zone,scroll,opts){opts=opts||{};const z=V2_CHAPTERS[Math.min(2,Math.max(0,(zone||1)-1))];
 c.save();if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,z.sky[0]);gr.addColorStop(1,z.sky[1]);
 c.fillStyle=gr;c.fillRect(0,0,w,h);
 v2Glow(c,w*0.80,h*0.15,110,"#fff3d6",0.8);
 c.fillStyle="#c23a2e";c.beginPath();c.arc(w*0.80,h*0.15,44,0,7);c.fill();
 c.strokeStyle="#1a1a1a";c.lineWidth=3;c.stroke();
 for(let layer=0;layer<3;layer++){const base=h*(0.42+layer*0.17);
  const off=(scroll*(0.14+layer*0.16))%(w*0.9);
  c.fillStyle=["rgba(47,93,138,.35)","rgba(47,93,138,.55)","rgba(26,42,64,.75)"][layer];
  c.strokeStyle="rgba(26,26,26,.55)";c.lineWidth=2.4;
  for(let i=-1;i<3;i++){const mx=i*w*0.9-off+w*0.2,mh=h*(0.20+layer*0.05);
   c.beginPath();c.moveTo(mx-w*0.42,base);c.lineTo(mx,base-mh);c.lineTo(mx+w*0.42,base);
   c.closePath();c.fill();c.stroke();
   c.fillStyle="rgba(255,255,255,.9)";c.beginPath();
   c.moveTo(mx-mh*0.20,base-mh*0.78);c.lineTo(mx,base-mh);c.lineTo(mx+mh*0.20,base-mh*0.78);
   c.quadraticCurveTo(mx,base-mh*0.66,mx-mh*0.20,base-mh*0.78);c.fill();
   c.fillStyle=["rgba(47,93,138,.35)","rgba(47,93,138,.55)","rgba(26,42,64,.75)"][layer];}}
 const waveOff=(scroll*0.55)%64;
 for(let ry=0;ry<4;ry++)for(let rx=-1;rx<w/64+1;rx++){
  v2Seigaiha(c,rx*64+(ry%2?32:0),h*0.80+ry*30+waveOff*0.22,32,"#f3e6c8",0.35);}
 c.strokeStyle="rgba(26,26,26,.75)";c.lineWidth=2.6;
 for(let i=0;i<6;i++){const bx=((i*131)%100)/100*w,by=h*(0.10+((i*37)%22)/100)+Math.sin(scroll*0.02+i)*4;
  c.beginPath();c.moveTo(bx-13,by);c.quadraticCurveTo(bx-4,by-8,bx,by);
  c.quadraticCurveTo(bx+4,by-8,bx+13,by);c.stroke();}
 if(opts.tint){c.globalAlpha=0.16;c.fillStyle=opts.tint;c.fillRect(0,0,w,h);}
 c.restore();}
const GameSpritesV2={characters:V2_CHARACTERS,emotions:V2_EMOTIONS,emotionNames:V2_EMOTION_KO,
 chapters:V2_CHAPTERS,filters:Object.keys(V2_FILTERS),
 drawPortrait:function(c,x,y,w,h,charId,emo,opts){
  const ch=V2_CHARACTERS.find(k=>k.id===charId)||V2_CHARACTERS[0];
  drawPortraitV2(c,x,y,w,h,ch,emo,opts);},
 drawHero:v2DrawHero,drawMonster:v2DrawMonster,drawBoss:v2DrawBoss,
 drawBackground:v2DrawBackground,drawFX:drawFXV2};
if(typeof window!=="undefined")window.GameSpritesV2=GameSpritesV2;
