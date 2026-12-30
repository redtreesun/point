/* 037-arcane-spire V2 스프라이트 — 단독 로드 가능 (외부 요청 0)
   window.GameSpritesV2: drawPortrait/drawHero/drawMonster/drawBoss/drawBackground/drawFX
   초상화 7인 × 감정 7종(neutral smile angry sad surprised determined hurt)
   opts: tint(오버레이 색), filter(none|neon|sepia|mono|halftone|ink 또는 CSS 필터) */
const V2_CHARACTERS=[{"id": "serin", "name": "세린", "role": "룬 수호자 · 주인공", "skin": "#ffe3cf", "hair": "#5a2d82", "hairStyle": "long", "cloth": "#33255c", "trim": "#c79bff", "bg1": "#140b2e", "bg2": "#3d1a6e", "acc": "earring", "eye": "#8a4fe8"}, {"id": "miel", "name": "미엘", "role": "종지기", "skin": "#ffdfc9", "hair": "#e8a13a", "hairStyle": "bun", "cloth": "#6e4a14", "trim": "#ffd680", "bg1": "#2a1a06", "bg2": "#5c3a10", "acc": "bell", "eye": "#b87818"}, {"id": "tov", "name": "토브", "role": "룬공학자", "skin": "#f2c49b", "hair": "#2e4a3a", "hairStyle": "short", "cloth": "#1e3a2e", "trim": "#7dffb0", "bg1": "#081f16", "bg2": "#14402c", "acc": "glasses", "eye": "#2e8a5a"}, {"id": "elia", "name": "엘리아", "role": "옛 대주교", "skin": "#f7e3d3", "hair": "#e8e4f2", "hairStyle": "veil", "cloth": "#4a4468", "trim": "#e8dcff", "bg1": "#1a1830", "bg2": "#3a3460", "acc": "none", "eye": "#7a72a8"}, {"id": "bawi", "name": "바위심장", "role": "돌 골렘 · 제1성소 수호자", "skin": "#c9b8a3", "hair": "#6e5c48", "hairStyle": "mohawk", "cloth": "#4a3f33", "trim": "#ffb347", "bg1": "#211a12", "bg2": "#453723", "acc": "none", "eye": "#d88a2a"}, {"id": "friya", "name": "프리야", "role": "서리 와이번", "skin": "#dff3ff", "hair": "#8fd8ff", "hairStyle": "long", "cloth": "#1c4a6e", "trim": "#bff3ff", "bg1": "#081c30", "bg2": "#144a70", "acc": "horns", "eye": "#2a9ad8"}, {"id": "kantor", "name": "칸토르", "role": "합창의 리치", "skin": "#e6e0f2", "hair": "#2a2438", "hairStyle": "hood", "cloth": "#1e1830", "trim": "#c79bff", "bg1": "#0d0a1c", "bg2": "#2c1e4d", "acc": "mask", "eye": "#a86fe8"}];
const V2_SEGMENTS=[{"id": "prologue", "title": "프롤로그 — 침묵한 종", "cuts": [["miel", "sad", "세린, 오늘도 종이 울리지 않았어. 세 성소 전부, 벌써 백 일째야."], ["serin", "neutral", "종이 침묵하면 룬의 결계도 약해져. 그래서 적들이 몰려오는 거야."], ["tov", "neutral", "마법진 세 종류는 준비됐어. 화염은 빠르고, 빙결은 늦추고, 뇌격은 멀리 닿아."], ["miel", "surprised", "저기 봐, 고블린 무리야! 길목을 따라 성소로 오고 있어!"], ["serin", "determined", "룬 원을 끌어다 칸에 놓으면 돼. 길 위에는 놓을 수 없어, 옆 칸을 노려."], ["tov", "smile", "마나는 적을 쓰러뜨리면 돌아와. 아끼지 말고 배치해, 세린."], ["miel", "determined", "내가 종줄을 붙들고 있을게. 성소 체력이 다하면 끝이야."], ["serin", "smile", "걱정 마, 미엘. 세 성소의 종, 내가 전부 되울릴게."], ["elia", "neutral", "…오랜만이구나, 수호자의 아이여. 합창은 아직 끝나지 않았다."], ["serin", "surprised", "방금 목소리… 엘리아 대주교님? 백 년 전에 돌아가신 분이잖아."]]}, {"id": "enter1", "title": "제1성소 진입", "cuts": [["tov", "neutral", "제1성소. 고블린은 빠르고 약해, 떼로 몰려오니 화염진이 좋아."], ["miel", "angry", "종탑 지붕에 발자국이 있어. 누군가 종줄을 끊어 놨어!"], ["serin", "determined", "범인은 나중에 찾자. 지금은 파도를 막는 게 먼저야."], ["bawi", "neutral", "…돌아라, 작은 수호자. 이 성소는 내 바위심장이 지킨다."]]}, {"id": "face1", "title": "대면 — 돌 골렘 바위심장", "cuts": [["bawi", "angry", "종을 울리려는 자는 모두 적이다. 그것이 마지막 명령이었다."], ["serin", "neutral", "누구의 명령인데? 엘리아 대주교는 종을 울리라고 했어."], ["bawi", "sad", "…기억이, 돌처럼 굳었다. 체력이 절반이 되면 나는 더 빨라진다."], ["serin", "determined", "그럼 절반 전에 끝내겠어. 미엘, 종줄 준비해!"]]}, {"id": "after1", "title": "격파 후 — 첫 종소리", "cuts": [["bawi", "hurt", "바위심장이… 다시 뛰는구나. 종을, 울려라."], ["miel", "smile", "울렸어! 제1성소의 종이 백 일 만에 울렸어!"], ["tov", "smile", "결계가 돌아오고 있어. 유물 하나 골라, 다음 성소가 기다려."], ["serin", "smile", "좋아. 제2성소는 서리의 영역, 빙결진 준비 단단히 해."]]}, {"id": "enter2", "title": "제2성소 진입", "cuts": [["tov", "neutral", "철갑 기사가 섞여 있어. 느리지만 단단하니 뇌격진 사거리를 써."], ["miel", "sad", "종탑이 얼어붙었어. 종줄까지 서리가 맺혔어, 세린."], ["friya", "smile", "내 서리를 녹이려면, 먼저 내 날개를 꺾어야 할 거야, 수호자."], ["serin", "determined", "프리야, 성소를 얼린 이유부터 말해. 그다음에 싸우자."]]}, {"id": "face2", "title": "대면 — 서리 와이번 프리야", "cuts": [["friya", "angry", "합창의 리치가 내 둥지를 인질로 잡았어! 종을 울리면 둥지가 무너져!"], ["serin", "surprised", "칸토르가…? 그럼 당신도 피해자잖아."], ["friya", "sad", "탑 하나쯤 얼리는 건 경고야. 물러나면 둥지도, 성소도 무사해."], ["serin", "determined", "물러나지 않아. 대신 둥지까지 구해낼게. 그게 수호자의 방식이야."]]}, {"id": "after2", "title": "격파 후 — 두 번째 종소리", "cuts": [["friya", "hurt", "졌어… 하지만 네 말, 둥지까지 구하겠다는 말은 진심이었구나."], ["miel", "smile", "서리가 녹고 있어! 제2성소의 종, 울린다!"], ["friya", "smile", "칸토르는 제3성소에서 죽은 합창단을 지휘해. 주변 적을 회복시키니 조심해."], ["serin", "determined", "고마워, 프리야. 마지막 종까지, 한 번에 가자."]]}, {"id": "enter3", "title": "제3성소 진입", "cuts": [["miel", "sad", "여기 종소리는… 거꾸로 울리는 것 같아. 소름이 돋아."], ["tov", "determined", "마법진 전부 최대 강화 상태야. 마나 회복도 빠르니 밀어붙여."], ["elia", "neutral", "세린, 칸토르는 내 합창단의 지휘자였다. 그를 미워하지 마라."], ["serin", "neutral", "대주교님, 진실을 알려주세요. 백 년 전, 무슨 일이 있었던 거예요?"]]}, {"id": "face3", "title": "대면 — 합창의 리치 칸토르", "cuts": [["kantor", "neutral", "수호자여, 합창은 끝나지 않았다. 죽은 자들의 노래가 성소를 지킨다."], ["serin", "angry", "종줄을 끊고, 둥지를 인질로 잡은 게 지키는 거야?"], ["kantor", "sad", "종이 울리면 합창단은 흩어진다. 나는… 동료들을 잃고 싶지 않았다."], ["elia", "sad", "칸토르, 노래는 붙잡는 게 아니라 보내는 거란다. 그게 합창이야."], ["serin", "determined", "마지막 종을 울릴게. 당신 동료들의 노래도 함께 울리도록."]]}, {"id": "after3", "title": "격파 후 — 세 번째 종소리", "cuts": [["kantor", "hurt", "아아… 이 종소리, 백 년 만에 듣는구나. 동료들이 웃고 있어."], ["miel", "smile", "세 성소 전부 울렸어! 하늘이 노래로 가득해!"], ["kantor", "smile", "고맙다, 수호자. 합창은 이제 너희의 것이다."], ["serin", "smile", "아니, 모두의 거야. 종은 혼자 울리는 게 아니니까."]]}, {"id": "ending", "title": "엔딩 — 되살아난 빛", "cuts": [["tov", "smile", "결계 완전 복구. 고블린들도 산으로 돌아갔어."], ["friya", "smile", "둥지도 무사해. 서리 와이번의 빚, 언젠가 갚겠다."], ["miel", "neutral", "무한 합창 신청이 들어왔어. 끝없는 파도를 막는 순찰이래."], ["serin", "neutral", "좋아, 받아들이자. 종이 울리는 한, 성소는 무너지지 않아."], ["elia", "smile", "잘했다, 수호자의 아이여. 이제 내 노래도 쉬련다."], ["serin", "determined", "쉬세요, 대주교님. 다음 합창은 우리가 이어갈게요."]]}, {"id": "trueEnding", "title": "진엔딩 — 모두의 합창", "cuts": [["kantor", "neutral", "도감과 유물을 모은 수호자여. 종의 진실을 들을 자격이 있다."], ["serin", "surprised", "종 내부에 새겨진 글자… '이 종은 마을 모두의 것'이라고요?"], ["elia", "smile", "성소는 원래 마을의 광장이었다. 수호자는 문지기일 뿐이었지."], ["miel", "smile", "그럼 종줄을 광장에 내릴게! 누구나 울릴 수 있게!"], ["tov", "determined", "룬 결계도 마을 전체로 넓힐 수 있어. 설계도는 내가 그릴게."], ["friya", "smile", "와이번의 날개로 종소리를 산 너머까지 실어 나르겠다."], ["serin", "determined", "선언할게. 세 성소의 종은 누구의 것도 아니야. 노래는, 부르는 모두의 것이다."]]}];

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

