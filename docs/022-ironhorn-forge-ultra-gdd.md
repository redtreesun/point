# [022] 쇠뿔 대장간: 리듬 단조 격투 ULTRA v2.0 — 게임 기획서 (GDD)

> **망치 단조 타이밍 × 제련 명검 실전 요괴 격파 액션 RPG · ULTRA v2.0**
> 부제 **「꺼져 가는 불의 일지」** · 단독 HTML(외부 요청 0) · Canvas 2D · Web Audio 프로시저럴
> v1.0 원본 `games/022-ironhorn-forge-ultra.html`(+`assets/code/ironhorn-forge-sprites.js`·`assets/images/ultra-022.webp`)은 **무수정 보존**. v2.0은 `games/022-ironhorn-forge-v2.html` 신규 파일 · 저장 키 `ironhornForgeUltra_v2`(v1 키 자동 이관).

---

## 1. v2.0 한 줄 소개

화산 아래 쇠뿔 대장간의 **네 불이 꺼져 간다**. 견습 대장장 **불이**는 스승 **쇠할매**가 건넨 대장장 일지(「불의 일지」)를 들고, 대장장 도깨비 보스 4종(**깜부기·뿔대감·이글·쇠별왕**)이 지키는 **4개 화산 대장간**(마을 흙가마 → 쇠뿔 석굴 → 용암 폭포 → 천상 불꽃 제단)의 불씨를 되찾는다. 무한 불꽃 대장간 첫 돌파로 **진엔딩 「꺼지지 않는 불의 일지」**에 닿는다.

**이질적 연출**: 조선 수묵 붓터치(먹 번짐·엉킨 붓 원·인주 도장) × **암전 시네마 컷인/대장장 일지** — 시퀀스 시작마다 레터박스·필름 구멍·한자 도장 넘버·붓 스트로크·일지 한 줄이 담긴 **암전 시네마 카드**, 전투 중에는 검은 띠 + 인주 도장 + 큰 한자(火·劍·防·一·怒·破)가 찍히는 **컷인 밴드**, 스토리 상단에는 **대장장 일지 한 줄 스트립**.

## 2. v2.0에서 달라진 것 (v1.0 → v2.0)

| 영역 | v1.0 | **v2.0 ULTRA** |
|---|---|---|
| 서사 | 10키 **22컷** | **10시퀀스 66컷** (프롤로그 8 · 1대장간 6/6 · 2대장간 6/6 · 3대장간 6/6 · 4대장간 7/8 · **진엔딩 7**) |
| 초상화 | 6인 · 표정 고정 | **7인(불이·쇠할매·깜부기·뿔대감·이글·쇠별왕·불의 일지) × 감정 8종**(평온·미소·해학·격노·경악·슬픔·결의·눈물) — 메달리온 + 수묵 붓 원 + 인주 도장 |
| 스토리 연출 | 한 줄 출력 · 정적 배경 | **암전 시네마 시퀀스 카드**(레터박스·필름 구멍·한자 도장 넘버·붓 스트로크·일지 한 줄, 1.25s·탭 스킵) · **타자기 38자/s** · 첫 탭 즉시 완성 · 다음 탭 다음 컷 · **시퀀스/컷 카운터** · 감정 배지 · **대장장 일지 스트립** · **이야기 회고 그리드 10카드**(해금·재생) · **스토리 배경 10종**(대장장 일지 페이지 포함) |
| 엔딩 | 엔딩 1종 + 무한 | 엔딩 + **진엔딩 「꺼지지 않는 불의 일지」**(무한 불꽃 대장간 첫 돌파 → trueEnd 스토리 → 진엔딩 카드) |
| 배경 | 4개 대장간 단일 베이크 + 불티 | **오프스크린 베이크 + 패럴랙스 레이어 + v2 동적 레이어** — 흙가마 굴뚝 연기·등롱 불빛 / 석굴 매달린 사슬·서리 / 용암 상승 열기·용암 광채 / 천상 구름바다·별똥별 + 불티·가산 글로우 캐시(shadowBlur 0) |
| 단조 손맛 | 배너·파티클 | + **만화 임팩트 프레임**(집중선·별 폭발·먹 튀김·충격파 링) · **암전 시네마 컷인**(FORGE PERFECT! / 전설 명검! / PERFECT GUARD! / QUAKE SLASH!! / PHASE 격노! / 격파!!) · **불티 파편**(회전·속도 꼬리·가산 하이라이트, `FX.shards`) |
| 가드 | 링·파티클 | + **가드 플래시**(방패 호 3겹·백색 섬광·교차 불티 8, `drawGuardFlash`) |
| 참격 | v1 호 | + **수묵 먹 참격**(붓 호 + 먹 튀김 잔상, `drawSlashInk`) |
| 필터 | 없음 | **팔레트/필터 6종 실시간**(none·ink·sepia·ember·frost·night) — 게임 DEV 패널·`F` 키·에셋 데모 |
| 코드 에셋 | `ironhorn-forge-sprites.js` | **`ironhorn-forge-sprites.v2.js`**(초상화·배경·스토리 배경·시네마 카드·FX·진엔딩·필터 독립 모듈) + **`ironhorn-forge-v2-demo.html`**(7탭 라이브 쇼케이스) |

