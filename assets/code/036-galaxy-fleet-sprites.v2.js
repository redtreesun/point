/* 036-galaxy-fleet V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt)
   opts: tint(오버레이 색), filter(none|neon|sepia|mono|halftone|ink 또는 CSS 필터) */
const V2_CHARACTERS=[{"id": "yeonha", "name": "서연하", "role": "아스트라 함장 · 주인공", "skin": "#ffd9c2", "hair": "#2b3a8f", "hairStyle": "long", "cloth": "#1d2b6e", "trim": "#39d5ff", "bg1": "#0b0d2a", "bg2": "#2b1450", "acc": "headset", "eye": "#2e7fe8"}, {"id": "mir", "name": "미르", "role": "항법 AI · 부관", "skin": "#ffe6d6", "hair": "#7fe8ff", "hairStyle": "twin", "cloth": "#123a4d", "trim": "#7dffd4", "bg1": "#06222e", "bg2": "#0e4050", "acc": "antenna", "eye": "#12b5a5"}, {"id": "doyun", "name": "한도윤", "role": "기관사", "skin": "#f2c49b", "hair": "#4a2c17", "hairStyle": "spiky", "cloth": "#5a3418", "trim": "#ffb347", "bg1": "#241108", "bg2": "#4d2410", "acc": "goggles", "eye": "#7a4a21"}, {"id": "rua", "name": "루아", "role": "통신관", "skin": "#ffdfc9", "hair": "#ff7ab8", "hairStyle": "bun", "cloth": "#4d1440", "trim": "#ff9ad0", "bg1": "#220a2e", "bg2": "#5a1040", "acc": "earring", "eye": "#c23a86"}, {"id": "karhan", "name": "카르한", "role": "드레드노트 제독 · 옛 스승", "skin": "#e8bfa5", "hair": "#c9d4e8", "hairStyle": "slick", "cloth": "#2c3550", "trim": "#9fb6d8", "bg1": "#0a0f22", "bg2": "#26355c", "acc": "glasses", "eye": "#5a6f95"}, {"id": "vespa", "name": "베스파", "role": "하이브 퀸", "skin": "#d9f2c2", "hair": "#2e7d32", "hairStyle": "long", "cloth": "#17451f", "trim": "#8dff6a", "bg1": "#071f10", "bg2": "#14502a", "acc": "horns", "eye": "#3fae4a"}, {"id": "orfe", "name": "오르페", "role": "성운 간수", "skin": "#e6dcff", "hair": "#8a5cff", "hairStyle": "veil", "cloth": "#2a1450", "trim": "#c79bff", "bg1": "#12082e", "bg2": "#3d1470", "acc": "mask", "eye": "#8a5cff"}];
const V2_SEGMENTS=[{"id": "prologue", "title": "프롤로그 — 꺼진 등대", "cuts": [["rua", "surprised", "함장님, 제1성운 등대 신호가 또 끊겼어요. 세 번째예요, 이번 달만."], ["yeonha", "neutral", "등대가 꺼지면 항로가 닫히고, 닫힌 항로는 마을 하나를 굶기지."], ["mir", "neutral", "연하, 항법 차트 갱신 완료. 우회 항로는 연료가 세 배 들어."], ["doyun", "angry", "세 배? 아스트라 연료통이 무슨 마법 주머니인 줄 알아?"], ["yeonha", "determined", "그래서 직접 간다. 등대가 왜 꺼지는지, 눈으로 확인한다."], ["rua", "sad", "연방 함대는 '조사 중'이라는 말만 반복해요. 벌써 반년째."], ["mir", "smile", "걱정 마, 루아. 아스트라는 작지만, 연하의 조종은 연방 평균의 4.2배야."], ["doyun", "smile", "칭찬인지 욕인지 모르겠네. 엔진은 준비됐어, 함장."], ["yeonha", "smile", "좋아. 왼쪽 스틱은 이동, 오른쪽은 조준. 합체 게이지가 차면 한 방에 뒤집는다."], ["yeonha", "determined", "출격한다. 세 등대를 전부 되켜기 전엔 돌아오지 않아."]]}, {"id": "enter1", "title": "제1성운 진입", "cuts": [["mir", "neutral", "제1성운 진입. 정찰기 반응 다수, 좌우로 흔들며 돌진 패턴이야."], ["rua", "surprised", "저 마킹… 연방 정찰기예요. 왜 우리를 향해 포문을 열죠?"], ["yeonha", "angry", "경고 사격도 없이? 카르한 제독, 대체 무슨 짓을 한 거야."], ["doyun", "determined", "선체 걱정 마. 방패는 내가 붙들고 있을게, 함장은 쏴."]]}, {"id": "face1", "title": "대면 — 드레드노트", "cuts": [["karhan", "neutral", "연하. 돌아가라. 이 성운은 연방의 봉쇄 구역이다."], ["yeonha", "angry", "스승님, 등대를 끈 게 연방이었어요? 마을들이 굶고 있다고요!"], ["karhan", "sad", "…봉쇄는 내가 건 게 아니다. 하지만 명령을 어긴 함장은 격침뿐이지."], ["yeonha", "determined", "그럼 격침해 보세요. 저는 항로를 여는 쪽에 서겠습니다."]]}, {"id": "after1", "title": "격파 후 — 첫 등대", "cuts": [["karhan", "hurt", "훌륭하다… 내 제자답군. 등대 제어 코드는 네 함선에 넘겼다."], ["rua", "smile", "등대 점등 확인! 제1항로, 다시 열렸어요!"], ["karhan", "neutral", "조심해라. 제2성운은 연방도 손을 뗀 곳, 하이브의 영역이다."], ["yeonha", "smile", "고맙습니다, 스승님. 다음에 만날 땐 차 한잔 하죠."]]}, {"id": "enter2", "title": "제2성운 진입", "cuts": [["mir", "surprised", "생체 반응 급증. 포대기와 유도 기뢰가 섞여 있어, 연하."], ["doyun", "angry", "기뢰가 쫓아온다고? 가까이 오기 전에 쏘는 수밖에 없겠네."], ["rua", "sad", "통신 채널에… 노래 같은 신호가 섞여요. 누가 부르는 거죠?"], ["yeonha", "determined", "하이브 퀸의 부름이겠지. 겁먹지 마, 리듬을 읽으면 피할 수 있어."]]}, {"id": "face2", "title": "대면 — 하이브 퀸", "cuts": [["vespa", "smile", "작은 함선아, 내 아이들을 아프게 했구나. 벌집에 돌을 던진 대가야."], ["yeonha", "neutral", "당신 아이들이 등대를 갉아먹고 있어. 항로가 닫히면 모두가 굶어."], ["vespa", "angry", "굶는 건 우리도 마찬가지야! 연방이 우리 먹이별을 봉쇄했으니까!"], ["mir", "surprised", "연하, 하이브의 말… 항법 기록과 일치해. 봉쇄령은 연방이 먼저였어."]]}, {"id": "after2", "title": "격파 후 — 두 번째 등대", "cuts": [["vespa", "hurt", "졌어… 하지만 기억해, 작은 함장. 굶주린 벌집은 다시 모여."], ["yeonha", "sad", "약속할게. 등대가 켜지면 먹이별 항로부터 열겠다고 연방에 요구하겠어."], ["vespa", "smile", "…그 말, 벌집 전체가 들었다. 두 번째 등대는 네 것이다."], ["doyun", "smile", "협상으로 끝나다니. 함장, 오늘 저녁은 내가 쏜다."]]}, {"id": "enter3", "title": "제3성운 진입", "cuts": [["rua", "sad", "제3성운은 신호가 닿지 않아요. 마치 누군가 소리를 삼키는 것 같아요."], ["mir", "neutral", "성운 간수 오르페. 항로의 문지기이자, 봉인의 집행자라고 기록돼 있어."], ["doyun", "determined", "원형 탄막이든 조준탄이든, 엔진은 끝까지 버틴다."], ["yeonha", "determined", "마지막 등대야. 전원, 자리 지켜. 아스트라, 전속 전진."]]}, {"id": "face3", "title": "대면 — 성운 간수", "cuts": [["orfe", "neutral", "세 등대를 모두 켜려는 자여. 항로가 열리면 전쟁도 함께 열린다."], ["yeonha", "angry", "닫힌 항로에서도 사람은 죽어. 굶어서, 고립돼서."], ["orfe", "sad", "나는 백 년 전 전쟁을 봉인했다. 그 대가가 침묵이었다."], ["rua", "determined", "침묵 속에서도 마을들은 서로를 불렀어요. 그게 항로예요."], ["yeonha", "determined", "오르페, 봉인을 풀어. 전쟁이 오면 그때 막으면 돼. 지금은 길을 열어."]]}, {"id": "after3", "title": "격파 후 — 세 번째 등대", "cuts": [["orfe", "hurt", "…내 봉인이, 너희의 목소리에 졌구나."], ["mir", "smile", "제3등대 점등! 세 항로 전부 연결됐어, 연하!"], ["orfe", "smile", "가라, 작은 함장. 다만 항로의 주인이 되려 하지는 마라."], ["yeonha", "smile", "주인이 아니라 길잡이로 남을게. 그게 아스트라의 방식이야."]]}, {"id": "ending", "title": "엔딩 — 성운을 넘어", "cuts": [["rua", "smile", "연방에서 회신이 왔어요. 봉쇄령 철회, 먹이별 항로 개방이래요!"], ["doyun", "smile", "카르한 제독이 증언했다더군. 스승님, 의리 있네."], ["mir", "smile", "세 등대 정상 가동. 마을 보급선, 전부 출발했어."], ["yeonha", "neutral", "다들 고생했어. 아스트라는 이제 순찰 항로로 돌아간다."], ["rua", "neutral", "무한 항로 순찰 신청이 벌써 열두 건이에요, 함장님."], ["yeonha", "determined", "좋아, 전부 받는다. 등대가 켜진 곳이면 어디든 간다."]]}, {"id": "trueEnding", "title": "진엔딩 — 개방 항로 선언", "cuts": [["orfe", "neutral", "도감과 유물을 모아 온 자여. 항로의 진실을 볼 자격이 있다."], ["yeonha", "surprised", "이건… 등대 제어권의 원본 문서? 소유자가 '항해자 전체'로 돼 있어."], ["karhan", "smile", "연방도, 하이브도 주인이 아니었다. 처음부터 모두의 길이었지."], ["vespa", "smile", "벌집도 서명하겠다. 먹이별과 마을, 같은 항로를 쓰자."], ["mir", "determined", "개방 항로 선언문, 전 성운에 송출 준비 완료."], ["rua", "smile", "마을들에서 답신이 쏟아져요. '고맙다'는 말이 제일 많아요."], ["yeonha", "determined", "선언한다. 세 등대는 누구의 것도 아니다. 길은, 여는 자의 것이 아니라 걷는 모두의 것이다."]]}];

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