/* ===== 037 테마 드로잉: 룬 스테인드글라스 × 납 선 ===== */
const V2_CHAPTERS=[{name:"제1성소",sky:["#1a1030","#3d1a6e"],accent:"#ffb347"},
 {name:"제2성소",sky:["#081c30","#144a70"],accent:"#8fd8ff"},
 {name:"제3성소",sky:["#0d0a1c","#2c1e4d"],accent:"#c79bff"}];
function v2GlassShard(c,x,y,w,h,col){c.fillStyle=col;c.strokeStyle="rgba(16,10,28,.9)";c.lineWidth=2.4;
 c.beginPath();c.moveTo(x,y+h);c.lineTo(x+w*0.5,y);c.lineTo(x+w,y+h);c.closePath();c.fill();c.stroke();}
function v2DrawHero(c,x,y,s,t,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 v2Glow(c,0,0,s*0.95,"#c79bff",0.55);
 c.rotate(t*0.5);c.strokeStyle="#e8dcff";c.lineWidth=s*0.045;
 c.beginPath();c.arc(0,0,s*0.78,0,7);c.stroke();
 c.beginPath();c.arc(0,0,s*0.62,0,7);c.stroke();
 for(let i=0;i<3;i++){const a=i/3*6.283;
  c.fillStyle=["#ff7a3d","#7fe3ff","#ffe066"][i];
  c.beginPath();c.arc(Math.cos(a)*s*0.70,Math.sin(a)*s*0.70,s*0.13,0,7);c.fill();
  c.strokeStyle="rgba(16,10,28,.9)";c.lineWidth=s*0.03;c.stroke();}
 c.rotate(-t*0.5);
 const cols=["#ff7a3d","#c79bff","#7fe3ff","#ffd680"];
 for(let i=0;i<4;i++){const a=i*Math.PI/2+Math.PI/4;
  c.save();c.rotate(a);v2GlassShard(c,-s*0.20,-s*0.62,s*0.40,s*0.62,cols[i]);c.restore();}
 c.fillStyle="#fff6e0";c.beginPath();c.arc(0,0,s*0.20,0,7);c.fill();
 c.strokeStyle="#33255c";c.lineWidth=s*0.04;c.stroke();
 c.fillStyle="#33255c";c.font="900 "+Math.round(s*0.26)+"px serif";
 c.textAlign="center";c.textBaseline="middle";c.fillText("룬",0,s*0.02);
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.9,0,7);c.fill();}
 c.restore();}