## 3. v2.0 코어 루프 (v1 계승 + 진엔딩 추가)

```
타이틀(📓 이야기 회고 · 👑 진엔딩) → 프롤로그 8컷(암전 시네마 카드)
 → 🔨 대장간 마당(대장간 / 강화 / 병기 / 도깨비)
   → 제1 대장간 진입 6컷 → FORGE·BLADE TEST → 클리어 6컷
   → 제2 대장간 6컷 → 전투 → 클리어 6컷
   → 제3 대장간 6컷 → 전투 → 클리어 6컷
   → 제4 대장간 7컷 → 전투(쇠별왕) → 클리어 8컷 → 엔딩
   → ♾️ 무한 불꽃 대장간(4개 대장간 순환·회차마다 강화)
        └ 첫 돌파 → 진엔딩 7컷 → 📓 진엔딩 카드(꺼지지 않는 불의 일지)
```

## 4. 서사 — 「꺼져 가는 불의 일지」 (10시퀀스 66컷)

| # | key | act | 컷 | 카드(한자 도장) | 일지 |
|---|---|---|---|---|---|
| 1 | `prologue` | 프롤로그 · 꺼져 가는 불 | 8 | 序 · 꺼져 가는 불 (火) | 제1일 — 네 대장간의 망치 소리가 들리지 않았다 |
| 2 | `t0in` | 제1 대장간 · 마을 흙가마 | 6 | 一 · 마을 흙가마 (窯) | 제2일 — 아궁이의 불똥 하나가 작아졌다 |
| 3 | `t0out` | 제1 대장간 클리어 · 깜부기의 불씨 | 6 | 一 · 깜부기의 불씨 (燼) | 제3일 — 숯검댕이 속에 불씨가 있었다 |
| 4 | `t1in` | 제2 대장간 · 쇠뿔 석굴 | 6 | 二 · 쇠뿔 석굴 (角) | 제4일 — 석굴의 풀무가 깊은 숨을 쉰다 |
| 5 | `t1out` | 제2 대장간 클리어 · 부러진 뿔 | 6 | 二 · 부러진 뿔 (風) | 제5일 — 뿔은 풀무의 입구였다 |
| 6 | `t2in` | 제3 대장간 · 용암 폭포 | 6 | 三 · 용암 폭포 (炎) | 제6일 — 불티가 눈을 따라오지 못한다 |
| 7 | `t2out` | 제3 대장간 클리어 · 식어 가는 불괴 | 6 | 三 · 식어 가는 불괴 (水) | 제7일 — 심장은 담금질에 담긴 핵이었다 |
| 8 | `t3in` | 제4 대장간 · 천상 불꽃 제단 | 7 | 四 · 천상 불꽃 제단 (星) | 제8일 — 별이 떨어질 때마다 불이 꺼져 왔다 |
| 9 | `t3out` | 제4 대장간 클리어 · 마지막 망치질 | 8 | 四 · 마지막 망치질 (天) | 제9일 — 별이 내려앉았다, 불꽃은 꺼지지 않았다 |
| 10 | `trueEnd` | 진엔딩 · 꺼지지 않는 불의 일지 | 7 | 終 · 꺼지지 않는 불의 일지 (記) | 제10일 — 일지의 마지막 쪽에 오늘을 적었다 |

