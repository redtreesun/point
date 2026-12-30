/*!
 * UltraStoryEngine v1.0.0 — 이질적 조합 공용 스토리 엔진 (단일 오프라인, 외부 요청 0)
 * ============================================================================
 * 파일: ultra-story-engine.v1.js
 *
 * 고정 하단 대화창이 아니다. 서로 다른 질감·연출의 "모드 플러그인" 6종을
 * 내장하고, registerMode()로 새 모드를 계속 끼워 넣을 수 있다.
 * 두 모드를 동시에 켜면 분할 화면 하이브리드로 양쪽이 같은 컷을 각자 연출한다.
 *
 * [내장 6모드]
 *   comic-panel       만화 컷 분할 + 말풍선 (하프톤·캡션 박스)
 *   radio-log         무전/해적 라디오 텍스트 로그 + 파형 바 + 주파수 헤더
 *   parchment-journal 양피지 일지 + 손글씨 잉크 + 왁스 실링
 *   cinema-cutin      암전 시네마 컷인 + 레터박스 + 자막
 *   arcade-banner     오락실/격투 속도감 배너 + VS 바
 *   silent-bubble     무대사 아이콘 버블 (대사 대신 아이콘·생각 방울)
 *
 * [버전 고정 / 롤백]
 * - 게임은 파일명을 그대로 고정해 참조한다:
 *     <script src="../code/ultra-story-engine.v1.js"></script>
 * - 호환성을 깨는 변경은 이 파일을 덮어쓰지 말고 ultra-story-engine.v2.js
 *   처럼 새 파일로 병행 배포한다. 롤백은 script src를 이전 파일명으로
 *   되돌리는 것으로 끝난다.
 * - 회고 해금 localStorage 키: ultra-story-engine:v1:<storageKey>:unlocked
 * - window.UltraStoryEngine.version === '1.0.0'
 *
 * [API]
 *   var story = UltraStoryEngine.create(container, options);
 *   story.play(cuts, opts);        // 스토리 재생 시작
 *   story.setMode('radio-log');    // 모드 즉시 전환 (재생 중에도, 타자기 유지)
 *   story.setMode(['comic-panel','radio-log']); // 2모드 하이브리드 (분할 화면)
 *   story.getMode();               // ['comic-panel'] 등 현재 모드 배열
 *   story.recap();                 // 스토리 회고 그리드 (해금 컷 다시 보기)
 *   story.next();                  // 탭과 동일: 타자기 완성 -> 다음 컷
 *   story.skip();                  // 다음 선택지 또는 끝까지 건너뛰기
 *   story.state();                 // {index,total,typing,ended,flags,unlocked,mode,choicePending}
 *   story.destroy();               // 타이머/리스너/DOM 정리
 *   UltraStoryEngine.registerMode(id, def);  // 새 모드 플러그인 등록 (전역)
 *   story.registerMode(id, def);             // 위와 동일 (인스턴스 경유)
 *   UltraStoryEngine.modes();      // [{id,label}] 등록된 모드 목록
 *   // 편의: UltraStoryEngine.play/recap/destroy/setMode 는 마지막 create()로 위임
 *
 * [create options]
 *   {
 *     mode: 'comic-panel',          // 또는 modes: ['comic-panel','radio-log']
 *     storageKey: 'my-story',       // 회고 해금 저장 키 (게임마다 다르게)
 *     speed: 26,                    // 타자기 ms/글자. 0이면 즉시 표시
 *     characters: {                 // 인물 정의 (코드 드로잉 초상화)
 *       mina: { name:'민아', color:'#e2547a',
 *               hair:'long', hairColor:'#5a3428', // short|long|twin|bob|spiky|bun|hood
 *               prop:'ribbon', skin:'#ffd9c0' }   // none|glasses|hat|scarf|ribbon|flower
 *     },
 *     onCut:    function(cut, index) {},
 *     onChoice: function(choice, flags) {},
 *     onMode:   function(modeIds) {},
 *     onEnd:    function(flags) {}
 *   }
 *
 * [cuts 형식] 배열. 각 컷:
 *   {
 *     id: 'intro',                  // 선택. 분기 goto 대상/회고 해금 키
 *     who: 'mina',                  // characters 키. null/'narrator'면 나레이션
 *     emo: 'smile',                 // normal|smile|angry|shock|sad|resolve|blush
 *     text: '대사 또는 지문',
 *     bg: 'dawn',                   // dawn|day|sunset|night|forest|sea|room|storm|snow|void
 *                                   // 또는 CSS 그라디언트/색 문자열
 *     icon: '★', icons: ['★','♥'], // silent-bubble용 (없으면 emo/bg에서 자동)
 *     mode: 'cinema-cutin',         // 선택. 이 컷만 모드 강제 (다음 컷은 원래 모드 복귀)
 *     modes: ['comic-panel','silent-bubble'], // 선택. 이 컷만 하이브리드
 *     next: 'converge',             // 선택. 다음 컷 id/인덱스/'end'
 *     choices: [                    // 있으면 대사 완성 후 선택지, 탭으로 못 넘어감
 *       { label:'우산을 건넨다', goto:'umbrella', flag:'kind' },
 *       { label:'함께 뛴다', goto:'run', flag:{ route:'run' } }
 *     ]                             // flag: 문자열이면 flags[flag]=true, 객체면 병합 (set 동일)
 *   }
 *   goto/next 값: 컷 id 문자열 | 배열 인덱스 숫자 | 'end'
 *
 * [registerMode 플러그인 규격]
 *   UltraStoryEngine.registerMode('neon-sign', {
 *     label: '네온 간판',
 *     css: '.use-neon{...}',        // 선택. 1회 주입됨
 *     build: function (layer, helpers) {
 *       // layer: 이 모드 전용 div (하이브리드 시 분할 영역)
 *       // helpers: { el(tag,cls,text), portrait() -> canvas, drawPortrait(canvas,who,emo),
 *       //            bgGradient(bg) -> CSS 배경 문자열, character(who) }
 *       var name = helpers.el('div', 'use-neon-name');
 *       var text = helpers.el('div', 'use-neon-text');
 *       layer.appendChild(name); layer.appendChild(text);
 *       return { name: name, text: text };   // view 객체 (자유 형식)
 *     },
 *     render: function (view, ctx) {
 *       // ctx: { cut, index, total, who, name, color, emo, bg,
 *       //        text(타자기 진행분), fullText, done, narrator, hybrid }
 *       view.name.textContent = ctx.name;
 *       view.text.textContent = ctx.text;
 *     },
 *     destroy: function (view) {}   // 선택. 모드 해제 시 정리
 *   });
 *   같은 id 재등록은 거부(false). {overwrite:true}를 def에 넣으면 교체 가능.
 *
 * [동작]
 * - 탭/클릭/Space/Enter: 첫 탭은 타자기 즉시 완성, 다음 탭은 다음 컷.
 * - 건너뛰기: 지나치는 컷은 해금되며 다음 선택지(또는 끝)에서 멈춘다.
 * - 컷 카운터(N / 총컷)·진행 바 상시 표시. 본 컷은 localStorage 해금,
 *   회고 그리드에서 다시 보기 가능. 잠긴 컷은 '?'.
 * - silent-bubble은 대사를 화면에 쓰지 않는다(아이콘·방울만).
 *   접근성을 위해 aria-label에는 원문이 들어간다.
 */
