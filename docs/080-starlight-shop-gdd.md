# 080-starlight-shop 별빛 상점 V2 — GDD

- 장르: 상점 방어 액션 (원본 `080-starlight-shop-ultra.html` 기반 강화, 단일 오프라인 HTML, 외부 요청 0건)
- 저장 키: `point.080.starlight-shop.v2` (v1 키 `point.080.starlight-shop.v1`에서 자동 이관 시도, 스토리 감상 기록 `storySeen` 포함)
- 계승: 기존 게임플레이·조작·도감·성장·무한 모드·dev 패널·`__assetHooks` 전부 유지

## V2 서사

총 **58컷** / 12개 장면. 프롤로그 + 챕터 진입 + 보스 대면 + 격파 후 + 엔딩 + 진엔딩 구성, 대사 중복 없음.
타자기 출력(첫 탭 완성·다음 탭 다음 컷), 건너뛰기, 컷 카운터(장면/전체), 화자 이름표, 스토리 회고 그리드(해금 장면 다시 보기).
메뉴에서 「스토리 시작 / 스토리 회고」 접근. 챕터 첫 진입 시 진입 장면(최종 챕터는 보스 대면 포함)이 자동 재생되고,
구역 클리어 시 격파 후 장면, 최종 클리어 시 엔딩→진엔딩이 이어진다. 진엔딩은 최종 챕터 클리어 후 회고에서도 해금.

| 장면 | 종류 | 컷 | 해금 조건 |
|---|---|---|---|
| 프롤로그 · 자정에 열리는 상점 | 프롤로그 | 9 | 처음부터 |
| 작은곰 상권 · 첫 손님 | 챕터 진입 | 4 | 1번째 구역 도달 |
| 백조 상권 · 방패 손님 | 챕터 진입 | 4 | 2번째 구역 도달 |
| 오리온 상권 · 움직이는 혜성 | 챕터 진입 | 4 | 3번째 구역 도달 |
| 전갈 상권 · 복잡한 선반 | 챕터 진입 | 4 | 4번째 구역 도달 |
| 은하 중심가 · 황금 간판 | 챕터 진입 | 4 | 5번째 구역 도달 |
| 보스 대면 · 황금 간판 골디 | 보스 대면 | 6 | 5번째 구역 도달 |
| 격파 후 · 작은곰의 아침 | 격파 후 | 3 | 1번째 구역 클리어 |
| 격파 후 · 혜성의 편지 | 격파 후 | 3 | 3번째 구역 클리어 |
| 격파 후 · 오로라천 | 격파 후 | 3 | 4번째 구역 클리어 |
| 엔딩 · 가격표 없는 밤 | 엔딩 | 6 | 최종 클리어 |
| 진엔딩 · 공짜 별 하나 | 진엔딩 | 8 | 최종 클리어 |

## 초상화

코드 드로잉 초상화 **7인 × 감정 7종**(보통·미소·격노·경악·슬픔·결의·놀람). 인물별 머리 모양·의상·소품(왕관/귀/모자/후광 등)과 감정별 눈썹·눈·입·눈물·홍조·분노 마크를 절차 생성.

| 인물 | 역할 |
|---|---|
| 루미 | 별빛 상점 점장 |
| 포포 | 달토끼 조수 |
| 노아 | 혜성 배달부 |
| 미라 | 별지도 제작자 |
| 오로라 할머니 | 초대 점장 |
| 골디 | 황금 간판 |
| 먹구름 | 장부지기 |

## 그래픽 강화

- 별빛 수채 화풍 — 수채 번짐 성운 글로우, 반짝이는 별, 고리 행성, 상점 지붕 실루엣과 불 켜진 창, 차양 스트라이프
- 다층 패럴랙스 배경 3종(스토리 장면·데모), 게임 화면 위 텍스처/입자 오버레이 캔버스(포인터 통과)
- 잔상(포인터 궤적 글로우), 충격파 링(탭), 기존 히트스톱·셰이크·플래시 유지, 글로우 스프라이트 캐시
- shadowBlur 신규 사용 없음, DPR 상한 2 (게임·스토리·오버레이 캔버스 공통)

## 에셋 훅 / 스프라이트 API

- `assets/code/080-starlight-shop-sprites.v2.js`: 단독 로드 시 `window.GameSpritesV2` 노출
  - `drawPortrait(id|index, emotion, x, y, w, h, opts)` — 감정 영어 키/한국어 별칭
  - `drawHero(ctx,x,y,s,t,opts)`, `drawMonster(ctx,kind,x,y,s,t,opts)`, `drawBoss(ctx,x,y,s,t,opts)`
  - `drawBackground(ctx,w,h,variant,t,opts)`, `drawFX(ctx,kind,x,y,s,t,opts)` (shockwave/glow/trail/slash/sparkle)
  - `opts`: `{palette:0|1|2|object, tint:'#rrggbb', filter:'none'|'neon'|'sepia'|'mono'|'halftone'|'ink', alpha}`
- `assets/demos/080-starlight-shop-v2-demo.html`: 상대경로 `../code/080-starlight-shop-sprites.v2.js` 로드, 인물/감정/장면/배경/팔레트/필터/tint 전환 버튼
- `assets/images/ultra-080-v2.webp`: 1280×720 WebP quality 80 method 6 (PIL 코드 드로잉 키아트)
- 게임 내 `window.__assetHooks`(기존) + `window.__v2Story`(sections/totalCuts/play/openRecall/isUnlocked) 노출

## 검증 수치

- games/080-starlight-shop-v2.html: 133,888 bytes (원본 78,609 bytes)
- assets/code/080-starlight-shop-sprites.v2.js: 30,980 bytes
- assets/demos/080-starlight-shop-v2-demo.html: 4,489 bytes
- assets/images/ultra-080-v2.webp: 35,380 bytes
- 스토리 컷: 58컷 / 12장면, 대사 중복 0건
- 초상화: 7인 × 감정 7종 = 49종

## 부록 — V1 요약 (보존)

상점 방어 액션. 드래그 조준 새총 발사, A/D·조이스틱 수레 이동, 대시(Shift), 폭탄탄(K) 광역 폭발, 폭탄 상자 연쇄 폭발. 챕터 5개 상권, 도감 24종, 성장 선택, 무한 모드, dev 패널, __assetHooks 팔레트 교체, WebAudio 보사노바 신스 124BPM.