- **인물 7인**: 불이(견습 대장장 · 주인공) · 쇠할매(대장장 스승) · 깜부기(불똥 도깨비) · 뿔대감(쇠뿔 장수) · 이글(용암 대장) · 쇠별왕(천상 대장장) · 불의 일지(나레이터).
- **핵심 미스터리**: 일지의 주인 = 천상 대장장 쇠별왕. 마지막 쪽 「불을 지키는 것은 불이 아니라, 다시 망치를 드는 사람이다.」
- 도깨비 4종은 단순 적이 아니라 저마다 불씨를 품거나(깜부기) 풀무의 숨을 불고(뿔대감) 식어 가는 핵을 지키며(이글) 스스로 별을 붙들고 있던(쇠별왕) 존재.

### 초상화 7인 × 감정 8종

- `Portraits.draw(ctx, who, emo, size, {x, y, t})` — 메달리온 + 수묵 먹 구름 + 붓 원 + 인주 도장(火·師·燼·角·炎·星·記).
- 감정: `calm 평온 · smile 미소 · laugh 해학 · angry 격노 · shock 경악 · sad 슬픔 · resolve 결의 · tear 눈물` — 눈·눈썹·입 + 소품(땀·눈물·분노 혈관·홍조·불꽃 반짝).
- 불이(상투·붉은 머리띠) · 쇠할매(백발 쪽머리·금빛 비녀·금안) · 도깨비 4종(각 보스의 피부·뿔·장식: 뿔대감 뿔 투구, 이글 불꽃 관·용암 균열, 쇠별왕 별 고리 후광, 깜부기 숯검댕이) · 불의 일지(한지 쪽 + 붓 + 인주 도장 記).

## 5. v2.0 그래픽 · 손맛

- **강화 배경** `Backgrounds.draw(ctx, stationIdx, t, {cam, dim})` — v1 `paintStation`을 2× 오프스크린에 베이크 + v2 패럴랙스/동적 레이어(흙가마 연기·등롱 글로우, 석굴 사슬 3개·서리, 용암 열기 스트리크·광채, 천상 구름 은행·별똥별) + 불티 파티클. `cam`으로 좌우 패럴랙스.
- **StoryBg** `drawStoryBg(ctx, key, t)` — 10시퀀스: 대장장 일지 페이지(한지 결·세로 먹줄·엔소·모루 스케치·日誌 도장·세로 「불의일지」) / 4개 대장간 글로우 변주(ember·dawn·steel·lava·gold·true) / 진엔딩 씬. 하단 스크림으로 스토리 상자 가독성 확보.
- **암전 시네마 카드** `drawCinemaCard(ctx, card, ct, dur)` — 검은 화면 + 레터박스(위아래 64px, 필름 구멍 12쌍, 금선) + 붓 스트로크 가로 획 + 한자 도장 넘버(원형 붓 원) + 큰 제목 + 부제 + 일지 한 줄(3줄 자동 줄바꿈) + 인주 도장 + 「TAP — 대장장 일지 펼치기」. 1.25초 후 자동으로 스토리 상자 페이드인.
- **컷인** `FX.drawCutin(ctx, cut, t)` — 거친 먹 가장자리의 검은 띠 + 금/색 붓 테두리 + 먹 튀김 + 인주 도장(火·劍·刃·防·一·怒·破) + 큰 명조 타이포(그림자·하이라이트) + 부제. 큰 컷인은 레터박스까지.
- **임팩트** `FX.drawImpact` — 집중선 18 · 별 폭발 2겹 · 먹 튀김 · 충격파 링.
- **가드 플래시** `FX.drawGuardFlash` — 방패 호 3겹(쇠빛·금·백) · 백색 방사 섬광 · 교차 불티 8.
- **불티 파편** `FX.drawEmberShard` — 회전 다이아 조각 + 속도 꼬리 + 가산 하이라이트 (파티클 kind=`shard`).
- **수묵 참격** `FX.drawSlashInk` — v1 호 + 먹 튀김 잔상.
- **타이틀** `Scenes.drawTitle` — v1 타이틀 + 금빛 궤도 호 + 떠도는 불티 10 + 글로우. **진엔딩** `drawTrueScene` / `drawTrueCard(320×170)` — 먹 원·금 원, 네 대장간의 불꽃 4개(窯·角·炎·星 도장), 모루에 선 검, 쏟아지는 불티.
- **성능**: shadowBlur 0(가산 글로우 64×64 스프라이트 캐시), 배경 1장 drawImage + 소량 절차 드로잉, DPR ≤ 2.

