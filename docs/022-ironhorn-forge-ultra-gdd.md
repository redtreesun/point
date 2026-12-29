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
