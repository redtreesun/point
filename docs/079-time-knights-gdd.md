# 079-time-knights 시간의 기사단 V2 — GDD

- 장르: 패리 액션 RPG (원본 `079-time-knights-ultra.html` 기반 강화, 단일 오프라인 HTML, 외부 요청 0건)
- 저장 키: `point.079.time-knights.v2` (v1 키 `point.079.time-knights.v1`에서 자동 이관 시도, 스토리 감상 기록 `storySeen` 포함)
- 계승: 기존 게임플레이·조작·도감·성장·무한 모드·dev 패널·`__assetHooks` 전부 유지

## V2 서사

총 **55컷** / 10개 장면. 프롤로그 + 챕터 진입 + 보스 대면 + 격파 후 + 엔딩 + 진엔딩 구성, 대사 중복 없음.
타자기 출력(첫 탭 완성·다음 탭 다음 컷), 건너뛰기, 컷 카운터(장면/전체), 화자 이름표, 스토리 회고 그리드(해금 장면 다시 보기).
메뉴에서 「스토리 시작 / 스토리 회고」 접근. 챕터 첫 진입 시 진입 장면(최종 챕터는 보스 대면 포함)이 자동 재생되고,
구역 클리어 시 격파 후 장면, 최종 클리어 시 엔딩→진엔딩이 이어진다. 진엔딩은 최종 챕터 클리어 후 회고에서도 해금.

| 장면 | 종류 | 컷 | 해금 조건 |
|---|---|---|---|
| 프롤로그 · 멈춘 종소리 | 프롤로그 | 8 | 처음부터 |
| 과거 편 · 성문 앞의 맹세 | 챕터 진입 | 5 | 1번째 구역 도달 |
| 현재 편 · 왕도의 균열 | 챕터 진입 | 5 | 4번째 구역 도달 |
| 미래 편 · 네온성의 새벽 | 챕터 진입 | 5 | 7번째 구역 도달 |
| 보스 대면 · 용기사 무사시 | 보스 대면 | 4 | 3번째 구역 도달 |
| 보스 대면 · 시간핵 오리온 | 보스 대면 | 6 | 9번째 구역 도달 |
| 격파 후 · 비늘 아래의 맹세 | 격파 후 | 4 | 3번째 구역 클리어 |
| 격파 후 · 왕도의 아침 | 격파 후 | 4 | 6번째 구역 클리어 |
| 엔딩 · 열세 번째 종소리 | 엔딩 | 6 | 최종 클리어 |
| 진엔딩 · 모래시계의 주인 | 진엔딩 | 8 | 최종 클리어 |

## 초상화

코드 드로잉 초상화 **7인 × 감정 7종**(보통·미소·격노·경악·슬픔·결의·놀람). 인물별 머리 모양·의상·소품(왕관/귀/모자/후광 등)과 감정별 눈썹·눈·입·눈물·홍조·분노 마크를 절차 생성.

| 인물 | 역할 |
|---|---|
| 아서 | 시간의 기사 |
| 잔 | 깃발 기사 |
| 무사시 | 쌍검 기사 |
| 아이리스 | 균열의 사자 |
| 카이 | 시간도둑 |
| 세라 | 기록자 |
| 오리온 | 종말검 |

## 그래픽 강화

- 시계·스테인드글라스 화풍 — 거대 시계 문자판, 방사형 스테인드글라스, 아치 열주 패럴랙스, 떠다니는 톱니
- 다층 패럴랙스 배경 3종(스토리 장면·데모), 게임 화면 위 텍스처/입자 오버레이 캔버스(포인터 통과)
- 잔상(포인터 궤적 글로우), 충격파 링(탭), 기존 히트스톱·셰이크·플래시 유지, 글로우 스프라이트 캐시
- shadowBlur 신규 사용 없음, DPR 상한 2 (게임·스토리·오버레이 캔버스 공통)

## 에셋 훅 / 스프라이트 API

- `assets/code/079-time-knights-sprites.v2.js`: 단독 로드 시 `window.GameSpritesV2` 노출
  - `drawPortrait(id|index, emotion, x, y, w, h, opts)` — 감정 영어 키/한국어 별칭
  - `drawHero(ctx,x,y,s,t,opts)`, `drawMonster(ctx,kind,x,y,s,t,opts)`, `drawBoss(ctx,x,y,s,t,opts)`
  - `drawBackground(ctx,w,h,variant,t,opts)`, `drawFX(ctx,kind,x,y,s,t,opts)` (shockwave/glow/trail/slash/sparkle)
  - `opts`: `{palette:0|1|2|object, tint:'#rrggbb', filter:'none'|'neon'|'sepia'|'mono'|'halftone'|'ink', alpha}`
- `assets/demos/079-time-knights-v2-demo.html`: 상대경로 `../code/079-time-knights-sprites.v2.js` 로드, 인물/감정/장면/배경/팔레트/필터/tint 전환 버튼
- `assets/images/ultra-079-v2.webp`: 1280×720 WebP quality 80 method 6 (PIL 코드 드로잉 키아트)
- 게임 내 `window.__assetHooks`(기존) + `window.__v2Story`(sections/totalCuts/play/openRecall/isUnlocked) 노출

## 검증 수치

- games/079-time-knights-v2.html: 134,519 bytes (원본 79,723 bytes)
- assets/code/079-time-knights-sprites.v2.js: 30,948 bytes
- assets/demos/079-time-knights-v2-demo.html: 4,491 bytes
- assets/images/ultra-079-v2.webp: 48,458 bytes
- 스토리 컷: 55컷 / 10장면, 대사 중복 0건
- 초상화: 7인 × 감정 7종 = 49종

## 부록 — V1 요약 (보존)

패리 액션 RPG. WASD/조이스틱 이동, 패리(J/Space)로 적 예고(!)를 받아쳐 반격·투사체 반사, 시대교체(K) 성검→시간창→레이저, 공격(L). 챕터 9개(과거/현재/미래 각 3), 도감 18종, 성장 선택, 무한 모드, dev 패널(무적·속도·재화·전체 해금·즉시 클리어·보스 소환), __assetHooks 팔레트 교체, WebAudio 오케스트라 록 145BPM.