function v2DrawMonster(c,x,y,s,t,kind,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const bob=Math.abs(Math.sin(t*7))*s*0.07;c.translate(0,-bob);
 if(kind==="knight"){c.fillStyle="#8a93a8";c.strokeStyle="#232838";c.lineWidth=s*0.045;
  v2RR(c,-s*0.34,-s*0.10,s*0.68,s*0.72,s*0.10);c.fill();c.stroke();
  c.fillStyle="#aeb8cc";c.beginPath();c.arc(0,-s*0.30,s*0.34,Math.PI,7);c.fill();c.stroke();
  c.fillRect(-s*0.34,-s*0.32,s*0.68,s*0.16);c.strokeRect(-s*0.34,-s*0.32,s*0.68,s*0.16);
  c.fillStyle="#232838";c.fillRect(-s*0.22,-s*0.27,s*0.44,s*0.07);
  c.fillStyle="#ff5a5a";c.beginPath();c.arc(-s*0.10,-s*0.235,s*0.035,0,7);c.fill();
  c.beginPath();c.arc(s*0.10,-s*0.235,s*0.035,0,7);c.fill();
  c.fillStyle="#c23a4a";c.beginPath();c.moveTo(0,-s*0.64);
  c.quadraticCurveTo(s*0.34,-s*0.52,s*0.30,-s*0.30);
  c.quadraticCurveTo(s*0.12,-s*0.44,0,-s*0.42);c.closePath();c.fill();
  c.fillStyle="#5a6478";v2RR(c,s*0.36,-s*0.02,s*0.30,s*0.52,s*0.07);c.fill();c.stroke();
  c.strokeStyle="#ffd680";c.lineWidth=s*0.035;c.beginPath();
  c.moveTo(s*0.51,s*0.04);c.lineTo(s*0.51,s*0.44);c.stroke();}
 else{c.fillStyle="#5da244";c.strokeStyle="#1d3312";c.lineWidth=s*0.045;
  for(const sd of[-1,1]){c.beginPath();c.moveTo(sd*s*0.26,-s*0.34);
   c.lineTo(sd*s*0.78,-s*0.58);c.lineTo(sd*s*0.40,-s*0.08);c.closePath();c.fill();c.stroke();}
  c.beginPath();c.ellipse(0,-s*0.18,s*0.40,s*0.38,0,0,7);c.fill();c.stroke();
  c.fillStyle="#7a4a21";v2RR(c,-s*0.30,s*0.16,s*0.60,s*0.46,s*0.09);c.fill();c.stroke();
  c.fillStyle="#ffd23f";c.beginPath();c.arc(-s*0.15,-s*0.24,s*0.075,0,7);c.fill();
  c.beginPath();c.arc(s*0.15,-s*0.24,s*0.075,0,7);c.fill();
  c.fillStyle="#1d3312";c.beginPath();c.arc(-s*0.15,-s*0.24,s*0.035,0,7);c.fill();
  c.beginPath();c.arc(s*0.15,-s*0.24,s*0.035,0,7);c.fill();
  c.fillStyle="#fff";for(let i=-1;i<=1;i++){c.beginPath();
   c.moveTo(i*s*0.14-s*0.05,-s*0.02);c.lineTo(i*s*0.14+s*0.05,-s*0.02);
   c.lineTo(i*s*0.14,s*0.09);c.closePath();c.fill();}
  c.save();c.rotate(0.5+Math.sin(t*7)*0.25);c.fillStyle="#9aa4b8";
  c.fillRect(s*0.34,-s*0.05,s*0.09,s*0.52);c.restore();}
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*0.85,0,7);c.fill();}
 c.restore();}
