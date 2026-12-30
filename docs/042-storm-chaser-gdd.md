# 042 스톰 체이서 V2 — GDD

## 개요
- 장르: 서바이벌 레이싱 / 틸트 스티어·부스트 (v1 ULTRA 게임플레이·조작·도감·무한 폭풍·`?dev=1` DEV 패널·`__assetHooks`/`POINT_ASSET_SWAP` 계승·강화)
- 조작(v1 계승): 터치 좌우 드래그 조향·누르고 있기 부스트 · 키보드 ←→ 조향, Space 부스트
- 구조(v1 계승): 구역 3종(끝없는 평원 · 폭풍 해안 · 번개 산맥) × 구간 2 · 유물 3택 성장 · 재해·유물 도감 · 엔딩 후 무한 폭풍
- 파일: `games/042-storm-chaser-v2.html` (단일 오프라인, 외부 요청 0, v1 `042-storm-chaser-ultra.html` 보존·수정 없음)
- 저장 키: `point.042.storm-chaser.v2` — v2 데이터가 없으면 v1 키(`point.042.storm-chaser.v1`)에서 자동 이관(`__migratedFromV1` 표시)
- 화풍: 폭풍 유화(붓터치·번개 빛) × 기억의 빛줄기 / BGM: 드럼앤베이스 174 BPM (절차적 Web Audio, v1 계승)

## V2 서사 (총 64컷)
기억 코인(잔해 코인)을 모을수록 실종된 어머니의 기억 파편이 열리는 서사. 웨더코의 인공 폭풍 사업과 폭풍의 눈 보르텍스의 망각 코어가 핵심 갈등.

| 구간 | 컷 수 |
|---|---|
| 프롤로그 — 망각 폭풍의 아침 | 10 |
| 끝없는 평원 진입 | 5 |
| 평원 돌파 — 등대의 신호 | 5 |
| 폭풍 해안 진입 | 5 |
| 해안 돌파 — 산맥의 목소리 | 5 |
| 번개 산맥 진입 | 5 |
| 대면 — 폭풍을 파는 자 | 8 |
| 엔딩 — 걷히는 구름 | 9 |
| 진엔딩 — 눈 속의 핸들 | 12 |

- 트리거: 첫 플레이 시 프롤로그+구역 진입, 구역 돌파 시 돌파 컷, 최종 구간 진입 시 대면 컷, 최종 클리어 시 엔딩(+조건 충족 시 진엔딩). 무한 폭풍에서는 서사가 재생되지 않는다.
- 진엔딩 조건: 도감 60% 이상 또는 유물 3개 이상 보유한 채 최종 구간 돌파.
- 타자기 출력: 첫 탭에 대사 완성, 다음 탭에 다음 컷. 건너뛰기(⏭) 버튼, 컷 카운터, 화자 이름표·역할·감정 표기.
- 메뉴 📖 스토리(다음 미열람 구간 재생)·🎞️ 회고(구간별 그리드, 해금 구간만 다시 보기, 서사 진행 컷 수·진엔딩 달성 표시).
- 대사 중복 없음(게임 내 전수 검사).

### 등장인물 (초상화 7인 × 감정 7종)
- **서윤하** — 스톰 체이서 · 주인공 (머리 spiky, 액세서리 goggles)
- **한결** — 기상학자 · 항법사 (머리 slick, 액세서리 glasses)
- **마루** — 정비사 · 동료 (머리 cap, 액세서리 scarf)
- **카이** — 라이벌 레이서 (머리 mohawk, 액세서리 earring)
- **백노을** — 해안 등대지기 (머리 bun, 액세서리 chain)
- **차민규** — 웨더코 대표 · 폭풍을 파는 자 (머리 slick, 액세서리 glasses)
- **보르텍스** — 폭풍의 눈 · 기억을 먹는 자 (머리 long, 액세서리 crown)
- 감정 7종: 평온(neutral)·미소(smile)·분노(angry)·슬픔(sad)·놀람(surprised)·결의(determined)·고통(hurt)
- 전부 코드 드로잉(Canvas 2D), 외부 이미지 없음.