## 6. 팔레트/필터 6종 (PaletteFX)

| id | 이름 | CSS | 설명 |
|---|---|---|---|
| `none` | 원본 | — | 조선 수묵 붓터치 × 화산 불티 원본 |
| `ink` | 수묵 | `grayscale(1) contrast(2.15) brightness(1.08)` | 먹선 강조 · 수묵 산수화 |
| `sepia` | 한지 | `sepia(.85) contrast(1.08) brightness(1.06) saturate(1.05)` | 빛바랜 한지 · 옛 대장장 일지 |
| `ember` | 불티 | `saturate(1.7) contrast(1.16) brightness(1.05) hue-rotate(-8deg)` | 용광로 불티 · 주황 발광 |
| `frost` | 쇠서리 | `hue-rotate(170deg) saturate(1.05) contrast(1.12) brightness(1.04)` | 쇠뿔 석굴의 푸른 쇠빛 |
| `night` | 암전 | `brightness(.82) contrast(1.34) saturate(.6)` | 암전 시네마 · 레터박스 비네트 |

- 사용: 게임 DEV 패널 「팔레트/필터 6종」 · `F` 키 순환 · 필터 배지(좌상단) · 데모 하단 버튼. CSS filter 미지원 시 픽셀 폴백.

## 7. 기술 · 에셋 · DEV

- **단독 HTML** `games/022-ironhorn-forge-v2.html` — 306,323 B(299 KB) · 4,542줄 · 외부 요청 0 · localStorage `ironhornForgeUltra_v2`(v1 키 자동 이관).
- **공용 코드 에셋** `assets/code/ironhorn-forge-sprites.v2.js` — 123,662 B. v1 아트 코드 무수정 포함(`window.IronhornForgeSprites` = `S`) + v2 모듈 `window.IronhornForgeSpritesV2`:
  `WHO(7) · EMOTIONS(8) · Portraits · Backgrounds · StoryBg · FX · Scenes · PaletteFX · FILTERS`.
- **라이브 데모** `assets/demos/ironhorn-forge-v2-demo.html` — 22,079 B · 7탭: 🎭 초상화 7인×감정 8(자동 순환) · 🏔 4개 화산 대장간 · 🔨 불이·쇠할매·도깨비 4종(포즈 6종) · 🎬 FX(임팩트/컷인/가드/불티 파편) · 📜 스토리 배경 10종 · 🎞 암전 시네마 카드 · 📓 진엔딩 + 필터 6 실시간 · `window.__demo`.
- **16:9 썸네일** `assets/images/ultra-022-v2.webp` — 1280×720 · 80,814 B · WebP(quality 80, method 6) · PNG 없음.
- **v1.0 보존**: `games/022-ironhorn-forge-ultra.html` · `assets/code/ironhorn-forge-sprites.js` · `assets/images/ultra-022.webp` 무수정.
- **인게임 사운드** `window.GameSFX`(사물놀이×모루 D minor 140 BPM) · **FX** `window.GameFX` · **스프라이트** `window.GameSprites` 계승.
- **🛠️ DEV 패널** (`?dev=1` 또는 우하단 🛠️ · 버튼 33 = 기존 17 + 스토리 점프 10 + 필터 6): 대장간 점프 4+무한 · 무적 GOD · 일섬 100% · 배속 · 동전 +5000 · 강화 MAX · 병기 전부 · PERFECT 단조 · 4개 클리어 · 즉시 클리어 · 에셋 초기화 · **스토리 10시퀀스 점프** · **필터 6** + `window.__assetHooks` / `POINT_ASSET_SWAP`.
- **계측 API** `window.__game` v2.0: `state()`(screen·run·counts·hud·geom·storyV2{sequences·cuts·portraits·emotions·trueEndSeen·card·typing·gallery}·filter·impact·cutin) · `storyInfo()` · `storyState()` · `revealStory(key)` · `openGallery()` · `showTrueEnding()` · `showStory()` · `setFilter(id)` · `cycleFilter()` · `filters` · 기존 `forgeStrike/setMarker/forceBattle/slash/guard/quakeSlash/forceThreat/setGauge100/forceClear/…` 전부 계승.