function v2DrawBoss(c,x,y,s,t,zone,opts){opts=opts||{};c.save();c.translate(x,y);
 if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const kind=((zone||1)-1)%3;
 if(kind===0){v2Glow(c,0,0,s*1.05,"#ffb347",0.45);
  c.fillStyle="#6e5c48";c.strokeStyle="#2a2118";c.lineWidth=s*0.05;
  for(const sd of[-1,1]){v2RR(c,sd*s*0.78-s*0.20,-s*0.05,s*0.40,s*0.78,s*0.12);c.fill();c.stroke();}
  const rg=c.createLinearGradient(-s*0.6,0,s*0.6,0);
  rg.addColorStop(0,"#9b8c7a");rg.addColorStop(0.55,"#7a6a56");rg.addColorStop(1,"#4f4234");
  c.fillStyle=rg;v2RR(c,-s*0.62,-s*0.30,s*1.24,s*0.95,s*0.18);c.fill();c.stroke();
  c.fillStyle="#8a7962";v2RR(c,-s*0.34,-s*0.78,s*0.68,s*0.52,s*0.12);c.fill();c.stroke();
  c.strokeStyle="rgba(30,22,14,.7)";c.lineWidth=s*0.03;
  c.beginPath();c.moveTo(-s*0.5,-s*0.1);c.lineTo(-s*0.2,s*0.2);c.lineTo(-s*0.38,s*0.5);c.stroke();
  c.beginPath();c.moveTo(s*0.44,-s*0.2);c.lineTo(s*0.2,s*0.14);c.stroke();
  v2Glow(c,0,s*0.16,s*0.42,"#ffb347",0.9);
  c.fillStyle="#ffe9a8";c.beginPath();c.arc(0,s*0.16,s*0.15,0,7);c.fill();
  c.fillStyle="#ffb347";c.beginPath();c.arc(-s*0.15,-s*0.52,s*0.06,0,7);c.fill();
  c.beginPath();c.arc(s*0.15,-s*0.52,s*0.06,0,7);c.fill();}
 else if(kind===1){v2Glow(c,0,0,s*1.1,"#8fd8ff",0.55);
  const flap=Math.sin(t*5)*0.22;
  for(const sd of[-1,1]){c.save();c.scale(sd,1);c.rotate(-flap);
   const wg=c.createLinearGradient(0,0,s*1.1,0);
   wg.addColorStop(0,"rgba(160,225,255,.95)");wg.addColorStop(1,"rgba(70,150,220,.35)");
   c.fillStyle=wg;c.strokeStyle="#144a70";c.lineWidth=s*0.04;
   c.beginPath();c.moveTo(s*0.12,-s*0.18);c.quadraticCurveTo(s*0.75,-s*0.85,s*1.15,-s*0.55);
   c.quadraticCurveTo(s*0.80,-s*0.28,s*0.92,s*0.02);
   c.quadraticCurveTo(s*0.55,-s*0.12,s*0.14,s*0.22);c.closePath();c.fill();c.stroke();c.restore();}
  const bg3=c.createLinearGradient(0,-s*0.6,0,s*0.7);
  bg3.addColorStop(0,"#dff3ff");bg3.addColorStop(0.55,"#8fd8ff");bg3.addColorStop(1,"#2a7ab8");
  c.fillStyle=bg3;c.strokeStyle="#0e3552";c.lineWidth=s*0.045;
  c.beginPath();c.ellipse(0,s*0.05,s*0.34,s*0.62,0,0,7);c.fill();c.stroke();
  c.beginPath();c.moveTo(0,-s*0.95);c.lineTo(s*0.26,-s*0.45);c.lineTo(-s*0.26,-s*0.45);
  c.closePath();c.fill();c.stroke();
  c.fillStyle="#fff";c.beginPath();c.moveTo(0,-s*0.95);c.lineTo(s*0.10,-s*0.62);
  c.lineTo(-s*0.10,-s*0.62);c.closePath();c.fill();
  c.fillStyle="#0e3552";c.beginPath();c.arc(-s*0.11,-s*0.55,s*0.045,0,7);c.fill();
  c.beginPath();c.arc(s*0.11,-s*0.55,s*0.045,0,7);c.fill();
  c.strokeStyle="#bff3ff";c.lineWidth=s*0.05;c.lineCap="round";
  c.beginPath();c.moveTo(0,s*0.62);c.quadraticCurveTo(s*0.2,s*0.9,0,s*1.05);c.stroke();}
 else{v2Glow(c,0,0,s*1.15,"#c79bff",0.6);
  for(let i=0;i<5;i++){const a=i/5*6.283+t*0.8;
   c.fillStyle="#e8dcff";c.globalAlpha=0.85;
   c.beginPath();c.ellipse(Math.cos(a)*s*0.92,Math.sin(a)*s*0.78,s*0.10,s*0.15,a,0,7);c.fill();}
  c.globalAlpha=1;
  c.fillStyle="#241a40";c.strokeStyle="#0d0a1c";c.lineWidth=s*0.05;
  c.beginPath();c.moveTo(-s*0.55,s*0.95);c.quadraticCurveTo(-s*0.72,-s*0.30,0,-s*0.85);
  c.quadraticCurveTo(s*0.72,-s*0.30,s*0.55,s*0.95);
  c.quadraticCurveTo(s*0.28,s*0.78,0,s*0.95);c.quadraticCurveTo(-s*0.28,s*0.78,-s*0.55,s*0.95);
  c.closePath();c.fill();c.stroke();
  c.fillStyle="#e6e0f2";c.beginPath();c.ellipse(0,-s*0.38,s*0.32,s*0.40,0,0,7);c.fill();
  c.fillStyle="#1e1830";c.beginPath();c.ellipse(-s*0.12,-s*0.44,s*0.075,s*0.11,0,0,7);c.fill();
  c.beginPath();c.ellipse(s*0.12,-s*0.44,s*0.075,s*0.11,0,0,7);c.fill();
  v2Glow(c,-s*0.12,-s*0.44,s*0.14,"#c79bff",0.9);v2Glow(c,s*0.12,-s*0.44,s*0.14,"#c79bff",0.9);
  c.strokeStyle="#8a7ab8";c.lineWidth=s*0.035;c.beginPath();
  c.moveTo(-s*0.14,-s*0.14);c.quadraticCurveTo(0,-s*0.05,s*0.14,-s*0.14);c.stroke();
  c.strokeStyle="#ffd680";c.lineWidth=s*0.045;c.lineCap="round";
  c.beginPath();c.moveTo(s*0.42,s*0.30);c.lineTo(s*0.85,-s*0.35+Math.sin(t*4)*s*0.08);c.stroke();}
 if(opts.tint){c.globalAlpha=0.2;c.fillStyle=opts.tint;c.beginPath();c.arc(0,0,s*1.1,0,7);c.fill();}
 c.restore();}