/* ===== 036 테마 드로잉: 레트로 SF 셀 애니 × 네온 성운 ===== */
const V2_CHAPTERS=[{name:"제1성운",sky:["#0b0d2a","#2b1450"],accent:"#39d5ff"},
 {name:"제2성운",sky:["#06222e","#0e4050"],accent:"#8dff6a"},
 {name:"제3성운",sky:["#1a0a2e","#5a1040"],accent:"#ff9ad0"}];
function v2DrawHero(c,x,y,s,t,opts){opts=opts||{};c.save();c.translate(x,y);
 const bob=Math.sin(t*3.2)*s*0.04;c.translate(0,bob);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 v2Glow(c,0,s*0.52,s*0.55,"#39d5ff",0.85);
 c.fillStyle="#ff9ad0";c.beginPath();c.moveTo(-s*0.16,s*0.42);
 c.quadraticCurveTo(0,s*(0.85+0.14*Math.sin(t*14)),s*0.16,s*0.42);c.closePath();c.fill();
 c.fillStyle="#ffe9a8";c.beginPath();c.moveTo(-s*0.08,s*0.42);
 c.quadraticCurveTo(0,s*0.68,s*0.08,s*0.42);c.closePath();c.fill();
 for(const sd of[-1,1]){c.fillStyle="#1d2b6e";c.strokeStyle="#0a1030";c.lineWidth=s*0.035;
  c.beginPath();c.moveTo(sd*s*0.18,s*0.02);c.lineTo(sd*s*0.78,s*0.44);c.lineTo(sd*s*0.70,s*0.16);
  c.lineTo(sd*s*0.20,s*0.34);c.closePath();c.fill();c.stroke();
  c.fillStyle="#39d5ff";c.beginPath();c.arc(sd*s*0.66,s*0.30,s*0.055,0,7);c.fill();}
 const bg2=c.createLinearGradient(-s*0.3,0,s*0.3,0);
 bg2.addColorStop(0,"#eaf6ff");bg2.addColorStop(0.55,"#9fc8ee");bg2.addColorStop(1,"#5a7fb8");
 c.fillStyle=bg2;c.strokeStyle="#0a1030";c.lineWidth=s*0.04;
 c.beginPath();c.moveTo(0,-s*0.72);c.quadraticCurveTo(s*0.30,-s*0.18,s*0.26,s*0.44);
 c.lineTo(-s*0.26,s*0.44);c.quadraticCurveTo(-s*0.30,-s*0.18,0,-s*0.72);c.closePath();c.fill();c.stroke();
 c.fillStyle="#ff5a7a";c.beginPath();c.moveTo(0,-s*0.72);
 c.quadraticCurveTo(s*0.13,-s*0.42,s*0.11,-s*0.22);c.lineTo(-s*0.11,-s*0.22);
 c.quadraticCurveTo(-s*0.13,-s*0.42,0,-s*0.72);c.fill();
 const cg=c.createRadialGradient(-s*0.05,-s*0.16,1,0,-s*0.08,s*0.17);
 cg.addColorStop(0,"#d8fbff");cg.addColorStop(1,"#1e6fd8");
 c.fillStyle=cg;c.beginPath();c.ellipse(0,-s*0.08,s*0.13,s*0.19,0,0,7);c.fill();
 c.strokeStyle="#0a1030";c.lineWidth=s*0.03;c.stroke();
 if(opts.tint){c.globalAlpha=0.22;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.8,0,7);c.fill();}
 c.restore();}