(function (global) {
  'use strict';

  var VERSION = '1.0.0';
  var EMOTIONS = ['normal', 'smile', 'angry', 'shock', 'sad', 'resolve', 'blush'];
  var lastInstance = null;
  var styleInjected = false;
  var modeRegistry = {};   // id -> def
  var modeOrder = [];      // 등록 순서

  /* ================= 공통 CSS (크롬 + 6모드) ================= */
  var CSS = [
    '.use-root{position:relative;width:100%;max-width:960px;margin:0 auto;height:min(76vh,720px);min-height:480px;',
    'border-radius:18px;overflow:hidden;background:#141824;color:#fff;box-sizing:border-box;',
    'font-family:system-ui,-apple-system,"Segoe UI","Malgun Gothic",sans-serif;',
    'box-shadow:0 12px 40px rgba(0,0,0,.35);outline:none;-webkit-tap-highlight-color:transparent;cursor:pointer}',
    '.use-root *{box-sizing:border-box}',
    '.use-layer{position:absolute;top:0;bottom:0;left:0;width:100%;overflow:hidden}',
    '.use-root.use-hybrid .use-layer{border-right:3px solid rgba(255,255,255,.85)}',
    '.use-root.use-hybrid .use-layer.use-layer-last{border-right:none}',
    '.use-mode-chip{position:absolute;top:44px;left:10px;z-index:8;background:rgba(8,10,18,.72);color:#ffd166;',
    'border:1px solid rgba(255,209,102,.6);border-radius:999px;padding:2px 10px;font-size:11px;font-weight:800;',
    'letter-spacing:.06em;display:none;pointer-events:none}',
    '.use-root.use-hybrid .use-mode-chip{display:block}',
    '.use-progress{position:absolute;top:0;left:0;height:4px;background:#ffd166;width:0;z-index:20;transition:width .3s ease}',
    '.use-top{position:absolute;top:0;left:0;right:0;display:flex;align-items:center;gap:8px;padding:10px 12px;z-index:19}',
    '.use-counter{background:rgba(10,12,20,.6);border:1px solid rgba(255,255,255,.3);border-radius:999px;',
    'padding:4px 12px;font-size:13px;font-weight:800;letter-spacing:.04em;color:#fff}',
    '.use-spacer{flex:1}',
    '.use-btn{background:rgba(10,12,20,.6);color:#fff;border:1px solid rgba(255,255,255,.4);border-radius:999px;',
    'padding:6px 14px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit}',
    '.use-btn:hover{background:rgba(10,12,20,.88)}',
    '.use-btn:focus-visible,.use-choice:focus-visible,.use-card:focus-visible{outline:3px solid #ffd166;outline-offset:2px}',
    '.use-choices{position:absolute;left:12px;right:12px;bottom:16px;z-index:21;display:none;flex-direction:column;',
    'align-items:center;gap:10px}',
    '.use-choices.on{display:flex}',
    '.use-choice{width:min(540px,100%);padding:13px 18px;border-radius:12px;border:1px solid rgba(255,255,255,.55);',
    'background:rgba(14,18,34,.94);color:#fff;font-size:16px;font-weight:700;cursor:pointer;font-family:inherit;',
    'word-break:keep-all;box-shadow:0 8px 24px rgba(0,0,0,.45)}',
    '.use-choice:hover{background:#2a3352;border-color:#ffd166}',
    '.use-end{position:absolute;inset:0;z-index:15;display:none;align-items:center;justify-content:center;',
    'background:rgba(8,10,18,.55);font-size:clamp(20px,4vw,30px);font-weight:900;letter-spacing:.2em;color:#ffd166}',
    '.use-end.on{display:flex}',
    /* 회고 */
    '.use-recap{position:absolute;inset:0;z-index:30;background:rgba(10,12,22,.97);display:none;flex-direction:column;padding:16px;cursor:default}',
    '.use-recap.on{display:flex}',
    '.use-recap-head{display:flex;align-items:center;gap:10px;margin-bottom:12px}',
    '.use-recap-title{font-size:18px;font-weight:800}',
    '.use-recap-sub{font-size:13px;color:#aeb8d0}',
    '.use-grid{flex:1;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px;padding:2px}',
    '.use-card{background:#1e2438;border:1px solid rgba(255,255,255,.18);border-radius:12px;padding:8px;color:#fff;',
    'cursor:pointer;font-family:inherit;text-align:left;min-height:150px}',
    '.use-card.locked{opacity:.45;cursor:default;text-align:center}',
    '.use-card canvas{width:100%;height:84px;display:block;border-radius:8px;background:#141a2c}',
    '.use-card-who{font-size:12px;font-weight:800;margin-top:6px}',
    '.use-card-text{font-size:12px;line-height:1.45;color:#c9d2e8;margin-top:2px;display:-webkit-box;',
    '-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}',
    '.use-lock{font-size:34px;font-weight:800;color:#8b96b5;padding:22px 0 8px}',
    '.use-preview{flex:1;overflow-y:auto;display:none;flex-direction:column;align-items:center;gap:12px;padding:4px}',
    '.use-preview.on{display:flex}',
    '.use-preview canvas{width:min(280px,72vw);display:block}',
    '.use-preview-text{max-width:560px;font-size:17px;line-height:1.7;text-align:center;word-break:keep-all}',

    /* ---- ① comic-panel: 만화 컷 + 말풍선 ---- */
    '.use-comic{background:#f7f3e8}',
    '.use-comic-scene{position:absolute;inset:0}',
    '.use-comic-scene:after{content:"";position:absolute;inset:0;',
    'background-image:radial-gradient(rgba(20,20,40,.20) 1.3px,transparent 1.4px);background-size:9px 9px}',
    '.use-comic-frame{position:absolute;border:4px solid #191926;background:rgba(255,255,255,.14)}',
    '.use-comic-f1{left:3%;top:9%;width:56%;height:52%;transform:rotate(-1.2deg)}',
    '.use-comic-f2{right:3%;top:12%;width:33%;height:34%;transform:rotate(1.4deg)}',
    '.use-comic-f3{left:5%;bottom:4%;width:30%;height:26%;transform:rotate(.8deg)}',
    '.use-comic-portrait{position:absolute;left:6%;bottom:6%;height:66%;max-width:52%;object-fit:contain;pointer-events:none}',
    '.use-comic-caption{position:absolute;left:4%;top:11%;z-index:3;max-width:46%;background:#ffd94d;color:#191926;',
    'border:3px solid #191926;padding:5px 10px;font-size:13px;font-weight:900;transform:rotate(-1.5deg);',
    'box-shadow:4px 4px 0 #191926;word-break:keep-all;display:none}',
    '.use-comic-caption.on{display:block}',
    '.use-comic-bubble{position:absolute;right:5%;top:24%;z-index:4;width:min(52%,430px);min-height:110px;',
    'background:#fff;color:#191926;border:3.5px solid #191926;border-radius:46% 54% 52% 48%/58% 56% 44% 42%;',
    'padding:26px 30px 22px;box-shadow:5px 6px 0 rgba(25,25,38,.85)}',
    '.use-comic-bubble:before{content:"";position:absolute;left:-34px;bottom:26px;width:0;height:0;',
    'border-top:13px solid transparent;border-bottom:5px solid transparent;border-right:38px solid #191926;transform:rotate(18deg)}',
    '.use-comic-bubble:after{content:"";position:absolute;left:-25px;bottom:29px;width:0;height:0;',
    'border-top:9px solid transparent;border-bottom:3px solid transparent;border-right:30px solid #fff;transform:rotate(18deg)}',
    '.use-comic-name{font-size:13px;font-weight:900;letter-spacing:.08em;margin-bottom:4px}',
    '.use-comic-text{font-size:clamp(15px,2.4vw,19px);line-height:1.6;font-weight:650;word-break:keep-all;overflow-wrap:anywhere}',
    '.use-comic-next{position:absolute;right:26px;bottom:12px;font-weight:900;color:#e2547a;opacity:0}',
    '.use-comic-next.on{opacity:1;animation:use-bob 1s ease-in-out infinite}',
    '@keyframes use-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(3px)}}',
    '.use-root.use-hybrid .use-comic-bubble{width:78%;right:4%;top:30%;padding:20px 22px 18px}',
    '.use-root.use-hybrid .use-comic-portrait{height:52%}',

    /* ---- ② radio-log: 무전 로그 + 파형 ---- */
    '.use-radio{background:radial-gradient(120% 100% at 50% 0%,#12251c 0%,#08130e 62%,#040a07 100%);color:#9dffc4;',
    'font-family:"Courier New",ui-monospace,monospace}',
    '.use-radio:after{content:"";position:absolute;inset:0;pointer-events:none;',
    'background:repeating-linear-gradient(0deg,rgba(0,0,0,.28) 0 2px,transparent 2px 4px)}',
    '.use-radio-head{position:absolute;top:48px;left:14px;right:14px;display:flex;align-items:center;gap:10px;',
    'font-size:12px;font-weight:700;letter-spacing:.14em;color:#5eeaa0;border-bottom:1px dashed rgba(94,234,160,.45);padding-bottom:8px}',
    '.use-radio-rec{width:10px;height:10px;border-radius:50%;background:#ff4757;box-shadow:0 0 10px #ff4757;',
    'animation:use-blink 1.1s steps(2,start) infinite}',
    '@keyframes use-blink{50%{opacity:.15}}',
    '.use-radio-wave{position:absolute;top:92px;left:14px;right:14px;height:54px;display:flex;align-items:center;gap:3px}',
    '.use-radio-bar{flex:1;background:linear-gradient(180deg,#b6ffd2,#2fbf71);border-radius:2px;min-height:4px;',
    'transform-origin:center;animation:use-wave 1s ease-in-out infinite}',
    '@keyframes use-wave{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}',
    '.use-radio-log{position:absolute;left:14px;right:14px;top:160px;bottom:16px;overflow:hidden;display:flex;',
    'flex-direction:column;justify-content:flex-end;gap:8px;font-size:clamp(13px,2vw,16px);line-height:1.55}',
    '.use-radio-line{opacity:.42;word-break:keep-all;overflow-wrap:anywhere}',
    '.use-radio-line.cur{opacity:1;color:#eafff1;text-shadow:0 0 8px rgba(94,234,160,.65)}',
    '.use-radio-tag{color:#ffd166;font-weight:700}',
    '.use-radio-cursor{display:inline-block;width:9px;height:1em;background:#9dffc4;vertical-align:-2px;',
    'animation:use-blink .8s steps(2,start) infinite}',

    /* ---- ③ parchment-journal: 양피지 손글씨 ---- */
    '.use-parch{background:radial-gradient(90% 80% at 50% 38%,#f3e2b8 0%,#e7cf9c 55%,#c9a86a 100%);color:#4a3220}',
    '.use-parch:before{content:"";position:absolute;inset:0;opacity:.5;',
    'background:repeating-linear-gradient(0deg,transparent 0 33px,rgba(122,84,40,.28) 33px 34px);',
    '-webkit-mask-image:linear-gradient(180deg,transparent 16%,#000 24%,#000 92%,transparent);',
    'mask-image:linear-gradient(180deg,transparent 16%,#000 24%,#000 92%,transparent)}',
    '.use-parch:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 90px rgba(101,67,33,.55);pointer-events:none}',
    '.use-parch-date{position:absolute;top:52px;left:8%;font-size:13px;letter-spacing:.22em;font-weight:700;',
    'color:#7a5428;border-bottom:2px solid rgba(122,84,40,.5);padding-bottom:4px}',
    '.use-parch-portrait{position:absolute;right:6%;top:13%;width:118px;height:144px;object-fit:contain;',
    'border:2px solid rgba(122,84,40,.65);border-radius:50% 50% 46% 46%;background:rgba(255,248,225,.55);',
    'filter:sepia(.75) contrast(.92);transform:rotate(2deg)}',
    '.use-parch-name{position:absolute;left:8%;top:17%;font-size:clamp(17px,2.6vw,22px);font-weight:800;color:#5d3d1e}',
    '.use-parch-prev{position:absolute;left:8%;right:24%;top:27%;font-size:14px;line-height:34px;color:rgba(74,50,32,.42);',
    'word-break:keep-all;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}',
    '.use-parch-text{position:absolute;left:8%;right:10%;top:41%;font-size:clamp(18px,3vw,25px);line-height:34px;',
    'font-family:"Segoe Print","Bradley Hand","Comic Sans MS",cursive;font-weight:600;color:#3d2812;',
    'word-break:keep-all;overflow-wrap:anywhere;transform:rotate(-.4deg)}',
    '.use-parch-seal{position:absolute;right:7%;bottom:8%;width:64px;height:64px;border-radius:50% 46% 52% 48%;',
    'background:radial-gradient(circle at 36% 32%,#c0392b,#7c1d12 72%);color:#f7d9b0;display:flex;align-items:center;',
    'justify-content:center;font-size:24px;font-weight:900;box-shadow:0 4px 10px rgba(60,30,10,.45);transform:rotate(-8deg)}',
    '.use-root.use-hybrid .use-parch-text{right:8%;top:38%}',
    '.use-root.use-hybrid .use-parch-portrait{width:84px;height:104px}',

    /* ---- ④ cinema-cutin: 레터박스 ---- */
    '.use-cinema{background:#000}',
    '.use-cinema-scene{position:absolute;left:0;right:0;top:11%;bottom:11%}',
    '.use-cinema-scene:after{content:"";position:absolute;inset:0;',
    'background:radial-gradient(80% 90% at 50% 45%,transparent 55%,rgba(0,0,0,.72));',
    'box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}',
    '.use-cinema-bar{position:absolute;left:0;right:0;height:11%;background:#000;z-index:3;display:flex;',
    'align-items:center;justify-content:center;color:#8b96b5;font-size:11px;letter-spacing:.5em;font-weight:700}',
    '.use-cinema-bar.top{top:0}.use-cinema-bar.bottom{bottom:0}',
    '.use-cinema-portrait{position:absolute;right:7%;bottom:0;height:96%;max-width:46%;object-fit:contain;',
    'filter:contrast(1.06) saturate(.92);pointer-events:none}',
    '.use-cinema-title{position:absolute;left:6%;top:24%;z-index:2;font-size:clamp(13px,2vw,16px);',
    'letter-spacing:.42em;color:rgba(255,255,255,.75);font-weight:700}',
    '.use-cinema-sub{position:absolute;left:0;right:0;bottom:13.5%;z-index:4;text-align:center;padding:0 8%}',
    '.use-cinema-name{font-size:13px;letter-spacing:.3em;color:#ffd166;font-weight:800;margin-bottom:6px;',
    'text-shadow:0 2px 8px #000}',
    '.use-cinema-text{display:inline-block;background:rgba(0,0,0,.62);padding:8px 20px;border-radius:4px;',
    'font-size:clamp(16px,2.7vw,22px);line-height:1.6;font-weight:650;word-break:keep-all;overflow-wrap:anywhere}',
    '.use-root.use-hybrid .use-cinema-portrait{max-width:62%;right:2%}',

    /* ---- ⑤ arcade-banner: 격투 배너 ---- */
    '.use-arcade{background:linear-gradient(160deg,#1a0b2e 0%,#3b1054 55%,#12071f 100%)}',
    '.use-arcade:before{content:"";position:absolute;inset:-20%;opacity:.35;',
    'background:repeating-linear-gradient(115deg,transparent 0 46px,rgba(255,209,102,.5) 46px 50px,transparent 50px 110px)}',
    '.use-arcade-vs{position:absolute;top:52px;left:-2%;right:-2%;z-index:3;transform:skewX(-12deg) rotate(-1.2deg);',
    'background:linear-gradient(90deg,#e63946 0 46%,#ffd166 46% 54%,#2a6fdb 54% 100%);color:#fff;',
    'display:flex;align-items:center;gap:12px;padding:10px 7%;font-weight:900;letter-spacing:.08em;',
    'box-shadow:0 8px 24px rgba(0,0,0,.5);font-size:clamp(14px,2.4vw,20px)}',
    '.use-arcade-vs .mid{background:#191926;color:#ffd166;border-radius:50%;width:44px;height:44px;flex:none;',
    'display:flex;align-items:center;justify-content:center;font-size:15px;transform:skewX(12deg)}',
    '.use-arcade-hp{height:10px;background:rgba(0,0,0,.55);border:2px solid rgba(255,255,255,.75);flex:1;overflow:hidden}',
    '.use-arcade-hp i{display:block;height:100%;background:linear-gradient(90deg,#7CFC00,#ffd166);transition:width .4s ease}',
    '.use-arcade-portrait{position:absolute;left:4%;bottom:19%;height:58%;max-width:44%;object-fit:contain;',
    'filter:drop-shadow(6px 8px 0 rgba(0,0,0,.45));pointer-events:none}',
    '.use-arcade-banner{position:absolute;left:-2%;right:-2%;bottom:5%;z-index:4;transform:skewX(-8deg) rotate(-.6deg);',
    'background:#ffd166;color:#191926;border-top:5px solid #191926;border-bottom:5px solid #191926;',
    'padding:16px 8% 14px;box-shadow:0 10px 28px rgba(0,0,0,.5)}',
    '.use-arcade-name{font-size:13px;font-weight:900;letter-spacing:.24em;color:#c1272d}',
    '.use-arcade-text{font-size:clamp(17px,3vw,25px);line-height:1.45;font-weight:900;word-break:keep-all;overflow-wrap:anywhere}',
    '.use-root.use-hybrid .use-arcade-portrait{height:46%;bottom:26%}',

    /* ---- ⑥ silent-bubble: 무대사 아이콘 버블 ---- */
    '.use-silent-scene{position:absolute;inset:0}',
    '.use-silent-portrait{position:absolute;left:50%;bottom:5%;transform:translateX(-50%);height:64%;',
    'max-width:70%;object-fit:contain;pointer-events:none}',
    '.use-silent-bubble{position:absolute;left:50%;top:13%;transform:translateX(-50%);z-index:4;',
    'min-width:150px;max-width:78%;background:rgba(255,255,255,.96);color:#191926;border-radius:999px;',
    'padding:18px 34px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35)}',
    '.use-silent-icons{font-size:clamp(34px,6vw,54px);line-height:1.15;letter-spacing:.12em}',
    '.use-silent-dots{font-size:20px;font-weight:900;color:#8b96b5;letter-spacing:.3em;min-height:24px}',
    '.use-silent-trail{position:absolute;left:50%;top:calc(13% + 118px);transform:translateX(-50%);z-index:4}',
    '.use-silent-trail i{display:block;background:rgba(255,255,255,.92);border-radius:50%;margin:7px auto 0}',
    '.use-silent-trail i:nth-child(1){width:22px;height:22px}',
    '.use-silent-trail i:nth-child(2){width:14px;height:14px}',
    '.use-silent-trail i:nth-child(3){width:8px;height:8px}',
    '.use-silent-name{position:absolute;left:50%;bottom:6%;transform:translateX(-50%);z-index:4;',
    'background:rgba(10,12,20,.62);border-radius:999px;padding:4px 16px;font-size:13px;font-weight:800;letter-spacing:.14em}',
    '@media (max-width:560px){.use-root{min-height:440px;border-radius:14px}',
    '.use-comic-bubble{width:66%;top:28%;padding:20px 22px 18px}.use-comic-portrait{height:54%}',
    '.use-parch-portrait{width:84px;height:104px}.use-arcade-portrait{height:46%}}'
  ].join('');

  /* ================= 유틸 ================= */
  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }
  function clear(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function hashColor(str) {
    var h = 0, i;
    str = String(str || '');
    for (i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 360;
    return 'hsl(' + h + ',55%,52%)';
  }
  function storageGet(key) {
    try {
      var raw = global.localStorage && global.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { if (global.localStorage) global.localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* 무시 */ }
  }
  function injectCss(css) {
    if (typeof document === 'undefined' || !document.head) return;
    var style = el('style');
    style.textContent = css;
    document.head.appendChild(style);
  }
  function injectBaseCss() {
    if (styleInjected) return;
    styleInjected = true;
    injectCss(CSS);
  }

  /* ================= 배경 ================= */
  var BG_GRADIENTS = {
    dawn: ['#2b3a67', '#e88ca0', '#ffd9a0'], day: ['#7ec8f7', '#cdeffd', '#eafbe7'],
    sunset: ['#3a2b5c', '#e2603f', '#ffc46b'], night: ['#0b1026', '#1c2a52', '#31457c'],
    forest: ['#173d2c', '#2e6b4f', '#a8d8a8'], sea: ['#1b5f8a', '#3fa7c4', '#bfeef2'],
    room: ['#4a3b33', '#7a5f4d', '#c9a37e'], storm: ['#232936', '#3d465c', '#6b768f'],
    snow: ['#8fb6d9', '#cfe6f7', '#ffffff'], void: ['#14141f', '#23233a', '#34345a']
  };
  var BG_ICONS = {
    dawn: '☀', day: '☀', sunset: '☀', night: '☾', forest: '♣',
    sea: '≈', room: '⌂', storm: '⚡', snow: '❄', void: '★'
  };
  function bgGradient(bg) {
    if (bg && typeof bg === 'string' && (bg.indexOf('gradient') >= 0 || bg.charAt(0) === '#')) return bg;
    var c = BG_GRADIENTS[bg] || BG_GRADIENTS.void;
    return 'linear-gradient(180deg,' + c[0] + ' 0%,' + c[1] + ' 62%,' + c[2] + ' 100%)';
  }

  /* ================= 초상화 (코드 드로잉) ================= */
  function drawPortrait(canvas, ch, emo) {
    if (!canvas || !canvas.getContext) return;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;
    var w = canvas.width || 360, h = canvas.height || 440;
    ch = ch || {};
    emo = EMOTIONS.indexOf(emo) >= 0 ? emo : 'normal';
    var cx = w / 2, faceR = w * 0.21, faceY = h * 0.34;
    var skin = ch.skin || '#ffd9c0', hairColor = ch.hairColor || '#4a3226';
    var color = ch.color || '#5a6b8a', hair = ch.hair || 'short', prop = ch.prop || 'none';
    ctx.clearRect(0, 0, w, h);
    function ellipse(x, y, rx, ry, fill) {
      ctx.fillStyle = fill; ctx.beginPath();
      if (ctx.ellipse) ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
      else ctx.arc(x, y, rx, 0, Math.PI * 2);
      ctx.fill();
    }
    function circle(x, y, r, fill) { ellipse(x, y, r, r, fill); }
    function line(x1, y1, x2, y2, stroke, width) {
      ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }
    function arc(x, y, r, a1, a2, stroke, width) {
      ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.arc(x, y, r, a1, a2); ctx.stroke();
    }

    ellipse(cx, h * 0.97, w * 0.34, h * 0.035, 'rgba(0,0,0,.28)');
    if (hair === 'long') {
      ctx.fillStyle = hairColor; ctx.beginPath();
      ctx.moveTo(cx - faceR * 1.18, faceY - faceR * 0.4);
      ctx.quadraticCurveTo(cx - faceR * 1.45, h * 0.78, cx - faceR * 0.95, h * 0.86);
      ctx.lineTo(cx + faceR * 0.95, h * 0.86);
      ctx.quadraticCurveTo(cx + faceR * 1.45, h * 0.78, cx + faceR * 1.18, faceY - faceR * 0.4);
      ctx.quadraticCurveTo(cx, faceY - faceR * 1.5, cx - faceR * 1.18, faceY - faceR * 0.4);
      ctx.fill();
    }
    if (hair === 'twin') {
      ellipse(cx - faceR * 1.45, faceY + faceR * 0.9, faceR * 0.42, faceR * 1.25, hairColor);
      ellipse(cx + faceR * 1.45, faceY + faceR * 0.9, faceR * 0.42, faceR * 1.25, hairColor);
      circle(cx - faceR * 1.18, faceY - faceR * 0.55, faceR * 0.22, color);
      circle(cx + faceR * 1.18, faceY - faceR * 0.55, faceR * 0.22, color);
    }
    // 몸통
    ctx.fillStyle = color; ctx.beginPath();
    ctx.moveTo(cx - w * 0.30, h);
    ctx.quadraticCurveTo(cx - w * 0.30, h * 0.66, cx - faceR * 0.55, h * 0.60);
    ctx.lineTo(cx + faceR * 0.55, h * 0.60);
    ctx.quadraticCurveTo(cx + w * 0.30, h * 0.66, cx + w * 0.30, h);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.88)'; ctx.beginPath();
    ctx.moveTo(cx - faceR * 0.42, h * 0.605); ctx.lineTo(cx, h * 0.72); ctx.lineTo(cx + faceR * 0.42, h * 0.605);
    ctx.closePath(); ctx.fill();
    if (prop === 'scarf') {
      ctx.fillStyle = '#e8b13c'; ctx.beginPath();
      if (ctx.ellipse) ctx.ellipse(cx, h * 0.60, faceR * 0.85, faceR * 0.30, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(cx + faceR * 0.35, h * 0.60, faceR * 0.34, h * 0.20);
    }
    // 목·얼굴·귀
    ctx.fillStyle = skin; ctx.fillRect(cx - faceR * 0.28, faceY + faceR * 0.7, faceR * 0.56, h * 0.10);
    circle(cx - faceR * 1.02, faceY + faceR * 0.08, faceR * 0.20, skin);
    circle(cx + faceR * 1.02, faceY + faceR * 0.08, faceR * 0.20, skin);
    ellipse(cx, faceY, faceR, faceR * 1.12, skin);
    // 앞머리
    ctx.fillStyle = hairColor; ctx.beginPath();
    if (hair === 'spiky') {
      var spikes = 7, i, sx, sy;
      ctx.moveTo(cx - faceR * 1.05, faceY - faceR * 0.25);
      for (i = 0; i < spikes; i++) {
        sx = cx - faceR * 1.05 + (2.1 * faceR) * (i + 0.5) / spikes;
        sy = faceY - faceR * (1.35 + (i % 2) * 0.35);
        ctx.lineTo(sx, sy);
        ctx.lineTo(cx - faceR * 1.05 + (2.1 * faceR) * (i + 1) / spikes, faceY - faceR * 0.62);
      }
      ctx.lineTo(cx + faceR * 1.05, faceY - faceR * 0.25);
      ctx.quadraticCurveTo(cx, faceY - faceR * 0.95, cx - faceR * 1.05, faceY - faceR * 0.25);
    } else if (hair === 'hood') {
      ctx.arc(cx, faceY - faceR * 0.08, faceR * 1.28, Math.PI * 0.95, Math.PI * 2.05);
      ctx.quadraticCurveTo(cx, faceY - faceR * 0.55, cx - faceR * 1.28, faceY - faceR * 0.08);
    } else {
      ctx.arc(cx, faceY - faceR * 0.18, faceR * 1.06, Math.PI, Math.PI * 2);
      ctx.quadraticCurveTo(cx + faceR * 0.55, faceY - faceR * 0.72, cx + faceR * 0.18, faceY - faceR * 0.48);
      ctx.quadraticCurveTo(cx - faceR * 0.30, faceY - faceR * 0.78, cx - faceR * 1.06, faceY - faceR * 0.18);
    }
    ctx.fill();
    if (hair === 'bob') {
      ctx.fillStyle = hairColor;
      ctx.fillRect(cx - faceR * 1.22, faceY - faceR * 0.5, faceR * 0.34, faceR * 1.5);
      ctx.fillRect(cx + faceR * 0.88, faceY - faceR * 0.5, faceR * 0.34, faceR * 1.5);
    }
    if (hair === 'bun') circle(cx, faceY - faceR * 1.32, faceR * 0.42, hairColor);
    // 눈썹·눈·입 (감정 7종)
    var eyeY = faceY + faceR * 0.08, eyeDX = faceR * 0.42, brow = '#3a2a20';
    if (emo === 'angry') {
      line(cx - eyeDX - faceR * 0.22, eyeY - faceR * 0.42, cx - eyeDX + faceR * 0.20, eyeY - faceR * 0.20, brow, 6);
      line(cx + eyeDX + faceR * 0.22, eyeY - faceR * 0.42, cx + eyeDX - faceR * 0.20, eyeY - faceR * 0.20, brow, 6);
    } else if (emo === 'sad') {
      line(cx - eyeDX - faceR * 0.20, eyeY - faceR * 0.22, cx - eyeDX + faceR * 0.20, eyeY - faceR * 0.44, brow, 5);
      line(cx + eyeDX + faceR * 0.20, eyeY - faceR * 0.22, cx + eyeDX - faceR * 0.20, eyeY - faceR * 0.44, brow, 5);
    } else if (emo === 'shock') {
      arc(cx - eyeDX, eyeY - faceR * 0.30, faceR * 0.22, Math.PI * 1.15, Math.PI * 1.85, brow, 5);
      arc(cx + eyeDX, eyeY - faceR * 0.30, faceR * 0.22, Math.PI * 1.15, Math.PI * 1.85, brow, 5);
    } else {
      arc(cx - eyeDX, eyeY - faceR * 0.24, faceR * 0.24, Math.PI * 1.2, Math.PI * 1.8, brow, 5);
      arc(cx + eyeDX, eyeY - faceR * 0.24, faceR * 0.24, Math.PI * 1.2, Math.PI * 1.8, brow, 5);
    }
    if (emo === 'smile' || emo === 'blush') {
      arc(cx - eyeDX, eyeY + faceR * 0.06, faceR * 0.20, Math.PI * 1.08, Math.PI * 1.92, '#2b2118', 6);
      arc(cx + eyeDX, eyeY + faceR * 0.06, faceR * 0.20, Math.PI * 1.08, Math.PI * 1.92, '#2b2118', 6);
    } else if (emo === 'shock') {
      circle(cx - eyeDX, eyeY, faceR * 0.17, '#fff'); circle(cx + eyeDX, eyeY, faceR * 0.17, '#fff');
      circle(cx - eyeDX, eyeY, faceR * 0.07, '#2b2118'); circle(cx + eyeDX, eyeY, faceR * 0.07, '#2b2118');
    } else {
      ellipse(cx - eyeDX, eyeY, faceR * 0.11, faceR * (emo === 'resolve' ? 0.17 : 0.20), '#2b2118');
      ellipse(cx + eyeDX, eyeY, faceR * 0.11, faceR * (emo === 'resolve' ? 0.17 : 0.20), '#2b2118');
      circle(cx - eyeDX + 3, eyeY - 5, 3.2, '#fff'); circle(cx + eyeDX + 3, eyeY - 5, 3.2, '#fff');
    }
    if (emo === 'blush' || emo === 'smile') {
      ellipse(cx - faceR * 0.62, faceY + faceR * 0.42, faceR * 0.20, faceR * 0.11, 'rgba(244,130,150,.65)');
      ellipse(cx + faceR * 0.62, faceY + faceR * 0.42, faceR * 0.20, faceR * 0.11, 'rgba(244,130,150,.65)');
    }
    var mouthY = faceY + faceR * 0.58;
    if (emo === 'smile' || emo === 'blush') arc(cx, mouthY - faceR * 0.10, faceR * 0.26, Math.PI * 0.15, Math.PI * 0.85, '#8a4a3a', 6);
    else if (emo === 'angry') arc(cx, mouthY + faceR * 0.28, faceR * 0.22, Math.PI * 1.2, Math.PI * 1.8, '#8a4a3a', 6);
    else if (emo === 'sad') arc(cx, mouthY + faceR * 0.24, faceR * 0.20, Math.PI * 1.25, Math.PI * 1.75, '#8a4a3a', 5);
    else if (emo === 'shock') ellipse(cx, mouthY, faceR * 0.14, faceR * 0.20, '#7a3b30');
    else if (emo === 'resolve') line(cx - faceR * 0.20, mouthY, cx + faceR * 0.20, mouthY, '#8a4a3a', 6);
    else arc(cx, mouthY - faceR * 0.06, faceR * 0.16, Math.PI * 0.2, Math.PI * 0.8, '#8a4a3a', 5);
    // 소품
    if (prop === 'glasses') {
      ctx.strokeStyle = '#2b2b3a'; ctx.lineWidth = 5;
      ctx.beginPath(); ctx.arc(cx - eyeDX, eyeY, faceR * 0.30, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(cx + eyeDX, eyeY, faceR * 0.30, 0, Math.PI * 2); ctx.stroke();
      line(cx - eyeDX + faceR * 0.30, eyeY, cx + eyeDX - faceR * 0.30, eyeY, '#2b2b3a', 5);
    } else if (prop === 'hat') {
      ctx.fillStyle = color;
      ellipse(cx, faceY - faceR * 0.92, faceR * 1.25, faceR * 0.22, color);
      ctx.fillRect(cx - faceR * 0.72, faceY - faceR * 1.55, faceR * 1.44, faceR * 0.68);
      ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(cx - faceR * 0.72, faceY - faceR * 1.02, faceR * 1.44, faceR * 0.16);
    } else if (prop === 'ribbon') {
      ellipse(cx + faceR * 0.78, faceY - faceR * 0.92, faceR * 0.30, faceR * 0.17, '#e2547a');
      ellipse(cx + faceR * 1.18, faceY - faceR * 0.92, faceR * 0.30, faceR * 0.17, '#e2547a');
      circle(cx + faceR * 0.98, faceY - faceR * 0.92, faceR * 0.13, '#c93a63');
    } else if (prop === 'flower') {
      var fi;
      for (fi = 0; fi < 5; fi++) {
        var a = fi / 5 * Math.PI * 2;
        circle(cx - faceR * 0.92 + Math.cos(a) * faceR * 0.16, faceY - faceR * 0.72 + Math.sin(a) * faceR * 0.16, faceR * 0.14, '#ffb7c9');
      }
      circle(cx - faceR * 0.92, faceY - faceR * 0.72, faceR * 0.11, '#ffd166');
    }
  }

  /* ================= 모드 플러그인 등록 ================= */
  function registerMode(id, def) {
    if (!id || typeof id !== 'string' || !def || typeof def.build !== 'function' || typeof def.render !== 'function') return false;
    if (modeRegistry[id] && !def.overwrite) return false;
    if (!modeRegistry[id]) modeOrder.push(id);
    modeRegistry[id] = def;
    if (def.css && !def._cssInjected) { def._cssInjected = true; injectBaseCss(); injectCss(def.css); }
    return true;
  }
  function listModes() {
    return modeOrder.map(function (id) { return { id: id, label: modeRegistry[id].label || id }; });
  }
  function normalizeModes(input) {
    var arr = Array.isArray(input) ? input.slice() : [input];
    var out = [], i;
    for (i = 0; i < arr.length && out.length < 2; i++) {
      if (arr[i] && modeRegistry[arr[i]] && out.indexOf(arr[i]) < 0) out.push(arr[i]);
    }
    return out;
  }

  function portraitCanvas(cls) {
    var c = el('canvas', cls);
    c.width = 360; c.height = 440;
    return c;
  }
  function setPortrait(view, ctx) {
    if (!view.portrait) return;
    if (ctx.narrator) { view.portrait.style.display = 'none'; return; }
    view.portrait.style.display = '';
    if (view._portraitKey !== ctx.who + '|' + ctx.emo) {
      view._portraitKey = ctx.who + '|' + ctx.emo;
      drawPortrait(view.portrait, ctx.character, ctx.emo);
    }
  }

  /* ---- ① comic-panel ---- */
  registerMode('comic-panel', {
    label: '만화 컷·말풍선',
    build: function (layer, h) {
      layer.className += ' use-comic';
      var scene = h.el('div', 'use-comic-scene');
      scene.appendChild(h.el('div', 'use-comic-frame use-comic-f1'));
      scene.appendChild(h.el('div', 'use-comic-frame use-comic-f2'));
      scene.appendChild(h.el('div', 'use-comic-frame use-comic-f3'));
      var portrait = portraitCanvas('use-comic-portrait');
      scene.appendChild(portrait);
      layer.appendChild(scene);
      var caption = h.el('div', 'use-comic-caption');
      layer.appendChild(caption);
      var bubble = h.el('div', 'use-comic-bubble');
      var name = h.el('div', 'use-comic-name');
      var text = h.el('div', 'use-comic-text');
      var next = h.el('div', 'use-comic-next', '▼');
      bubble.appendChild(name); bubble.appendChild(text); bubble.appendChild(next);
      layer.appendChild(bubble);
      return { scene: scene, portrait: portrait, caption: caption, bubble: bubble, name: name, text: text, next: next };
    },
    render: function (v, ctx) {
      v.scene.style.background = bgGradient(ctx.bg);
      setPortrait(v, ctx);
      if (ctx.narrator) {
        v.caption.className = 'use-comic-caption on';
        v.caption.textContent = ctx.text;
        v.bubble.style.display = 'none';
      } else {
        v.caption.className = 'use-comic-caption';
        v.bubble.style.display = '';
        v.name.textContent = ctx.name;
        v.name.style.color = ctx.color;
        v.text.textContent = ctx.text;
        v.next.className = 'use-comic-next' + (ctx.done && !ctx.choicePending ? ' on' : '');
      }
    }
  });

  /* ---- ② radio-log ---- */
  registerMode('radio-log', {
    label: '무전 로그·파형',
    build: function (layer, h) {
      layer.className += ' use-radio';
      var head = h.el('div', 'use-radio-head');
      head.appendChild(h.el('span', 'use-radio-rec'));
      var freq = h.el('span', '', 'CH-07 · 146.520 MHz · 수신 중');
      head.appendChild(freq);
      layer.appendChild(head);
      var wave = h.el('div', 'use-radio-wave');
      var bars = [], i;
      for (i = 0; i < 36; i++) {
        var bar = h.el('div', 'use-radio-bar');
        bar.style.height = (18 + ((i * 37) % 34)) + 'px';
        bar.style.animationDelay = ((i % 9) * 0.09) + 's';
        bar.style.animationDuration = (0.7 + (i % 5) * 0.13) + 's';
        wave.appendChild(bar); bars.push(bar);
      }
      layer.appendChild(wave);
      var log = h.el('div', 'use-radio-log');
      layer.appendChild(log);
      return { freq: freq, bars: bars, log: log, lines: [], curIndex: -1, curLine: null };
    },
    render: function (v, ctx) {
      var freqs = ['146.520', '433.920', '121.500', '156.800', '462.562', '27.185'];
      v.freq.textContent = 'CH-0' + ((ctx.index % 9) + 1) + ' · ' + freqs[ctx.index % freqs.length] + ' MHz · ' +
        (ctx.done ? '수신 완료' : '수신 중…');
      // 파형 진폭을 타자기 진행에 연동
      var amp = ctx.done ? 0.45 : 1;
      for (var i = 0; i < v.bars.length; i++) {
        v.bars[i].style.opacity = String(0.45 + 0.55 * amp * (((i * 13 + ctx.text.length) % 10) / 10));
      }
      if (v.curIndex !== ctx.index) {
        v.curIndex = ctx.index;
        if (v.curLine) v.curLine.className = 'use-radio-line';
        var line = el('div', 'use-radio-line cur');
        v.log.appendChild(line);
        v.lines.push(line);
        while (v.lines.length > 5) {
          var old = v.lines.shift();
          if (old.parentNode) old.parentNode.removeChild(old);
        }
        v.curLine = line;
      }
      clear(v.curLine);
      var tag = el('span', 'use-radio-tag', '[' + ctx.name + '] ');
      v.curLine.appendChild(tag);
      v.curLine.appendChild(document.createTextNode(ctx.text));
      if (!ctx.done) v.curLine.appendChild(el('span', 'use-radio-cursor'));
    }
  });

  /* ---- ③ parchment-journal ---- */
  registerMode('parchment-journal', {
    label: '양피지 일지',
    build: function (layer, h) {
      layer.className += ' use-parch';
      var date = h.el('div', 'use-parch-date');
      var name = h.el('div', 'use-parch-name');
      var prev = h.el('div', 'use-parch-prev');
      var text = h.el('div', 'use-parch-text');
      var portrait = portraitCanvas('use-parch-portrait');
      var seal = h.el('div', 'use-parch-seal');
      layer.appendChild(date); layer.appendChild(name); layer.appendChild(prev);
      layer.appendChild(text); layer.appendChild(portrait); layer.appendChild(seal);
      return { date: date, name: name, prev: prev, text: text, portrait: portrait, seal: seal, lastIndex: -1, lastText: '' };
    },
    render: function (v, ctx) {
      if (v.lastIndex !== ctx.index) {
        if (v.lastIndex >= 0) v.prev.textContent = v.lastText;
        v.lastIndex = ctx.index;
      }
      v.lastText = ctx.fullText;
      v.date.textContent = '— 기록 ' + (ctx.index + 1) + '번째 장 —';
      v.name.textContent = ctx.narrator ? '✒ 지문' : '✒ ' + ctx.name + '의 기록';
      v.text.textContent = ctx.text + (ctx.done ? '' : ' …');
      v.seal.textContent = ctx.narrator ? '記' : String(ctx.name || '?').charAt(0);
      setPortrait(v, ctx);
    }
  });

  /* ---- ④ cinema-cutin ---- */
  registerMode('cinema-cutin', {
    label: '시네마 컷인',
    build: function (layer, h) {
      layer.className += ' use-cinema';
      var scene = h.el('div', 'use-cinema-scene');
      var portrait = portraitCanvas('use-cinema-portrait');
      scene.appendChild(portrait);
      layer.appendChild(scene);
      var title = h.el('div', 'use-cinema-title');
      layer.appendChild(title);
      var sub = h.el('div', 'use-cinema-sub');
      var name = h.el('div', 'use-cinema-name');
      var text = h.el('div', 'use-cinema-text');
      sub.appendChild(name); sub.appendChild(text);
      layer.appendChild(sub);
      layer.appendChild(h.el('div', 'use-cinema-bar top', 'U L T R A   C I N E M A'));
      layer.appendChild(h.el('div', 'use-cinema-bar bottom', ''));
      return { scene: scene, portrait: portrait, title: title, name: name, text: text };
    },
    render: function (v, ctx) {
      v.scene.style.background = bgGradient(ctx.bg);
      setPortrait(v, ctx);
      v.title.textContent = 'SCENE ' + (ctx.index + 1);
      v.name.textContent = ctx.narrator ? '' : ctx.name;
      v.name.style.color = ctx.color === '#ffd166' ? '#ffd166' : ctx.color;
      v.text.textContent = ctx.text;
      v.text.style.display = ctx.text ? 'inline-block' : 'none';
    }
  });

  /* ---- ⑤ arcade-banner ---- */
  registerMode('arcade-banner', {
    label: '격투 배너',
    build: function (layer, h) {
      layer.className += ' use-arcade';
      var vs = h.el('div', 'use-arcade-vs');
      var leftName = h.el('span', '', 'PLAYER');
      var hpWrap = h.el('div', 'use-arcade-hp');
      var hp = h.el('i');
      hpWrap.appendChild(hp);
      var mid = h.el('span', 'mid', 'VS');
      var rightName = h.el('span', '', 'STORY');
      vs.appendChild(leftName); vs.appendChild(hpWrap); vs.appendChild(mid); vs.appendChild(rightName);
      layer.appendChild(vs);
      var portrait = portraitCanvas('use-arcade-portrait');
      layer.appendChild(portrait);
      var banner = h.el('div', 'use-arcade-banner');
      var name = h.el('div', 'use-arcade-name');
      var text = h.el('div', 'use-arcade-text');
      banner.appendChild(name); banner.appendChild(text);
      layer.appendChild(banner);
      return { leftName: leftName, hp: hp, portrait: portrait, name: name, text: text };
    },
    render: function (v, ctx) {
      setPortrait(v, ctx);
      v.leftName.textContent = ctx.narrator ? 'NARRATOR' : ctx.name;
      v.hp.style.width = Math.round((ctx.total ? (ctx.index + 1) / ctx.total : 1) * 100) + '%';
      v.name.textContent = (ctx.narrator ? '— 나레이션 —' : ctx.name) + (ctx.done && !ctx.choicePending ? '   ▶ PUSH!' : '');
      v.text.textContent = ctx.text;
    }
  });

  /* ---- ⑥ silent-bubble ---- */
  var EMO_ICONS = {
    normal: '●', smile: '♥', angry: '💢', shock: '！', sad: '☂',
    resolve: '★', blush: '♥'
  };
  registerMode('silent-bubble', {
    label: '무대사 아이콘 버블',
    build: function (layer, h) {
      layer.className += ' use-silent';
      var scene = h.el('div', 'use-silent-scene');
      var portrait = portraitCanvas('use-silent-portrait');
      scene.appendChild(portrait);
      layer.appendChild(scene);
      var bubble = h.el('div', 'use-silent-bubble');
      var icons = h.el('div', 'use-silent-icons');
      var dots = h.el('div', 'use-silent-dots');
      bubble.appendChild(icons); bubble.appendChild(dots);
      layer.appendChild(bubble);
      var trail = h.el('div', 'use-silent-trail');
      trail.appendChild(h.el('i')); trail.appendChild(h.el('i')); trail.appendChild(h.el('i'));
      layer.appendChild(trail);
      var name = h.el('div', 'use-silent-name');
      layer.appendChild(name);
      return { scene: scene, portrait: portrait, bubble: bubble, icons: icons, dots: dots, name: name };
    },
    render: function (v, ctx) {
      v.scene.style.background = bgGradient(ctx.bg);
      setPortrait(v, ctx);
      var icons = ctx.cut.icons || (ctx.cut.icon ? [ctx.cut.icon] : null) ||
        [EMO_ICONS[ctx.emo] || '●', BG_ICONS[ctx.bg] || '★'];
      // 타자기 진행률만큼 아이콘이 하나씩 나타난다 (대사 자체는 쓰지 않음)
      var ratio = ctx.fullText.length ? ctx.text.length / ctx.fullText.length : 1;
      var shown = ctx.done ? icons.length : Math.max(1, Math.ceil(ratio * icons.length));
      v.icons.textContent = icons.slice(0, shown).join(' ');
      v.dots.textContent = ctx.done ? (ctx.choicePending ? '? ? ?' : '· · ·') : '…';
      v.name.textContent = ctx.narrator ? '— — —' : ctx.name;
      v.bubble.setAttribute('aria-label', ctx.name + ': ' + ctx.fullText);
      v.bubble.setAttribute('role', 'img');
    }
  });

  /* ================= 인스턴스 ================= */
  function create(container, options) {
    injectBaseCss();
    options = options || {};
    var characters = options.characters || {};
    var speed = options.speed != null ? options.speed : 26;
    var storageKey = 'ultra-story-engine:v1:' + (options.storageKey || 'default') + ':unlocked';
    var unlocked = storageGet(storageKey) || {};
    if (typeof unlocked !== 'object' || Array.isArray(unlocked)) unlocked = {};

    var root = el('div', 'use-root');
    root.setAttribute('tabindex', '0');
    root.setAttribute('role', 'button');
    root.setAttribute('aria-label', '스토리. 탭하면 다음 컷으로 넘어갑니다.');
    var progress = el('div', 'use-progress');
    var top = el('div', 'use-top');
    var counter = el('div', 'use-counter', '0 / 0컷');
    var spacer = el('div', 'use-spacer');
    var skipBtn = el('button', 'use-btn', '건너뛰기 ≫');
    skipBtn.setAttribute('type', 'button');
    var recapBtn = el('button', 'use-btn', '회고');
    recapBtn.setAttribute('type', 'button');
    top.appendChild(counter); top.appendChild(spacer); top.appendChild(skipBtn); top.appendChild(recapBtn);
    var choicesBox = el('div', 'use-choices');
    var endBox = el('div', 'use-end', '— 끝 —');
    var recapBox = el('div', 'use-recap');
    root.appendChild(progress);
    root.appendChild(top);
    root.appendChild(choicesBox);
    root.appendChild(endBox);
    root.appendChild(recapBox);
    if (container && container.appendChild) container.appendChild(root);

    var cuts = [], index = -1, flags = {}, typing = false, typedLen = 0;
    var timer = null, ended = false, choicePending = false, destroyed = false;
    var baseModes = normalizeModes(options.modes || options.mode || 'comic-panel');
    if (!baseModes.length) baseModes = ['comic-panel'];
    var activeModes = baseModes.slice();
    var layers = []; // {id, layer, view}

    function characterOf(who) {
      if (!who || who === 'narrator') return null;
      return characters[who] || { name: String(who), color: hashColor(who) };
    }
    function cutKey(cut, i) { return cut && cut.id != null ? String(cut.id) : '#' + i; }
    function currentCut() { return index >= 0 && index < cuts.length ? cuts[index] : null; }

    var helpers = {
      el: el,
      portrait: portraitCanvas,
      drawPortrait: drawPortrait,
      bgGradient: bgGradient,
      character: characterOf
    };

    function buildLayers() {
      var i;
      for (i = 0; i < layers.length; i++) {
        var def = modeRegistry[layers[i].id];
        if (def && def.destroy) { try { def.destroy(layers[i].view); } catch (e) { /* 무시 */ } }
        if (layers[i].layer.parentNode) layers[i].layer.parentNode.removeChild(layers[i].layer);
      }
      layers = [];
      var hybrid = activeModes.length > 1;
      root.className = 'use-root' + (hybrid ? ' use-hybrid' : '');
      for (i = 0; i < activeModes.length; i++) {
        var id = activeModes[i];
        var layer = el('div', 'use-layer' + (i === activeModes.length - 1 ? ' use-layer-last' : ''));
        if (hybrid) {
          layer.style.left = i === 0 ? '0' : '58%';
          layer.style.width = i === 0 ? '58%' : '42%';
        }
        var chip = el('div', 'use-mode-chip', (modeRegistry[id].label || id) + ' · ' + id);
        layer.appendChild(chip);
        // 레이어는 크롬(상단바/선택지) 아래에 깔린다
        root.insertBefore(layer, progress);
        var view = modeRegistry[id].build(layer, helpers);
        layers.push({ id: id, layer: layer, view: view });
      }
    }

    function render() {
      var cut = currentCut();
      if (!cut) return;
      var who = cut.who || null;
      var narrator = !who || who === 'narrator';
      var ch = characterOf(who);
      var fullText = String(cut.text || '');
      var ctx = {
        cut: cut, index: index, total: cuts.length, who: who,
        name: narrator ? '나레이션' : (cut.name || (ch && ch.name) || String(who)),
        color: (ch && ch.color) || '#ffd166',
        character: ch, emo: cut.emo || 'normal', bg: cut.bg || 'void',
        text: fullText.slice(0, typedLen), fullText: fullText,
        done: !typing, narrator: narrator, hybrid: activeModes.length > 1,
        choicePending: choicePending
      };
      for (var i = 0; i < layers.length; i++) {
        modeRegistry[layers[i].id].render(layers[i].view, ctx);
      }
      counter.textContent = (index + 1) + ' / ' + cuts.length + '컷';
      progress.style.width = (cuts.length ? ((index + 1) / cuts.length) * 100 : 0) + '%';
    }

    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }

    function finishTyping() {
      stopTimer();
      var cut = currentCut();
      typedLen = cut ? String(cut.text || '').length : 0;
      typing = false;
      render();
      maybeShowChoices();
    }

    function maybeShowChoices() {
      var cut = currentCut();
      clear(choicesBox);
      choicePending = false;
      choicesBox.className = 'use-choices';
      if (!cut || typing || !cut.choices || !cut.choices.length || ended) { render(); return; }
      choicePending = true;
      choicesBox.className = 'use-choices on';
      cut.choices.forEach(function (choice) {
        var btn = el('button', 'use-choice', choice.label || '선택');
        btn.setAttribute('type', 'button');
        btn.addEventListener('click', function (ev) {
          if (ev && ev.stopPropagation) ev.stopPropagation();
          choose(choice);
        });
        choicesBox.appendChild(btn);
      });
      render();
    }

    function applyFlag(choice) {
      var f = choice.flag != null ? choice.flag : choice.set;
      if (typeof f === 'string') flags[f] = true;
      else if (f && typeof f === 'object') {
        for (var k in f) if (Object.prototype.hasOwnProperty.call(f, k)) flags[k] = f[k];
      }
    }

    function resolveTarget(target) {
      if (target === 'end') return -2;
      if (typeof target === 'number') return target;
      if (typeof target === 'string') {
        for (var i = 0; i < cuts.length; i++) if (String(cuts[i].id) === target) return i;
      }
      return -1;
    }

    function choose(choice) {
      applyFlag(choice);
      choicePending = false;
      clear(choicesBox);
      choicesBox.className = 'use-choices';
      if (options.onChoice) options.onChoice(choice, flags);
      var target = resolveTarget(choice.goto != null ? choice.goto : (choice.next != null ? choice.next : index + 1));
      if (target === -2 || target >= cuts.length) return endStory();
      if (target < 0) target = index + 1;
      if (target >= cuts.length) return endStory();
      showCut(target);
    }

    function unlock(cut, i) {
      unlocked[cutKey(cut, i)] = true;
      storageSet(storageKey, unlocked);
    }

    function showCut(i) {
      stopTimer();
      index = i;
      var cut = currentCut();
      if (!cut) return endStory();
      ended = false;
      endBox.className = 'use-end';
      choicePending = false;
      clear(choicesBox);
      choicesBox.className = 'use-choices';
      unlock(cut, i);
      // 컷 단위 모드 강제 / 복귀
      var wanted = normalizeModes(cut.modes || cut.mode || baseModes);
      if (wanted.join('|') !== activeModes.join('|')) {
        activeModes = wanted.length ? wanted : baseModes.slice();
        buildLayers();
      }
      var fullText = String(cut.text || '');
      if (speed > 0 && fullText.length) {
        typing = true; typedLen = 0;
        render();
        timer = setInterval(function () {
          typedLen++;
          if (typedLen >= fullText.length) finishTyping();
          else render();
        }, speed);
      } else {
        typing = false; typedLen = fullText.length;
        render();
        maybeShowChoices();
      }
      if (options.onCut) options.onCut(cut, index);
    }

    function endStory() {
      stopTimer();
      typing = false; choicePending = false; ended = true;
      clear(choicesBox);
      choicesBox.className = 'use-choices';
      endBox.className = 'use-end on';
      counter.textContent = cuts.length + ' / ' + cuts.length + '컷';
      progress.style.width = '100%';
      if (options.onEnd) options.onEnd(flags);
    }

    function next() {
      if (destroyed || ended || choicePending) return;
      if (typing) { finishTyping(); return; }
      var cut = currentCut();
      if (!cut) return;
      if (cut.choices && cut.choices.length) return; // 선택지로만 진행
      var target = cut.next != null ? resolveTarget(cut.next) : index + 1;
      if (target === -2 || target >= cuts.length) return endStory();
      if (target < 0) target = index + 1;
      if (target >= cuts.length) return endStory();
      showCut(target);
    }

    function skip() {
      if (destroyed || ended) return;
      if (choicePending) return;
      if (typing) finishTyping();
      if (choicePending) return;
      var guard = 0;
      while (guard++ < cuts.length + 2) {
        var cut = currentCut();
        if (!cut) return endStory();
        if (cut.choices && cut.choices.length) { maybeShowChoices(); return; }
        var target = cut.next != null ? resolveTarget(cut.next) : index + 1;
        if (target === -2 || target >= cuts.length || target < 0) {
          // 지나치는 컷 해금 후 종료
          return endStory();
        }
        index = target;
        unlock(cuts[index], index);
        if (cuts[index].choices && cuts[index].choices.length) {
          showCut(index);
          finishTyping();
          return;
        }
      }
      endStory();
    }

    function setMode(input) {
      var wanted = normalizeModes(input);
      if (!wanted.length) return false;
      baseModes = wanted.slice();
      activeModes = wanted.slice();
      buildLayers();
      if (currentCut() && !ended) render();
      if (options.onMode) options.onMode(activeModes.slice());
      return true;
    }

    function recap() {
      clear(recapBox);
      recapBox.className = 'use-recap on';
      var head = el('div', 'use-recap-head');
      var unlockedCount = cuts.filter(function (c, i) { return unlocked[cutKey(c, i)]; }).length;
      head.appendChild(el('div', 'use-recap-title', '스토리 회고'));
      head.appendChild(el('div', 'use-recap-sub', unlockedCount + ' / ' + cuts.length + '컷 해금'));
      head.appendChild(el('div', 'use-spacer'));
      var closeBtn = el('button', 'use-btn', '닫기 ✕');
      closeBtn.setAttribute('type', 'button');
      closeBtn.addEventListener('click', function (ev) {
        if (ev && ev.stopPropagation) ev.stopPropagation();
        recapBox.className = 'use-recap';
      });
      head.appendChild(closeBtn);
      recapBox.appendChild(head);
      var grid = el('div', 'use-grid');
      var preview = el('div', 'use-preview');
      recapBox.appendChild(grid);
      recapBox.appendChild(preview);
      cuts.forEach(function (cut, i) {
        var isUnlocked = !!unlocked[cutKey(cut, i)];
        var card = el('button', 'use-card' + (isUnlocked ? '' : ' locked'));
        card.setAttribute('type', 'button');
        if (!isUnlocked) {
          card.appendChild(el('div', 'use-lock', '?'));
          card.appendChild(el('div', 'use-card-text', (i + 1) + '컷 · 잠김'));
        } else {
          var who = cut.who || null;
          var ch = characterOf(who);
          var cv = portraitCanvas('');
          cv.width = 240; cv.height = 168;
          cv.style.background = bgGradient(cut.bg || 'void');
          if (ch) drawPortrait(cv, ch, cut.emo || 'normal');
          card.appendChild(cv);
          card.appendChild(el('div', 'use-card-who', (i + 1) + '컷 · ' + (ch ? (cut.name || ch.name) : '나레이션')));
          card.appendChild(el('div', 'use-card-text', String(cut.text || '')));
          card.addEventListener('click', function (ev) {
            if (ev && ev.stopPropagation) ev.stopPropagation();
            clear(preview);
            grid.style.display = 'none';
            preview.className = 'use-preview on';
            var big = portraitCanvas('');
            big.width = 360; big.height = 440;
            big.style.background = bgGradient(cut.bg || 'void');
            big.style.borderRadius = '14px';
            if (ch) drawPortrait(big, ch, cut.emo || 'normal');
            preview.appendChild(big);
            preview.appendChild(el('div', 'use-preview-text',
              (ch ? (cut.name || ch.name) + ' — ' : '') + String(cut.text || '')));
            var back = el('button', 'use-btn', '← 목록으로');
            back.setAttribute('type', 'button');
            back.addEventListener('click', function (ev2) {
              if (ev2 && ev2.stopPropagation) ev2.stopPropagation();
              preview.className = 'use-preview';
              grid.style.display = '';
            });
            preview.appendChild(back);
          });
        }
        grid.appendChild(card);
      });
    }

    function onRootClick() { next(); }
    function onKey(ev) {
      if (!ev) return;
      if (ev.key === ' ' || ev.key === 'Enter' || ev.keyCode === 32 || ev.keyCode === 13) {
        if (ev.preventDefault) ev.preventDefault();
        next();
      }
    }
    root.addEventListener('click', onRootClick);
    root.addEventListener('keydown', onKey);
    skipBtn.addEventListener('click', function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      skip();
    });
    recapBtn.addEventListener('click', function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
      recap();
    });
    recapBox.addEventListener('click', function (ev) {
      if (ev && ev.stopPropagation) ev.stopPropagation();
    });

    buildLayers();

    var instance = {
      play: function (newCuts, opts) {
        cuts = Array.isArray(newCuts) ? newCuts : [];
        flags = {};
        ended = false; index = -1; choicePending = false;
        recapBox.className = 'use-recap';
        endBox.className = 'use-end';
        if (opts && (opts.mode || opts.modes)) setMode(opts.modes || opts.mode);
        else { activeModes = baseModes.slice(); buildLayers(); }
        if (!cuts.length) { counter.textContent = '0 / 0컷'; return instance; }
        showCut(0);
        return instance;
      },
      next: next,
      skip: skip,
      recap: recap,
      setMode: setMode,
      getMode: function () { return activeModes.slice(); },
      registerMode: function (id, def) { return registerMode(id, def); },
      state: function () {
        return {
          index: index, total: cuts.length, typing: typing, ended: ended,
          flags: flags, mode: activeModes.slice(), choicePending: choicePending,
          unlocked: cuts.filter(function (c, i) { return unlocked[cutKey(c, i)]; }).length
        };
      },
      destroy: function () {
        destroyed = true;
        stopTimer();
        root.removeEventListener('click', onRootClick);
        root.removeEventListener('keydown', onKey);
        for (var i = 0; i < layers.length; i++) {
          var def = modeRegistry[layers[i].id];
          if (def && def.destroy) { try { def.destroy(layers[i].view); } catch (e) { /* 무시 */ } }
        }
        layers = [];
        if (root.parentNode) root.parentNode.removeChild(root);
        if (lastInstance === instance) lastInstance = null;
      },
      root: root
    };
    lastInstance = instance;
    return instance;
  }

  var api = {
    version: VERSION,
    create: create,
    registerMode: registerMode,
    modes: listModes,
    play: function (cuts, opts) { return lastInstance ? lastInstance.play(cuts, opts) : null; },
    recap: function () { if (lastInstance) lastInstance.recap(); },
    setMode: function (m) { return lastInstance ? lastInstance.setMode(m) : false; },
    destroy: function () { if (lastInstance) lastInstance.destroy(); }
  };

  global.UltraStoryEngine = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : this);