## V2 그래픽 — 폭풍 유화(붓터치·번개 빛) × 기억의 빛줄기
- 다층 패럴랙스 전경 파티클(테마별), 주인공 잔상 글로우, 피격 히트스톱(75ms 슬로모)+셰이크+플래시.
- 오프스크린 방사형 글로우 스프라이트 캐시 사용, 그림자 블러 미사용(0건), 비네트 캐시, DPR 최대 2(v1 resize 계승).
- 스토리 배경은 구역별 팔레트 다층 패럴랙스(원경 실루엣·중경·전경 파티클).

## 에셋
- `assets/code/042-storm-chaser-sprites.v2.js` — 단독 로드 가능. `window.GameSpritesV2`:
  `drawPortrait(c,x,y,w,h,charId,emotion,opts)`, `drawHero`, `drawMonster`, `drawBoss`,
  `drawBackground(c,w,h,zoneIndex,scroll,opts)`, `drawFX(c,kind,x,y,s,t,col)`.
  opts의 `tint`(오버레이 색)·`filter`(CSS 필터 문자열: none/neon/sepia/mono/halftone/ink 프리셋은 데모에서 제공) 지원.
  FX 종류: shockwave·burst·trail·sparkle·ring.
- `assets/demos/042-storm-chaser-v2-demo.html` — `../code/` 상대경로 라이브 데모.
  감정/캐릭터/배경 구역/필터·틴트 전환 버튼, 주인공·몬스터·보스·FX 동시 표시, 외부 요청 0.
- `assets/images/ultra-042-v2.webp` — 1280×720 WebP(quality 80, method 6), PIL 코드 드로잉 장면. PNG 없음.
- 게임 내장 `window.GameSpritesV2`, `window.__assetHooks.v2`(총 컷 수·캐릭터·감정·서사 해금 상태·진엔딩 조건), `window.__v2`도 제공.
- DEV: `?dev=1` 또는 🛠️ 패널(v1 계승) + V2 DEV(서사 해금·회고·진엔딩 조건) 버튼 추가.

## 검증
- `node --check`: 스프라이트 JS 및 게임/데모 내장 스크립트 문법 검사.
- 외부 URL 0건 검사(http/https 참조 없음), WebP 규격(1280×720) 확인, 대사 중복 전수 검사.
- DOM 스텁 스모크: v1→v2 이관, 프롤로그+진입 컷 재생·종료 후 플레이 복귀, 최종 클리어 시 엔딩+진엔딩 컷, 무한 모드 서사 없음, 회고 그리드, 렌더 오버레이 실행.
- 실제 폰 브라우저 플레이 테스트는 하지 않았다.

## 부록: v1 GDD (GitHub `docs/042-storm-chaser-gdd.md` 원문 보존)

# 042-storm-chaser 스톰 체이서 — GDD 1페이지

## 5축 설정
- 장르: 서바이벌 레이싱 (폭풍 피하기)
- 조작: 틸트/드래그 조향, 누르고 있기 부스트
- 스토리·루프: 3구역(평원·해안·산맥) × 2구간, 차량 유물 3택 성장, 도감, 엔딩 후 무한 폭풍
- 화풍: 폭풍 유화 (붓터치 브러시 효과)
- BGM: 드럼앤베이스 174 BPM, 절차적 Web Audio

## 조작
틸트/드래그 조향, 누르고 있기 부스트

## 루프
3구역(평원·해안·산맥) × 2구간, 차량 유물 3택 성장, 도감, 엔딩 후 무한 폭풍

## 파일 / 에셋
- 원본: `042-storm-chaser-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/042-storm-chaser-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/042-storm-chaser-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/042-storm-chaser-demo.html`
- localStorage 키: `point.042.storm-chaser.v1`

## 개선 포인트
1. 구간 난이도 곡선 재조정
2. 부스트 게이지 밸런스 확인
3. 실기 터치 조향 감도 튜닝

## v2.0 아이디어
- 차량 외형 업그레이드 시각 반영
- 폭풍 강도에 따른 날씨 전환 연출
- 구간별 보스 번개 폭풍

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