function v2DrawMonster(c,x,y,s,t,kind,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 kind=kind||"scout";
 if(kind==="mine"){v2Glow(c,0,0,s*0.7,"#ff5a5a",0.6+0.3*Math.sin(t*8));
  c.fillStyle="#3a3f52";c.strokeStyle="#10121f";c.lineWidth=s*0.04;
  c.beginPath();c.arc(0,0,s*0.34,0,7);c.fill();c.stroke();
  c.strokeStyle="#6a7290";c.lineWidth=s*0.07;c.lineCap="round";
  for(let i=0;i<8;i++){const a=i/8*6.283+t*0.6;c.beginPath();
   c.moveTo(Math.cos(a)*s*0.30,Math.sin(a)*s*0.30);c.lineTo(Math.cos(a)*s*0.52,Math.sin(a)*s*0.52);c.stroke();}
  c.fillStyle=Math.sin(t*9)>0?"#ff3b3b":"#7a1a1a";
  c.beginPath();c.arc(0,0,s*0.13,0,7);c.fill();}
 else if(kind==="gunner"){c.fillStyle="#4a3a6e";c.strokeStyle="#140e2a";c.lineWidth=s*0.04;
  c.beginPath();c.moveTo(-s*0.55,-s*0.30);c.lineTo(s*0.55,-s*0.30);c.lineTo(s*0.38,s*0.28);
  c.lineTo(-s*0.38,s*0.28);c.closePath();c.fill();c.stroke();
  c.fillStyle="#2c2150";c.beginPath();c.arc(0,-s*0.05,s*0.30,0,7);c.fill();c.stroke();
  c.save();c.rotate(Math.sin(t*1.7)*0.5);c.fillStyle="#8a93b8";
  c.fillRect(-s*0.07,s*0.05,s*0.14,s*0.55);c.fillStyle="#ff9ad0";
  c.beginPath();c.arc(0,s*0.62,s*0.09,0,7);c.fill();c.restore();
  c.fillStyle="#ffd23f";c.beginPath();c.arc(0,-s*0.05,s*0.11,0,7);c.fill();}
 else{c.rotate(Math.sin(t*4)*0.18);
  c.fillStyle="#7d2a3a";c.strokeStyle="#2a0a12";c.lineWidth=s*0.04;
  c.beginPath();c.moveTo(0,s*0.62);c.lineTo(s*0.52,-s*0.34);c.lineTo(s*0.16,-s*0.14);
  c.lineTo(-s*0.16,-s*0.14);c.lineTo(-s*0.52,-s*0.34);c.closePath();c.fill();c.stroke();
  c.fillStyle="#ffb347";c.beginPath();c.ellipse(0,s*0.05,s*0.13,s*0.22,0,0,7);c.fill();
  c.fillStyle="#fff";c.beginPath();c.arc(0,s*0.02,s*0.05,0,7);c.fill();}
 if(opts.tint){c.globalAlpha=0.22;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.8,0,7);c.fill();}
 c.restore();}
