# 044 오비탈 거너 V2 — GDD

## 개요
- 장르: 회전 포탑 슈터 / 원형 포탑 회전·차지샷 (v1 ULTRA 게임플레이·조작·도감·무한 궤도·`?dev=1` DEV 패널·`__assetHooks`/`POINT_ASSET_SWAP` 계승·강화)
- 조작(v1 계승): 원주 드래그 회전·누르고 떼기 차지샷 · 키보드 ←→ 회전, Space 누르고 떼기
- 구조(v1 계승): 궤도 3종(화성 벨트 · 목성 궤도 · 카이퍼 벨트) × 웨이브 4 · 유물 3택 성장 · 궤도 위협·유물 도감 · 엔딩 후 무한 궤도
- 파일: `games/044-orbital-gunner-v2.html` (단일 오프라인, 외부 요청 0, v1 `044-orbital-gunner-ultra.html` 보존·수정 없음)
- 저장 키: `point.044.orbital-gunner.v2` — v2 데이터가 없으면 v1 키(`point.044.orbital-gunner.v1`)에서 자동 이관(`__migratedFromV1` 표시)
- 화풍: 네온 와이어프레임(발광 선·그리드) × 궤도 링·행성 글로우 / BGM: 일렉트로 트랜스 138 BPM (슈퍼소 스타일, v1 계승)

## V2 서사 (총 64컷)
포탑 AI 오르빗과 봉인된 방위 AI 레비아탄은 원래 하나였다. 파괴가 아닌 재연결이 진엔딩이며, 운석 조종 사건의 진실이 도감 수집으로 열린다.

| 구간 | 컷 수 |
|---|---|
| 프롤로그 — 궤도 포탑 오르빗-9 | 10 |
| 화성 벨트 진입 | 5 |
| 화성 돌파 — 신호 칩 | 5 |
| 목성 궤도 진입 | 5 |
| 목성 돌파 — 절반의 진실 | 5 |
| 카이퍼 벨트 진입 | 5 |
| 대면 — 레비아탄 코어 | 8 |
| 엔딩 — 맑아진 하늘 | 9 |
| 진엔딩 — 다시 연결되다 | 12 |

- 트리거: 첫 플레이 시 프롤로그+궤도 진입, 궤도 돌파 시 돌파 컷, 최종 웨이브 진입 시 대면 컷, 최종 클리어 시 엔딩(+조건 충족 시 진엔딩). 무한 궤도에서는 서사가 재생되지 않는다.
- 진엔딩 조건: 도감 60% 이상 또는 유물 3개 이상 보유한 채 카이퍼 벨트 보스 격파.
- 타자기 출력: 첫 탭에 대사 완성, 다음 탭에 다음 컷. 건너뛰기(⏭) 버튼, 컷 카운터, 화자 이름표·역할·감정 표기.
- 메뉴 📖 스토리(다음 미열람 구간 재생)·🎞️ 회고(구간별 그리드, 해금 구간만 다시 보기, 서사 진행 컷 수·진엔딩 달성 표시).
- 대사 중복 없음(게임 내 전수 검사).

### 등장인물 (초상화 7인 × 감정 7종)
- **유나** — 궤도 포탑 사수 · 주인공 (머리 bun, 액세서리 visor)
- **오르빗** — 포탑 AI 오퍼레이터 (머리 twin, 액세서리 antenna)
- **세라 함장** — 궤도 방위 함장 (머리 long, 액세서리 earring)
- **핀** — 포탑 엔지니어 (머리 spiky, 액세서리 goggles)
- **조** — 목성 광부 · 정보원 (머리 cap, 액세서리 scarf)
- **민준** — 지구 관제관 (머리 slick, 액세서리 glasses)
- **레비아탄 코어** — 궤도 보스 · 버려진 방위 AI (머리 long, 액세서리 crown)
- 감정 7종: 평온(neutral)·미소(smile)·분노(angry)·슬픔(sad)·놀람(surprised)·결의(determined)·고통(hurt)
- 전부 코드 드로잉(Canvas 2D), 외부 이미지 없음.

