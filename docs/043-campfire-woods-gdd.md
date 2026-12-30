# 043 캠프파이어 우즈 V2 — GDD

## 개요
- 장르: 서바이벌 액션 RPG / 도끼 타이밍 스윙 + 통나무 벽 빌드 (v1 ULTRA 게임플레이·조작·도감·무한 야간·`?dev=1` DEV 패널·`__assetHooks`/`POINT_ASSET_SWAP` 계승·강화)
- 조작(v1 계승): 왼쪽 드래그 이동·오른쪽 탭 도끼(타이밍 녹색 2배)·🪵 벽 · 키보드 방향키/Space/B
- 구조(v1 계승): 계절 3종(봄 숲 · 여름 숲 · 겨울 숲) × 야간 3 · 유물 3택 성장 · 숲 친구·유물 도감 · 엔딩 후 무한 야간
- 파일: `games/043-campfire-woods-v2.html` (단일 오프라인, 외부 요청 0, v1 `043-campfire-woods-ultra.html` 보존·수정 없음)
- 저장 키: `point.043.campfire-woods.v2` — v2 데이터가 없으면 v1 키(`point.043.campfire-woods.v1`)에서 자동 이관(`__migratedFromV1` 표시)
- 화풍: 일러스트 동화 픽셀(잉크 테두리) × 반딧불·모닥불 글로우 / BGM: 어쿠스틱 포크 100 BPM (기타 스트럼·셰이커, v1 계승)

## V2 서사 (총 64컷)
모닥불은 숲과 인간의 오래된 약속. 서리여왕과의 백 년 오해를 푸는 것이 진엔딩의 핵심이며, 늑대·곰과의 동맹이 서사를 이끈다.

| 구간 | 컷 수 |
|---|---|
| 프롤로그 — 오래된 약속 | 10 |
| 봄 숲 진입 | 5 |
| 봄 돌파 — 곰 장로의 경고 | 5 |
| 여름 숲 진입 | 5 |
| 여름 돌파 — 겨울의 그림자 | 5 |
| 겨울 숲 진입 | 5 |
| 대면 — 서리여왕과 고목왕 | 8 |
| 엔딩 — 아홉 번째 아침 | 9 |
| 진엔딩 — 백 년의 오해 | 12 |

- 트리거: 첫 플레이 시 프롤로그+계절 진입, 계절 돌파 시 돌파 컷, 최종 야간 진입 시 대면 컷, 최종 클리어 시 엔딩(+조건 충족 시 진엔딩). 무한 야간에서는 서사가 재생되지 않는다.
- 진엔딩 조건: 도감 60% 이상 또는 유물 3개 이상 보유한 채 겨울 숲 최종 야간 클리어.
- 타자기 출력: 첫 탭에 대사 완성, 다음 탭에 다음 컷. 건너뛰기(⏭) 버튼, 컷 카운터, 화자 이름표·역할·감정 표기.
- 메뉴 📖 스토리(다음 미열람 구간 재생)·🎞️ 회고(구간별 그리드, 해금 구간만 다시 보기, 서사 진행 컷 수·진엔딩 달성 표시).
- 대사 중복 없음(게임 내 전수 검사).

### 등장인물 (초상화 7인 × 감정 7종)
- **이솔** — 목수 · 모닥불 지킴이 (머리 long, 액세서리 leaf)
- **단풍** — 말하는 여우 · 안내자 (머리 twin, 액세서리 leaf)
- **온기 할머니** — 첫 번째 지킴이 (머리 bun, 액세서리 scarf)
- **회랑** — 늑대 소년 (머리 spiky, 액세서리 earring)
- **바우** — 곰 장로 (머리 mohawk, 액세서리 chain)
- **서리여왕** — 겨울을 부르는 자 (머리 long, 액세서리 crown)
- **고목왕** — 숲의 왕 · 첫 번째 나무 (머리 hood, 액세서리 leaf)
- 감정 7종: 평온(neutral)·미소(smile)·분노(angry)·슬픔(sad)·놀람(surprised)·결의(determined)·고통(hurt)
- 전부 코드 드로잉(Canvas 2D), 외부 이미지 없음.