function v2DrawBoss(c,x,y,s,t,zone,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const kind=((zone||1)-1)%3;
 if(kind===0){v2Glow(c,0,0,s*1.05,"#7d8fb0",0.5);
  c.fillStyle="#46536e";c.strokeStyle="#141a2a";c.lineWidth=s*0.045;
  c.beginPath();c.moveTo(-s*0.95,-s*0.25);c.lineTo(s*0.95,-s*0.25);c.lineTo(s*0.72,s*0.42);
  c.lineTo(-s*0.72,s*0.42);c.closePath();c.fill();c.stroke();
  c.fillStyle="#5f7096";c.fillRect(-s*0.30,-s*0.62,s*0.60,s*0.40);c.strokeRect(-s*0.30,-s*0.62,s*0.60,s*0.40);
  for(const sd of[-1,0,1]){c.save();c.translate(sd*s*0.55,s*0.42);c.rotate(sd*0.35+Math.sin(t*2)*0.08);
   c.fillStyle="#8a93b8";c.fillRect(-s*0.07,0,s*0.14,s*0.42);
   c.fillStyle="#ff5a5a";c.beginPath();c.arc(0,s*0.46,s*0.08,0,7);c.fill();c.restore();}
  c.fillStyle="#ffd23f";for(let i=-2;i<=2;i++){c.beginPath();c.arc(i*s*0.30,-s*0.02,s*0.045,0,7);c.fill();}}
 else if(kind===1){v2Glow(c,0,0,s*1.1,"#8dff6a",0.55);
  for(let i=0;i<6;i++){const a=i/6*6.283+t*0.35;
   c.fillStyle="rgba(90,200,110,.55)";c.beginPath();
   c.ellipse(Math.cos(a)*s*0.72,Math.sin(a)*s*0.55,s*0.34,s*0.16,a,0,7);c.fill();}
  const hg=c.createRadialGradient(-s*0.2,-s*0.25,s*0.1,0,0,s*0.85);
  hg.addColorStop(0,"#b8f28a");hg.addColorStop(0.6,"#4fae4a");hg.addColorStop(1,"#1d5c28");
  c.fillStyle=hg;c.strokeStyle="#0e3316";c.lineWidth=s*0.045;
  c.beginPath();c.ellipse(0,0,s*0.72,s*0.62,0,0,7);c.fill();c.stroke();
  c.fillStyle="rgba(20,70,30,.55)";
  for(let i=0;i<7;i++){c.beginPath();c.arc(((i*53)%70-35)/70*s,((i*31)%56-28)/70*s,s*0.13,0,7);c.fill();}
  c.fillStyle="#fff8c9";c.beginPath();c.ellipse(0,s*0.08,s*0.26,s*0.20,0,0,7);c.fill();
  c.fillStyle="#1d5c28";c.beginPath();c.arc(0,s*0.08,s*0.09,0,7);c.fill();}
 else{v2Glow(c,0,0,s*1.15,"#b16bff",0.6);
  c.strokeStyle="#c79bff";c.lineWidth=s*0.05;c.globalAlpha=0.85;
  for(let i=0;i<3;i++){c.beginPath();c.ellipse(0,0,s*(0.95-i*0.16),s*(0.40-i*0.05),t*0.5+i*0.7,0,7);c.stroke();}
  c.globalAlpha=1;
  const og=c.createRadialGradient(-s*0.18,-s*0.22,s*0.08,0,0,s*0.8);
  og.addColorStop(0,"#e6dcff");og.addColorStop(0.55,"#8a5cff");og.addColorStop(1,"#2a1450");
  c.fillStyle=og;c.strokeStyle="#160a33";c.lineWidth=s*0.045;
  c.beginPath();c.ellipse(0,0,s*0.60,s*0.74,0,0,7);c.fill();c.stroke();
  c.fillStyle="#fff";c.beginPath();c.ellipse(0,-s*0.08,s*0.24,s*0.15,0,0,7);c.fill();
  c.fillStyle="#2a1450";c.beginPath();c.arc(Math.sin(t*1.3)*s*0.08,-s*0.08,s*0.075,0,7);c.fill();
  c.strokeStyle="#e6dcff";c.lineWidth=s*0.04;c.beginPath();
  c.arc(0,s*0.34,s*0.20,Math.PI*0.15,Math.PI*0.85);c.stroke();}
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*1.1,0,7);c.fill();}
 c.restore();}