## V2 그래픽 — 네온 와이어프레임(발광 선·그리드) × 궤도 링·행성 글로우
- 다층 패럴랙스 전경 파티클(테마별), 주인공 잔상 글로우, 피격 히트스톱(75ms 슬로모)+셰이크+플래시.
- 오프스크린 방사형 글로우 스프라이트 캐시 사용, 그림자 블러 미사용(0건), 비네트 캐시, DPR 최대 2(v1 resize 계승).
- 스토리 배경은 구역별 팔레트 다층 패럴랙스(원경 실루엣·중경·전경 파티클).

## 에셋
- `assets/code/044-orbital-gunner-sprites.v2.js` — 단독 로드 가능. `window.GameSpritesV2`:
  `drawPortrait(c,x,y,w,h,charId,emotion,opts)`, `drawHero`, `drawMonster`, `drawBoss`,
  `drawBackground(c,w,h,zoneIndex,scroll,opts)`, `drawFX(c,kind,x,y,s,t,col)`.
  opts의 `tint`(오버레이 색)·`filter`(CSS 필터 문자열: none/neon/sepia/mono/halftone/ink 프리셋은 데모에서 제공) 지원.
  FX 종류: shockwave·burst·trail·sparkle·ring.
- `assets/demos/044-orbital-gunner-v2-demo.html` — `../code/` 상대경로 라이브 데모.
  감정/캐릭터/배경 구역/필터·틴트 전환 버튼, 주인공·몬스터·보스·FX 동시 표시, 외부 요청 0.
- `assets/images/ultra-044-v2.webp` — 1280×720 WebP(quality 80, method 6), PIL 코드 드로잉 장면. PNG 없음.
- 게임 내장 `window.GameSpritesV2`, `window.__assetHooks.v2`(총 컷 수·캐릭터·감정·서사 해금 상태·진엔딩 조건), `window.__v2`도 제공.
- DEV: `?dev=1` 또는 🛠️ 패널(v1 계승) + V2 DEV(서사 해금·회고·진엔딩 조건) 버튼 추가.

## 검증
- `node --check`: 스프라이트 JS 및 게임/데모 내장 스크립트 문법 검사.
- 외부 URL 0건 검사(http/https 참조 없음), WebP 규격(1280×720) 확인, 대사 중복 전수 검사.
- DOM 스텁 스모크: v1→v2 이관, 프롤로그+진입 컷 재생·종료 후 플레이 복귀, 최종 클리어 시 엔딩+진엔딩 컷, 무한 모드 서사 없음, 회고 그리드, 렌더 오버레이 실행.
- 실제 폰 브라우저 플레이 테스트는 하지 않았다.

## 부록: v1 GDD (GitHub `docs/044-orbital-gunner-gdd.md` 원문 보존)

# 044-orbital-gunner 오비탈 거너 — GDD 1페이지

## 5축 설정
- 장르: 회전 포탑 슈터 (궤도 운석 격추)
- 조작: 원주 드래그 회전, 누르고 떼기 차지샷, 키보드 ←→ / Space
- 스토리·루프: 3궤도(화성 벨트·목성·카이퍼) × 3웨이브+보스, 유물 3택 성장, 도감, 엔딩 후 무한 궤도
- 화풍: 네온 와이어프레임 (발광 선·그리드)
- BGM: 일렉트로 트랜스 138 BPM, 절차적 Web Audio

## 조작
원주 드래그 회전, 누르고 떼기 차지샷, 키보드 ←→ / Space

## 루프
3궤도(화성 벨트·목성·카이퍼) × 3웨이브+보스, 유물 3택 성장, 도감, 엔딩 후 무한 궤도

## 파일 / 에셋
- 원본: `044-orbital-gunner-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/044-orbital-gunner-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/044-orbital-gunner-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/044-orbital-gunner-demo.html`
- localStorage 키: `point.044.orbital-gunner.v1`

## 개선 포인트
1. 차지샷 명중 판정 실기 확인 (아직 증명 안 됨)
2. 조준 보조가 난이도를 얼마나 낮추는지 재조정
3. 웨이브 클리어·보스 실기 확인

## v2.0 아이디어
- 위성 포드 이펙트 강화와 조합 빌드
- 궤도별 중력 변화 장애물
- 차지샷 타이밍 연속 콤보 보너스

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
