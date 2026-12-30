# 081-twilight-siege 황혼의 대륙 V2 — GDD

- 장르: 공성 액션 RPG (원본 `081-twilight-siege-ultra.html` 기반 강화, 단일 오프라인 HTML, 외부 요청 0건)
- 저장 키: `point.081.twilight-siege.v2` (v1 키 `point.081.twilight-siege.v1`에서 자동 이관 시도, 스토리 감상 기록 `storySeen` 포함)
- 계승: 기존 게임플레이·조작·도감·성장·무한 모드·dev 패널·`__assetHooks` 전부 유지

## V2 서사

총 **55컷** / 10개 장면. 프롤로그 + 챕터 진입 + 보스 대면 + 격파 후 + 엔딩 + 진엔딩 구성, 대사 중복 없음.
타자기 출력(첫 탭 완성·다음 탭 다음 컷), 건너뛰기, 컷 카운터(장면/전체), 화자 이름표, 스토리 회고 그리드(해금 장면 다시 보기).
메뉴에서 「스토리 시작 / 스토리 회고」 접근. 챕터 첫 진입 시 진입 장면(최종 챕터는 보스 대면 포함)이 자동 재생되고,
구역 클리어 시 격파 후 장면, 최종 클리어 시 엔딩→진엔딩이 이어진다. 진엔딩은 최종 챕터 클리어 후 회고에서도 해금.

| 장면 | 종류 | 컷 | 해금 조건 |
|---|---|---|---|
| 프롤로그 · 해가 멈춘 대륙 | 프롤로그 | 8 | 처음부터 |
| 노을 변경 성채 · 첫 진격 | 챕터 진입 | 5 | 1번째 구역 도달 |
| 황혼 평원 진지 · 레인 밀기 | 챕터 진입 | 5 | 3번째 구역 도달 |
| 왕도 외벽 · 마지막 성문 | 챕터 진입 | 5 | 5번째 구역 도달 |
| 보스 대면 · 가고일의 수호자 | 보스 대면 | 4 | 3번째 구역 도달 |
| 보스 대면 · 황혼의 대공 카이저 | 보스 대면 | 6 | 6번째 구역 도달 |
| 격파 후 · 붉은 협곡의 바람 | 격파 후 | 4 | 2번째 구역 클리어 |
| 격파 후 · 검은 종탑의 고백 | 격파 후 | 4 | 4번째 구역 클리어 |
| 엔딩 · 해가 지는 대륙 | 엔딩 | 6 | 최종 클리어 |
| 진엔딩 · 첫 번째 아침 | 진엔딩 | 8 | 최종 클리어 |

## 초상화

코드 드로잉 초상화 **7인 × 감정 7종**(보통·미소·격노·경악·슬픔·결의·놀람). 인물별 머리 모양·의상·소품(왕관/귀/모자/후광 등)과 감정별 눈썹·눈·입·눈물·홍조·분노 마크를 절차 생성.

| 인물 | 역할 |
|---|---|
| 리안 | 여명 기사 |
| 세린 | 황혼 궁수 |
| 유나 | 룬 마법사 |
| 브람 | 공성 망치병 |
| 헬가 | 방패 성기사 |
| 노엘 | 종탑지기 |
| 카이저 | 황혼의 대공 |

## 그래픽 강화

- 황혼 목판화 화풍 — 방사 햇살과 가로줄 태양, 두 겹 요새 실루엣, 목판 해칭 텍스처
- 다층 패럴랙스 배경 3종(스토리 장면·데모), 게임 화면 위 텍스처/입자 오버레이 캔버스(포인터 통과)
- 잔상(포인터 궤적 글로우), 충격파 링(탭), 기존 히트스톱·셰이크·플래시 유지, 글로우 스프라이트 캐시
- shadowBlur 신규 사용 없음, DPR 상한 2 (게임·스토리·오버레이 캔버스 공통)

## 에셋 훅 / 스프라이트 API

- `assets/code/081-twilight-siege-sprites.v2.js`: 단독 로드 시 `window.GameSpritesV2` 노출
  - `drawPortrait(id|index, emotion, x, y, w, h, opts)` — 감정 영어 키/한국어 별칭
  - `drawHero(ctx,x,y,s,t,opts)`, `drawMonster(ctx,kind,x,y,s,t,opts)`, `drawBoss(ctx,x,y,s,t,opts)`
  - `drawBackground(ctx,w,h,variant,t,opts)`, `drawFX(ctx,kind,x,y,s,t,opts)` (shockwave/glow/trail/slash/sparkle)
  - `opts`: `{palette:0|1|2|object, tint:'#rrggbb', filter:'none'|'neon'|'sepia'|'mono'|'halftone'|'ink', alpha}`
- `assets/demos/081-twilight-siege-v2-demo.html`: 상대경로 `../code/081-twilight-siege-sprites.v2.js` 로드, 인물/감정/장면/배경/팔레트/필터/tint 전환 버튼
- `assets/images/ultra-081-v2.webp`: 1280×720 WebP quality 80 method 6 (PIL 코드 드로잉 키아트)
- 게임 내 `window.__assetHooks`(기존) + `window.__v2Story`(sections/totalCuts/play/openRecall/isUnlocked) 노출

## 검증 수치

- games/081-twilight-siege-v2.html: 155,444 bytes (원본 101,039 bytes)
- assets/code/081-twilight-siege-sprites.v2.js: 30,957 bytes
- assets/demos/081-twilight-siege-v2-demo.html: 4,488 bytes
- assets/images/ultra-081-v2.webp: 40,274 bytes
- 스토리 컷: 55컷 / 10장면, 대사 중복 0건
- 초상화: 7인 × 감정 7종 = 49종

## 부록 — V1 요약 (보존)

공성 액션 RPG. WASD/조이스틱 이동, A 검격, B 황혼의 뿔피리 타이밍 바(PERFECT 시 투석기 일제사격·아군 광폭), C 기사 소환(마나 45), 아군과 레인 밀어 성문 파괴. 챕터 6개, 도감 10종·성장 3종, 엔딩 후 무한 모드, dev 패널, __assetHooks(accent/hero/boss), WebAudio 타이코 메탈 152BPM.