function v2DrawBackground(c,w,h,zone,scroll,opts){opts=opts||{};const z=V2_CHAPTERS[Math.min(2,Math.max(0,(zone||1)-1))];
 c.save();if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,z.sky[0]);gr.addColorStop(1,z.sky[1]);
 c.fillStyle=gr;c.fillRect(0,0,w,h);
 for(let i=0;i<5;i++){const nx=((i*173)%100)/100*w,ny=(((i*211)%100)/100*h+scroll*0.12*(i%3+1))%(h+240)-120;
  v2Glow(c,nx,ny,120+(i%3)*55,i%2?z.accent:"#ff9ad0",0.20);}
 for(let layer=0;layer<3;layer++){const sp=0.25+layer*0.45,n=26+layer*16;
  c.fillStyle=layer===2?"#ffffff":"rgba(200,225,255,.75)";
  for(let i=0;i<n;i++){const sx=((i*97+layer*41)%100)/100*w;
   const sy=(((i*61+layer*29)%100)/100*h+scroll*sp)%(h+8)-4;
   const r=0.7+layer*0.75+((i*13)%10)/14;
   c.globalAlpha=0.45+layer*0.25;c.beginPath();c.arc(sx,sy,r,0,7);c.fill();
   if(layer===2&&i%7===0){c.strokeStyle="#fff";c.lineWidth=1;c.beginPath();
    c.moveTo(sx-r*3.4,sy);c.lineTo(sx+r*3.4,sy);c.moveTo(sx,sy-r*3.4);c.lineTo(sx,sy+r*3.4);c.stroke();}}}
 c.globalAlpha=1;
 const px=w*0.82,py=h*0.16+Math.sin(scroll*0.01)*6;
 v2Glow(c,px,py,86,z.accent,0.5);
 const pg=c.createRadialGradient(px-16,py-16,6,px,py,54);
 pg.addColorStop(0,"#ffffff");pg.addColorStop(0.45,z.accent);pg.addColorStop(1,z.sky[0]);
 c.fillStyle=pg;c.beginPath();c.arc(px,py,46,0,7);c.fill();
 c.strokeStyle="rgba(255,255,255,.55)";c.lineWidth=4;
 c.beginPath();c.ellipse(px,py+8,72,17,-0.32,0,7);c.stroke();
 if(opts.tint){c.globalAlpha=0.18;c.fillStyle=opts.tint;c.fillRect(0,0,w,h);}
 c.restore();}
const GameSpritesV2={characters:V2_CHARACTERS,emotions:V2_EMOTIONS,emotionNames:V2_EMOTION_KO,
 chapters:V2_CHAPTERS,filters:Object.keys(V2_FILTERS),
 drawPortrait:function(c,x,y,w,h,charId,emo,opts){
  const ch=V2_CHARACTERS.find(k=>k.id===charId)||V2_CHARACTERS[0];
  drawPortraitV2(c,x,y,w,h,ch,emo,opts);},
 drawHero:v2DrawHero,drawMonster:v2DrawMonster,drawBoss:v2DrawBoss,
 drawBackground:v2DrawBackground,drawFX:drawFXV2};
if(typeof window!=="undefined")window.GameSpritesV2=GameSpritesV2;