## 8. 검증 결과 (초절약 모드 — Python 정적 체크 + Playwright 스모크 1회)

- **정적 체크 PASS** (`022-v2-work/static_check.py`): 인라인 스크립트 2블록 + sprites v2 esprima 파싱 OK · 외부 http(s)/fetch/XHR/WebSocket 0 · `$('id')` 73개 전부 HTML에 존재(누락 0) · 중복 id 0 · STORY_SEQ 10시퀀스 66컷 JSON 파싱 OK · 필터 6 id 확인.
- **Playwright 스모크 52 / 52 PASS** (`022-v2-work/smoke_v2.py` → `results_v2.json`·`smoke.log`):
  - 모바일 390×800@2x: 부팅·v2.0 ULTRA·10시퀀스 66컷·초상화 7×감정 8·필터 6·가로 넘침 0
  - 프롤로그 암전 시네마 카드 → 탭 카드 넘김 → 타자기 진행 → 탭 즉시 완성 → 다음 컷 → 건너뛰기 → 대장간 마당·열람 기록 저장
  - 제1 대장간 t0in 스토리 → 플레이 → **FORGE PERFECT**(히트스톱 45ms·임팩트·컷인·불티 파편 46) → **BLADE TEST 전설 명검!**(큰 컷인) → **SLASH**(130→113) → **PERFECT GUARD**(가드 컷인) → **QUAKE SLASH**(컷인) → 필터 ember→frost→none → 클리어 → t0out 스토리 → 마당
  - 이야기 회고 그리드 10카드 → 프롤로그 재생 → 복귀 → 닫기
  - 무한 불꽃 대장간 시작 → 첫 돌파(trueStory) → **trueEnd 스토리** → **진엔딩 카드**(trueEndSeen) → 타이틀 → 👑 진엔딩 재열람 → 마당
  - 페이지 오류 0 · 콘솔 오류 0 · 외부 요청 0
  - `?dev=1`: DEV 패널 자동 오픈 · 버튼 33 · 오류 0
  - 데모: `__demo` · 7탭 순회 · 필터 6버튼 · 오류 0 · 외부 요청 0
  - 데스크톱 1280×720: 캐비닛(desk) · 가로 넘침 0 · 쇠뿔 석굴 FORGE PERFECT → BLADE TEST 컷인 · 오류 0 · 외부 요청 0
- 스크린샷 `/workspace/browser/ultra-v2/`: `022-title.png`·`022-story-card.png`·`022-story.png`·`022-play-forge.png`·`022-play-perfect.png`·`022-play-guard.png`·`022-play-quake.png`·`022-gallery.png`·`022-true.png`·`022-demo.png`·`022-desktop-title.png`·`022-thumb-16x9.png`(썸네일 원본).
- 작업 폴더 `/workspace/022-v2-work/`: `build_sprites.py`·`build_v2.py`(+`src/` 4모듈+CSS+story_fns+데모)·`make_story.py`·`story_v2.json`·`static_check.py`·`smoke_v2.py`·`apply_json.py`·`gdd_v2.md`.

## 9. 알려진 한계

- 실기기 GPU/오디오 지연 미측정(헤드리스 Chromium 검증).
- 배경 패럴랙스는 베이크 1장 + 패럴랙스/동적 레이어 1단(성능 우선).
- 필터는 CSS filter 지원 브라우저에서 GPU 경로, 미지원 시 픽셀 폴백(저사양에서 프레임 저하 가능).
- 진엔딩 열람 조건은 「무한 불꽃 대장간 첫 돌파」(타이틀 👑 진엔딩 버튼은 해금 후 열림).

---

# 부록 — v1.0 ULTRA 원문 (보존)

# 🔨 #022 쇠뿔 대장간: 리듬 단조 격투 ULTRA — 게임 기획서 (GDD)

> **한 줄 정의**: 대장간 타이밍 망치 단조 × 방금 제련한 명검으로 도깨비 1:1 즉석 베기 액션 RPG
> **릴리스**: v1.0 ULTRA · 2026-12-29 · `games/022-ironhorn-forge-ultra.html` (단독 HTML, 외부 요청 0)