## V2 그래픽 — 일러스트 동화 픽셀(잉크 테두리) × 반딧불·모닥불 글로우
- 다층 패럴랙스 전경 파티클(테마별), 주인공 잔상 글로우, 피격 히트스톱(75ms 슬로모)+셰이크+플래시.
- 오프스크린 방사형 글로우 스프라이트 캐시 사용, 그림자 블러 미사용(0건), 비네트 캐시, DPR 최대 2(v1 resize 계승).
- 스토리 배경은 구역별 팔레트 다층 패럴랙스(원경 실루엣·중경·전경 파티클).

## 에셋
- `assets/code/043-campfire-woods-sprites.v2.js` — 단독 로드 가능. `window.GameSpritesV2`:
  `drawPortrait(c,x,y,w,h,charId,emotion,opts)`, `drawHero`, `drawMonster`, `drawBoss`,
  `drawBackground(c,w,h,zoneIndex,scroll,opts)`, `drawFX(c,kind,x,y,s,t,col)`.
  opts의 `tint`(오버레이 색)·`filter`(CSS 필터 문자열: none/neon/sepia/mono/halftone/ink 프리셋은 데모에서 제공) 지원.
  FX 종류: shockwave·burst·trail·sparkle·ring.
- `assets/demos/043-campfire-woods-v2-demo.html` — `../code/` 상대경로 라이브 데모.
  감정/캐릭터/배경 구역/필터·틴트 전환 버튼, 주인공·몬스터·보스·FX 동시 표시, 외부 요청 0.
- `assets/images/ultra-043-v2.webp` — 1280×720 WebP(quality 80, method 6), PIL 코드 드로잉 장면. PNG 없음.
- 게임 내장 `window.GameSpritesV2`, `window.__assetHooks.v2`(총 컷 수·캐릭터·감정·서사 해금 상태·진엔딩 조건), `window.__v2`도 제공.
- DEV: `?dev=1` 또는 🛠️ 패널(v1 계승) + V2 DEV(서사 해금·회고·진엔딩 조건) 버튼 추가.

## 검증
- `node --check`: 스프라이트 JS 및 게임/데모 내장 스크립트 문법 검사.
- 외부 URL 0건 검사(http/https 참조 없음), WebP 규격(1280×720) 확인, 대사 중복 전수 검사.
- DOM 스텁 스모크: v1→v2 이관, 프롤로그+진입 컷 재생·종료 후 플레이 복귀, 최종 클리어 시 엔딩+진엔딩 컷, 무한 모드 서사 없음, 회고 그리드, 렌더 오버레이 실행.
- 실제 폰 브라우저 플레이 테스트는 하지 않았다.

## 부록: v1 GDD (GitHub `docs/043-campfire-woods-gdd.md` 원문 보존)

# 043-campfire-woods 캠프파이어 우즈 — GDD 1페이지

## 5축 설정
- 장르: 서바이벌 액션 RPG (야영지 방어)
- 조작: 도끼 타이밍 스윙, 나무로 벽 짓기, 이동
- 스토리·루프: 3계절 × 3야간(3번째 밤 보스), 유물 3택 성장, 도감, 엔딩 후 무한 야간
- 화풍: 일러스트 동화 픽셀 (블록 픽셀, 잉크 테두리)
- BGM: 어쿠스틱 포크 100 BPM, 절차적 Web Audio

## 조작
도끼 타이밍 스윙, 나무로 벽 짓기, 이동

## 루프
3계절 × 3야간(3번째 밤 보스), 유물 3택 성장, 도감, 엔딩 후 무한 야간

## 파일 / 에셋
- 원본: `043-campfire-woods-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/043-campfire-woods-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/043-campfire-woods-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/043-campfire-woods-demo.html`
- localStorage 키: `point.043.campfire-woods.v1`

## 개선 포인트
1. 야간 1 클리어를 포함한 전체 진행을 실기로 재확인 (자동 접근 보조 추가 후 중간 점검만 함)
2. 벽·모닥불 밸런스 조정
3. 도끼 타이밍 PERFECT 판정 실기 확인

## v2.0 아이디어
- 계절별 나무 종류 확장과 채집 루프
- 야영지 수리·확장 메뉴
- 밤마다 바뀌는 숲 이벤트

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