function v2DrawBackground(c,w,h,zone,scroll,opts){opts=opts||{};const z=V2_CHAPTERS[Math.min(2,Math.max(0,(zone||1)-1))];
 c.save();if(opts.filter){try{c.filter=v2FilterCss(opts.filter);}catch(e){}}
 const gr=c.createLinearGradient(0,0,0,h);gr.addColorStop(0,z.sky[0]);gr.addColorStop(1,z.sky[1]);
 c.fillStyle=gr;c.fillRect(0,0,w,h);
 const cols=[z.accent,"#ff7a3d","#7fe3ff","#ffe066","#c79bff","#ff9ad0"];
 const cell=86,off=(scroll*0.22)%cell;
 for(let ry=-1;ry<h/cell+1;ry++)for(let rx=0;rx<w/cell+1;rx++){
  const cxp=rx*cell+((ry%2)?cell/2:0),cyp=ry*cell+off;
  c.globalAlpha=0.16;v2GlassShard(c,cxp-cell/2,cyp,cell,cell,cols[Math.abs(rx*3+ry*5)%cols.length]);}
 c.globalAlpha=1;
 const cxp=w/2,cyp=h*0.30;
 v2Glow(c,cxp,cyp,150,z.accent,0.42);
 for(let i=0;i<12;i++){const a=i/12*6.283+scroll*0.004;
  c.fillStyle=cols[i%cols.length];c.globalAlpha=0.75;c.strokeStyle="rgba(16,10,28,.9)";c.lineWidth=2.4;
  c.beginPath();c.moveTo(cxp,cyp);
  c.arc(cxp,cyp,104,a,a+6.283/12);c.closePath();c.fill();c.stroke();}
 c.globalAlpha=1;c.fillStyle="#fff6e0";c.beginPath();c.arc(cxp,cyp,30,0,7);c.fill();
 c.strokeStyle="rgba(16,10,28,.9)";c.lineWidth=3;c.stroke();
 for(let layer=0;layer<2;layer++){const sp=0.5+layer*0.8;
  c.fillStyle="rgba(255,246,224,.85)";
  for(let i=0;i<22;i++){const sx=((i*89+layer*37)%100)/100*w;
   const sy=h-(((i*53+layer*23)%100)/100*h+scroll*sp)%(h+8);
   c.globalAlpha=0.25+layer*0.3;c.beginPath();c.arc(sx,sy,1.1+layer*1.1,0,7);c.fill();}}
 c.globalAlpha=1;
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