## 1. 5축 비중복 요약 (#001~#021과 100% 다름)

| 축 | 내용 |
|---|---|
| 장르 | **대장간 타이밍 망치 단조 × 방금 제련한 명검으로 도깨비 1:1 즉석 베기 액션 RPG** (방치형 아님) |
| 조작 | **모루 단조** — 온도 게이지 불티 마커가 왕복, **황금 구간에서 `MANGI!` → `FORGE PERFECT!`** (3번 단조로 명검 완성) → 즉시 **`BLADE TEST!`** 출격 → **`SLASH!`** 시험 베기(3회) · **`GUARD!`** 로 도깨비 습격 받아치기(`PERFECT GUARD`) · 일섬 게이지 100% **`QUAKE SLASH!`**. PC: SPACE 망치·베기 · G 가드 · Q 일섬 · 캔버스 탭도 동일 |
| 장기 루프 | 4개 화산 대장간(마을 흙가마 → 쇠뿔 석굴 → 용암 폭포 → 천상 불꽃 제단) · 대장장 도깨비 보스 4종(깜부기·뿔대감·이글·쇠별왕, 2페이즈 격노) · **강화 4계열(쇠부리 망치·용광로 풀무·담금질 물통·화산 광석 Lv.1~5)** · **전설 병기 도감 12종**(영구 패시브) · 클리어 후 **무한 불꽃 대장간** |
| 화풍 | **조선 수묵 강렬 붓터치 × 화산 용광로 불티 명암** — 먹 번짐·굵은 붓 원(엔소)·한지 결·인주 도장·불티 (먹 #1A1410 · 한지 #F3E7CF · 불티 #FF6B1A · 골드 #FFC83C · 인주 #B5281C · 쇠빛 #A9BEC8) |
| 음악 | **모루 쇠망치 타격 × 사물놀이 북·꽹과리 퓨전 (D minor, 140 BPM)** — i–VI–III–VII 8마디, 꽹과리 '쨍그랑'·북 '쿵'·장구 '덕/쿵'·모루 '탕'(1568/1865/2093Hz)·D 단조 펜타토닉 대금풍 리드·티어별 레이어 (100% Web Audio 프로시저럴) |

## 2. 핵심 재미 — 두드리고, 벼린 검으로 베고, 받아치는 3박자

- **FORGE 단조**: 온도 게이지의 불티 마커가 0↔1을 왕복(대장간별 · 0.62→1.10 · 격노 시 +12%/p · 풀무 강화로 −7%/Lv).
  - 황금 구간(중심 ±0.11 × 판정 창 배율) → **FORGE PERFECT** (점수 80 · 일섬 +4 · 콤보 +1 · 45ms 히트스톱 · 40ms 단조 정확도)
  - ±0.24 → **FORGE GOOD** (점수 45 · 일섬 +2) / 그 밖 → **FORGE OK** (점수 15 · 일섬 +1)
  - 3번 두드리면 **명검 완성** → `BLADE TEST!`: PERFECT 3개 `전설 명검!`(×1.66) · 2개 `명검!`(×1.44) · 1개 `양검`(×1.30) · 0개 `흉검…`
- **BLADE TEST 전투**: 방금 벼린 명검으로 도깨비와 1:1 즉석 베기. `SLASH!` = `(10 + 2×(광석-1)) × 명검 배율 × (1 + 병기 SLASH + 모든 데미지) × (1 + 콤보 최대 +30%)` · 3번 베면 명검 부러짐 → 다시 FORGE 단조
- **도깨비 습격 & GUARD**: 전투 중 도깨비가 주기적으로 습격(대장간별 2.05~2.9초 · 경고 0.8~0.95초). 경고 바가 황금빛 **`GUARD NOW!!`**가 되는 마지막 `0.55 × 가드 창 배율`초 안에 GUARD → **PERFECT GUARD** (반격 `(6 + 1.5×(담금질-1)) × (1 + 병기 반격 + 모든 데미지)` · 일섬 +10 · 콤보 +1). 너무 이르면 `too_early`(빈 가드), 방치하면 **하트 −1** · 콤보 리셋
- **QUAKE SLASH! (일섬)**: 일섬 게이지 100%에서 전투 중 발동 — `(30 + 6×(풀무-1)) × (1 + 0.08×(풀무-1) + 병기 QUAKE + 모든 데미지) × (1 + 0.15×명검 PERFECT 수)`, 게이지 0으로 소비 · 70ms 히트스톱 · 화면 16 셰이크
- **페이즈**: 보스 HP 66% / 33% 통과 시 `PHASE 2·3` — 온도 게이지 가속(+12%/p) · 습격 간격 −8%/p
- **랭크**: 하트 만땅 & 단조 정확도 ≥0.75 → **S**(보상 ×1.6) / 하트 −1 이내 & ≥0.5 → **A**(×1.3) / 하트 1+ → **B**(×1.1) / 그 외 **C**
  - 단조 정확도 = (PERFECT + GOOD×0.6 + OK×0.2) / 전체 단조

## 3. 4개 화산 대장간 · 대장장 도깨비 보스 4종

| 대장간 | 대장장 도깨비 (칭호) | HP | 게이지 속도 | 습격 간격 | 경고 | 보상 |
|---|---|---|---|---|---|---|
| 1 마을 흙가마 (Village Clay Kiln) | 👹 **불똥 도깨비 깜부기** — 흙가마의 불똥 대장 | 130 | 0.62 | 2.9s | 0.95s | 🪙60 |
| 2 쇠뿔 석굴 (Ironhorn Cavern) | 👹 **쇠뿔 장수 뿔대감** — 쇠뿔 석굴의 뿔왕 | 230 | 0.78 | 2.6s | 0.90s | 🪙95 |
| 3 용암 폭포 (Lava Falls) | 👹 **용암 대장 도깨비 이글** — 용암 폭포의 불괴 | 360 | 0.94 | 2.3s | 0.85s | 🪙135 |
| 4 천상 불꽃 제단 (Heavenly Ember Altar) | 👹 **천상 대장장 쇠별왕** — 천상 불꽃 제단의 신장 | 520 | 1.10 | 2.05s | 0.80s | 🪙190 |
| ♾️ 무한 불꽃 대장간 | 4인 순환 (n회차) | ×(1+0.35(n−1))+40(n−1) | +0.05/회 (최대 +0.40) | −0.05/회 (최소 1.15) | −0.01/회 | ×(1+0.3n) |

## 4. 성장 루프 — 대장간 마당 (허브 4탭: 대장간 / 강화 / 병기 / 도깨비)

- **재화**: 🪙 동전 (클리어 보상 × 랭크 배율 × 광석 강화·병기 coinMul)
- **강화 4계열** (Lv.1→5, 비용 60/120/200/320):
  - 🔨 **쇠부리 망치** — 단조 판정 창 +8%/Lv · FORGE PERFECT 일섬 게이지 +1.5/Lv
  - 🌬️ **용광로 풀무** — 온도 게이지 속도 −7%/Lv · QUAKE SLASH 데미지 +8%/Lv
  - 💧 **담금질 물통** — 가드 판정 창 +12%/Lv · 가드 반격 데미지 +1.5/Lv
  - ⛏️ **화산 광석** — SLASH 데미지 +2/Lv · 동전 획득 +8%/Lv
- **전설 병기 도감 12종** (단조 재료: 무쇠·참숯·불똥석·쇠뿔가루·은광석·용암핵·흑요석·별철·청동·신철):
  쇠똥 단검(하트+1) · 불똥 장도(PERFECT 점수+10%) · 은빛 학날(일섬 획득+15%) · 쇠뿔 곡도(SLASH+12%) · 뇌명 철퇴(QUAKE+20%) · 용암 참마도(가드 창+15%) · 심연 흑도(가드 반격+30%) · 도깨비 방망이(단조 판정 창+12%) · 화룡 언월도(SLASH+15%) · 천상 성검(모든 데미지+15%) · 쇠별 왕검(시작 일섬+30%) · 태초의 불검(QUAKE+25%·동전+20%)
- **스토리 10키 22컷**: intro(5) · t0in/t0out(2+2) · t1in/t1out(2+2) · t2in/t2out(2+2) · t3in/t3out(2+3) — 견습 대장장 **불이**와 스승 **쇠할매**가 4개 화산 대장간의 불을 되찾는 이야기 → 엔딩 → 무한 불꽃 대장간

## 5. 화면 구성 (390×800 세로 · 데스크톱 캐비닛 + 좌우 사이드 패널)

- **HUD(상단 104px)**: 일시정지 · 대장간/PHASE · SCORE · 도깨비명/칭호/페이즈 ◆◇ · 보스 HP 바 · 하트 ♥ · 콤보 · 일섬 게이지
- **무대(중단)**: 화산 대장간 배경 → 대장장 도깨비(격노 오라·피격/도발) → **[FORGE]** 온도 게이지(황금 구간 브래킷·불티 마커) + 단조 3핍 + 모루·쇠망치 스윙·달궈진 검 / **[BLADE TEST]** 대장장 불이(pose: idle/slash/guard/hurt) + 습격 경고 바(`GUARD NOW!!`) + 참격·파티클·링·`SLASH! -dmg` 텍스트
- **조작(하단 164px)**: FORGE = 대형 `🔨 MANGI!` 버튼 / BLADE TEST = `🌋 QUAKE n%` · `🛡️ GUARD!` + 대형 `⚔️ SLASH!` 버튼

## 6. 기술 · 에셋 · DEV

- **단독 HTML** `games/022-ironhorn-forge-ultra.html` (~208KB) · localStorage 세이브 `ironhornForgeUltra_v1`
- **공용 코드 에셋 1종** `assets/code/ironhorn-forge-sprites.js` (`window.IronhornForgeSprites`: ORE 10·UPGRADES 4·BOSSES 4·STATIONS 4·WEAPONS 12·FIELD + draw 20종: drawOre/drawWeapon/drawWeaponCard/drawSword/drawAnvil/drawHammer/drawForgeGauge/drawSpark/drawSlashArc/drawHero/drawHalmae/drawBoss/drawPortrait/drawTitleScene/drawHubScene/drawStationBg/drawEmberParticles/drawInkSplat/drawBrushRing/drawHorn) + 라이브 데모 `assets/demos/ironhorn-forge-sprites-demo.html` (7탭 · `window.__demo` API)
- **인게임 사운드** `window.GameSFX` (사물놀이×모루 BGM 4티어 + SFX 30종) · **FX** `window.GameFX` · **스프라이트** `window.GameSprites`
- **16:9 썸네일** `assets/images/ultra-022.webp` (1280×720)
- **🛠️ DEV 패널** (`?dev=1` 또는 우하단 🛠️ · 버튼 17개): 대장간 점프 4+무한 · 무적 GOD · 일섬 100% · 배속 0.5/1/2× · 동전 +5000 · 강화 전부 MAX · 병기 전부 해금 · PERFECT 단조 · 4개 대장간 클리어 · 즉시 클리어 · 에셋 초기화 + **`window.__assetHooks` / `POINT_ASSET_SWAP`**
- **계측 API** `window.__game.state()`(screen·run{phase·forge·blade·battle·gauge}·counts·hud·geom·assets) · forgeStrike/setMarker/forceBattle/slash/guard/quakeSlash/forceThreat/setGauge100/forceClear/…

## 7. 검증 결과

- Playwright 핵심 스모크 **20 / 20 PASS** (390×800 모바일 + 1280×800 데스크톱 + 스프라이트 데모 · 오류 0 · 외부 요청 0 · 가로 넘침 0) — `_tests/results_ultra_022_smoke.json`
- 허브 로컬 검증(카드·썸네일 1280×720/플레이어 iframe/POINT_ASSET_SWAP/히스토리/기획서/데모/에셋 탭): **16 / 16 PASS** — `_tests/results_ultra_022_hub_local.json`
- 라이브(redtreesun.github.io/point) 검증: **8 / 8 PASS** — 게임 200 · 부팅/훅 · FORGE PERFECT×3→BLADE TEST(전설 명검!)→SLASH→PERFECT GUARD · 오류 0/4xx 0 · 허브 카드 · 데모 200 · 에셋 3종 200 · games.json 100슬롯 유지 — `_tests/results_ultra_022_live.json`
- 라이브: https://redtreesun.github.io/point/games/022-ironhorn-forge-ultra.html
