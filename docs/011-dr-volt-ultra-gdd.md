---
id: 011-dr-volt-ultra-gdd
gameId: 011-pharmacy
title: "[011] 닥터 볼트: 네온 바이러스 슬래시 ULTRA"
version: v2.0 ULTRA
status: released
date: 2026-12-30
---

# 🩸 [011] 닥터 볼트: 네온 바이러스 슬래시 ULTRA v2.0 — 게임 기획서 (GDD)

> **「4명의 환자, 하나의 코드 — 아비소스 제로의 진실」**
> 하이퍼 스틱맨 혈관 다이빙 액션 × 3색 백신 연쇄 폭파 RPG × 4막 54컷 메디컬 SF 스릴러
> POINT STUDIO · ULTRA #011 · 단독 HTML(외부 리소스 0) · Canvas 2D + Web Audio · 390×800 세로 아케이드

- **게임 ID**: `011-pharmacy`
- **현재 버전**: `v2.0 ULTRA` (2026-12-30) — 서사 & 코드 그래픽 대업그레이드
- **파일**: `games/011-dr-volt-v2.html` (368,042 B · 6,139줄 · 단독 실행)
- **보존 파일(v1.0)**: `games/011-dr-volt-ultra.html` (278,022 B · 4,829줄) · `assets/images/ultra-011.webp` — 덮어쓰지 않고 그대로 유지
- **썸네일**: `assets/images/ultra-011-v2.webp` (1280×720, 16:9 데스크톱 캐비닛 — CHAIN DETONATE 순간)
- **빌드 소스(작업 폴더)**: `/workspace/011-v2-work/` — `base-v1.html`(v1.0 동결 원본) + `v2_sprites.js`(그래픽 확장 모듈) + `story_v2.js`(4막 스토리 데이터) → `build.py`(64개 치환 자동 검증·합본) → `v2.html`

### 버전 이력

| 버전 | 날짜 | 파일 | 요약 |
|---|---|---|---|
| **v2.0 ULTRA** | 2026-12-30 | `games/011-dr-volt-v2.html` | 4막 54컷 스토리·선택 분기 12개·초상화 7인(감정 표정)·실시간 ECG·진엔딩 / 입체 혈관 터널 배경·가산 글로우·RGB 색수차·연쇄 아크 번개·쇼크웨이브·슬로모 터널·대시 잔상 리본·ECG HUD |
| v1.0 ULTRA | 2026-12-29 | `games/011-dr-volt-ultra.html` | 최초 제작 — 슬링샷 DASH KICK·3색 백신 체인 폭파·환자 4·보스 4·도감 16·스토리 10편 단편·무한 변이 |

---

## 1. 한 줄 소개

> **"혈관은 내 수술실, 백신은 내 칼이다 — 그리고 흐려지는 것을 막는 건, 내 환자들의 기억이다."**
> 나노 외과의 **닥터 볼트**와 AI 간호사 **펄스**가 네 명의 환자(기관지 이도윤 11 · 심장 판막 박서연 47 · 뇌신경 최민재 63 · 골수 코어 노아 7)의 몸속으로 다이빙한다.
> 넷으로 갈라진 변종은 사실 한 제약 연구소 **할시온 바이오**의 실패한 기억 백신 «므네모-0(MNEMO-0)»에서 갈라져 나온 한 줄기 — 코드명 **아비소스 제로**였다.

### v2.0의 두 축

| 축 | v2.0 선택 |
|---|---|
| **서사** | 4막 + 프롤로그 + 진엔딩, **10개 장면·기본 55컷(+선택 응답 12컷)·선택지 6곳(12개 선택)·최대 공명 12** · 닥터 볼트·펄스·환자 4인의 **고유 벡터 초상화 + 감정 표정 12종** · 장면별 **실시간 ECG 심전도 연출** · **치료 판단/대사 분기 선택지** · **진엔딩(아비소스 제로 정화 후일담 + 공명도 등급)** |
| **그래픽** | **X-레이 네온 스케치 × 사이버 바이오 홀로그램 × 입체 혈관 터널** — 원근 링 터널·심박 펄스·적/백혈구 보케·X-RAY 스캔 밴드·4색 바이오 팔레트 · **가산 합성(lighter) 글로우 스프라이트 캐시** · 네온 림 라이트 · **CHAIN DETONATE RGB 색수차/글리치 임팩트** · **연쇄 아크 번개 체인** · **쇼크웨이브 왜곡 링** · **슬로모 잔상 터널** · **대시 킥 잔상 리본** · **실시간 ECG HUD** |

---

## 2. v1.0 계승 & v2.0 변경 요약

- **계승**: 슬링샷/방향 조준 DASH KICK(벽 반사 2~4회) · R/G/B 3색 백신 전환 · 같은 색 3연속 CHAIN DETONATE!(슬로모 0.95s·순차 폭발) · 연쇄 게이지 100% OVERDRIVE · 환자 4명/장기 4스테이지 · 보스 4종(아비소스 색 순환) · 나노 튜닝 4계열 Lv.5 · 도감 16종(+2%/종) · 무한 변이 모드 · 사운드(DrVoltSFX, E minor 148 BPM 인더스트리얼 브레이크비트×글리치 칩, SFX 25종) · `?dev=1` DEV 패널 · `window.__assetHooks` / `POINT_ASSET_SWAP` 훅 · `window.__game` 테스트 API · 390×800 모바일 & 데스크톱 아케이드 캐비닛.
- **변경**:
  1. 스토리 10편 단편 → **4막 54컷+ 메디컬 SF 스릴러**(장면 10개·기본 55줄·선택 6곳 12지선·선택 응답 12줄), 선택지·공명(trust)·선택 로그 저장.
  2. 스토리 캔버스 → **초상화 홀로 패널 + 장기 홀로그램 + ECG 스트립 + 스캔 프레임**.
  3. 전투 배경 → **정적 레이어 캐시 + 동적 입체 혈관 터널**(60fps 유지, 헤드리스 61fps).
  4. 전투 연출 → 색수차/글리치 후처리, 아크 번개, 쇼크웨이브, 슬로모 터널, 가산 글로우, 대시 리본.
  5. HUD → **ECG 실시간 파형 캔버스 + BPM**(체력·보스 페이즈·피격에 따라 변동).
  6. 맵 환자 카드 → 이모지 대신 **환자 초상화 캔버스**.
  7. 엔딩 카드 → **6인 초상화 + ECG 진엔딩 씬** + 공명도(치료 판단 공명 N/12·신뢰도 %) 표시.
  8. DEV 패널 → **스토리 장면 점프 7버튼**(프롤로그·1~4막·진엔딩·공명 MAX), 상태줄에 trust 추가.
  9. 저장 키 `drVoltUltra_v2` (v1 세이브와 분리·보존), 저장 필드 `trust` · `choiceLog` · `trueEndingSeen` 추가.

---

## 3. 코어 루프

```
타이틀 → 프롤로그(선택) → 환자 차트(4명·초상화)
   → 장별 스토리(초상화·ECG·선택지) → 전투(입체 터널·3색 연쇄 폭파·색수차 연출)
   → 결과(랭크 S/A/B/C · 나노나이트 ⬢) → 정화 보고 스토리(단서) → 환자 차트(다음 장기)
   → 4막 골수 코어 정화 → 정화 보고 → 진엔딩(8줄+선택) → TRUE ENDING 카드(공명 등급)
   → ♾ 무한 변이 모드(5웨이브마다 보스 러시) / 튜닝·도감
```

전투 루프 (한 판 60~150초):
```
적 출현(주입 경고 링 0.6s) → 변종 색 읽기 → R/G/B 백신 전환
 → 끌어서 조준(반사 예고선) → 놓으면 DASH KICK(잔상 리본)
 → 벽 반사(최대 2~4회) → 같은 색 3연속 → 💥 CHAIN DETONATE!
    (슬로모 0.95s · RGB 색수차/글리치 · 연쇄 아크 번개 · 쇼크웨이브 링 · 슬로모 잔상 터널)
 → 연쇄 게이지 100% → ⚡ OVERDRIVE → 웨이브 클리어 → 보스 → 결과
```

---

## 4. 조작 (v1.0과 동일)

| 동작 | 모바일 (터치) | PC (키보드) |
|---|---|---|
| 방향 조준 | 아레나 포인터 드래그 (조준 점선·반사 예고선·화살촉) | `←→↑↓` / `WASD` |
| DASH KICK | 손가락 놓기 (16px 미만 탭 취소) | `Space` / `Enter` |
| 백신 3색 전환 | 하단 ◆ 진홍(R) · ● 라임(G) · ▲ 청록(B) | `R`/`1`, `G`/`2`, `B`/`3` |
| OVERDRIVE (100%) | 하단 ⚡ OVERDRIVE 버튼 | `F` / `Q` |
| 일시정지 | HUD ❚❚ | `Esc` / `P` |
| DEV 패널 | 🛠️ · `?dev=1` | `` ` `` (백틱) |
| 스토리 선택지 | A/B 버튼 탭 | `1` / `2` 또는 `Enter`(대기 중엔 차단) |

- 대시 버퍼 0.6s · 대시 중 무적 · 피격 후 1.0s 무적 — v1.0 그대로.

---

## 5. 전투 시스템 & 수식 (v1.0 값 계승)

- **3색**: 진홍 ◆ RK-1 / 라임 ● GV-2 / 청록 ▲ BZ-3. 매치 킥 = `kickDmg(16×(1+0.22×vaccine)×(1+0.02×도감해금))`·체인 +1·게이지 · 미스매치 = ×0.25·체인 리셋.
- **벽 반사 DASH KICK**: `dashSpeed=980+70×boots`, 반사 `2+(boots≥3)+ (boots≥5)` 최대 4, 쿨다운 `max(0.24, 0.56−0.05×boots)`.
- **CHAIN DETONATE!**: 같은 색 3연속 → 슬로모 0.95s(왜곡 0.2) · 반경 `168+18×chain` 안 같은 색 순차 폭발(0.075s 간격, `40×(1+0.28×chain)×코덱스`) · 다른 색 62px 스플래시 0.3× · 보스 ×1.5/×0.4 · 반경 0.75× 탄 소거 · 회복 `2×nanobot` · 게이지 +12 · 점수 `+250+80×n`.
- **OVERDRIVE**: 게이지 100 → 1.5s 무적 오라 · 전 변종 `55×(1+0.15×vaccine)` · 보스 `70×(같은 색 1.3 / 0.6)×(1+0.15×vaccine)` · 탄 소거.
- **v2.0 연출 트리거(수치 영향 없음·시각 전용)**: `G.aber`(색수차 시간) · `G.glitch`(글리치 슬라이스 시간) · `G.arcs[]`(연쇄 아크 번개) · parts `shock`/`ripple`/`flash`.

| 트리거 | aber | glitch | arcs | shock/flash |
|---|---|---|---|---|
| CHAIN DETONATE | +0.48 | +0.26 | 폭발 대상 체인(최대 6)+보스 | shock ×2 · ripple · flash 155 |
| OVERDRIVE | +0.42 | +0.22 | 플레이어→변종 7+보스 | shock ×2 · flash 155 |
| 보스 페이즈 전환 | +0.32 | +0.16 | – | shock 720 |
| 피격 | +0.2 | +0.1 | – | – |
| 매치 킥 | +0.14 | – | – | – |

---

## 6. 환자 4명 · 장기 4곳 (초상화 char 매핑)

| # | 장기 | 환자 | 초상화 | 보스 | 웨이브 | Par | 정화/첫 정화 ⬢ | 배경 팔레트(v2) |
|---|---|---|---|---|---|---|---|---|
| 01 | 기관지 BRONCHUS | 이도윤 (11) | `doyoon` | 위스프링 ● | 4 | 65s | +150/+150 | 시안-민트 (`#22e0ff`·`#8dffb0`) |
| 02 | 심장 판막 HEART VALVE | 박서연 (47) | `seoyeon` | 크림슨 펌프 ◆ | 4 | 82s | +200/+200 | 크림슨 (`#ff2f55`·`#ff8fa3`) |
| 03 | 뇌신경 NEURAL CORTEX | 최민재 (63) | `minjae` | 시냅스 크라켄 ▲ | 5 | 98s | +280/+280 | **일렉트릭 퍼플** (`#9a6bff`·`#56d6ff`) |
| 04 | 골수 코어 MARROW CORE | 노아 (7) | `noa` | 아비소스 제로 ◇ | 5 | 120s | +400/+400 | 골드 (`#ffe066`·`#ffb84d`) |

---

## 7. 변종 5종+엘리트 4종 · 보스 4종 (v1.0 동일)

- **변종**: 크림슨 스파이크(추적)·크림슨 브루터(돌진)·라임 스포어(포자 3/5발)·시안 재퍼(저격/3연발)·시안 글리치(블링크) + 엘리트(폭주 스파이크·철갑 브루터·폭풍 스포어·과부하 재퍼).
- **보스**: 위스프링(480HP·●·P2)·크림슨 펌프(720·◆·P3·하트박동 탄·돌진)·시냅스 크라켄(960·▲·P3·호밍 구체·번개 격자)·아비소스 제로(1280·색 순환 2.9/2.2s·나선 탄막·P3 3색 교차 탄막).
- 보스 HUD 색 칩·페이즈 P1~P3·WARNING 밴드·BOSS DOWN 연출 모두 계승, v2에서 페이즈 전환 시 색수차/쇼크웨이브 추가.

## 8. 나노 튜닝 4계열 (Lv.1~5, 비용 80·160·300·500·800 ⬢)
백신 주사기(킥 +22%/Lv) · 임펄스 부츠(속도 +70·쿨다운 −0.05s·Lv3/Lv5 반사 +1) · 연쇄 증폭기(폭발 +28%·반경 +18px·게이지 +2) · 재생 나노봇(최대 HP +18·폭발 회복 +2). (v1 동일)

## 9. 백신/변종 도감 16종
변종 9 + 보스 4 + 백신 3, 해금 1종당 +2%(16/16 = +32%). 카드 아이콘은 `DrVoltSprites.drawCodexIcon` 그대로.

---

## 10. 스토리 v2 — 「4명의 환자, 하나의 코드 — 아비소스 제로의 진실」

### 10-1. 세계관·인물

- **할시온 바이오 (HALCYON BIO)** — 기억 재생 백신 프로젝트 «므네모-0(MNEMO-0)»를 개발했다가 폐기한 제약 연구소. 백신은 기억을 되살리는 대신 '복제·증식'하는 벡터로 변이해 첫 임상 환자 **제로(Zero)**의 기억을 복제한 원본 — **아비소스 제로(ABYSS-0)** — 가 되었다.
- **닥터 볼트** (`volt`) — 나노 외과의. 과거 할시온의 프로젝트에 참여했고 스스로 기억을 지웠다. 특유의 대사 "혈관은 내 수술실, 백신은 내 칼이다."
- **펄스** (`pulse`) — AI 간호사. 할시온의 임상 기록 PULSE를 보관. 생체 신호 모니터·경로 안내·감정 응답(alert/warm/calm/error…). 최신 표정은 바이저 스크롤 파형과 눈 광점.
- **환자 4인**: 이도윤(11, 기관지 — LOT 7 체험단) · 박서연(47, 심장 판막 — 전 할시온 임상간호사, 죄책감으로 스스로 백신을 맞음) · 최민재(63, 뇌신경 — MNEMO-0 책임저자) · 노아(7, 골수 코어 — 이도윤의 소아병동 친구, 아비소스 제로의 숙주).

### 10-2. 장면 구성 — 10장면 · 기본 55컷 · 선택 6곳(12지선) · 최대 공명 12

| 키 | kicker / 제목 | 배경 key | 줄 수 | 선택지 | next |
|---|---|---|---|---|---|
| `intro` | PROLOGUE · ACT 0 — 프롤로그: 코드 제로 | synapse(퍼플) | 6 | 1곳(2지선) | map |
| `s0` | ACT 01 — 제1막: 기관지, 첫 번째 코드 | bronchus | 5 | 1곳 | stage 0 |
| `c0` | ACT 01 정화 보고 — 라벨 HX-011 | bronchus | 4 | – | map |
| `s1` | ACT 02 — 제2막: 심장 판막, 기억하는 심장 | valve | 6 | 1곳 | stage 1 |
| `c1` | ACT 02 정화 보고 — 기억의 흉터 | valve | 4 | – | map |
| `s2` | ACT 03 — 제3막: 뇌신경, 지워진 이름 | synapse | 6 | 1곳 | stage 2 |
| `c2` | ACT 03 정화 보고 — 제로라는 이름 | synapse | 5 | – | map |
| `s3` | ACT 04 — 제4막: 골수 코어, 아비소스 제로 | marrow | 6 | 1곳 | stage 3 |
| `c3` | ACT 04 정화 보고 — 왕관이 부서진 자리 | marrow | 5 | – | ending |
| `ending` | TRUE ENDING — 진엔딩: 하나의 코드, 넷의 내일 | marrow | 8 | 1곳 | ending(카드) |

- 선택지 6곳: intro(프롤로그) · s0(이도윤) · s1(박서연) · s2(최민재) · s3(노아) · ending(펄스). 각 선택지 2지선(A/B).
- 선택지 응답(reply)은 선택 즉시 현재 줄 **다음 인덱스에 삽입**되어 장면 길이가 +1 된다(예: intro 6→7줄, ending 8→9줄).
- 공명(trust) 값: 각 선택 A/B에 1~2점. **최대 12**. 10 이상이면 엔딩 카드에 "완전 공명" 표기.
- 각 줄(line) 데이터: `{ who, char, name, emotion, ecg, text, choices? }`
  - `who`: `nar | volt | pulse | patient | boss` (발화자 칩 색: 내레이션 회색·볼트 시안·펄스 민트·환자 라임)
  - `char`: 포트레이트 ID `volt | pulse | doyoon | seoyeon | minjae | noa | abyss`
  - `emotion`: `calm, worried, scared, brave, smile, determined, tense, alert, warm, confused, tearful, error`
  - `ecg`: `steady, calm, fast, alert, irregular, flat` → 장면 하단 ECG 스트립의 BPM·색·평탄화에 반영
  - `choices`: `{ label, trust, reply, who?, char?, name?, emotion?, ecg? }`

### 10-3. 선택지 동작 (구현)

1. 현재 줄에 `choices`가 있고 아직 고르지 않았으면 `#storyChoices`에 A/B 버튼(그라디언트 라벨)이 뜨고 `다음 ▶` 버튼은 숨겨진다.
2. 선택(`storyChoose(i)` / 버튼 클릭 / 키 `1`,`2`) →
   - `G.save.choiceLog[장면키 + ':' + 줄인덱스] = i` · `G.save.trust += choice.trust` · `DV.persist()`
   - 응답 줄(`choiceReply: true`)을 `idx+1`에 삽입하고 `idx++` 후 재렌더(토스트 "선택 — … (공명 +N)")
   - SFX `select(i%3)` + `unlock()`
3. 대기 중 `storyNext()`(Enter/Space/버튼)는 토스트 "선택지를 골라 주세요"로 차단.
4. 장면 종료 시 `save.seen[key]=true`. `ending` 종료 → `openEnding()`: `save.trueEndingSeen=true`, `#endTrust` = "치료 판단 공명 N / 12 · 신뢰도 P% [· 완전 공명]".

### 10-4. 스토리 씬 v2 렌더 (`drawStorySceneV2`, 350×190 가상좌표 · 캔버스 700×380 @2x)

- 배경: 4색 팔레트 컴팩트 터널(정적 레이어 캐시 + 동적 링·보케·스캔 밴드).
- 좌측: **초상화 홀로 패널**(112×112, `drawPortrait`) + 하단 리드아웃 "BIO-SCAN // AI NURSE / DR. VOLT / PATIENT" + "SYNC nn%".
- 우측: **장기 홀로그램**(`drawOrganHolo`: 폐/심장/뇌/척추 라인 + 회전 링 + 스캔 빔 + 데이터 바). 내레이션 줄은 초상화 대신 장기 홀로그램이 좌측에 크게 뜬다.
- 하단: **ECG 스트립**(`drawECGLine`, 줄의 `ecg` 모드별 BPM 118/108/84/72/46/76·색 골드/레드/라임·`flat` 평탄화) + "ECG nn / PULSE MONITOR" 라벨.
- 테두리: 먹선 + 팔레트 네온 + 코너 브래킷.
- 전 화면(배경)은 `drawBackdropV2`가 장면 `key` 팔레트로 풀스크린 렌더.

### 10-5. 초상화 7인 (`drawPortrait(ctx, who, emotion, t, size, opts)`)

- 100×100 가상 좌표 벡터 버스트 · 홀로 프레임(라디얼 글로우·그리드·펄스 링·스캔라인·코너 브래킷·네온 림 라이트).
- **volt**: 청백 스파이크 헤어 · 왕둥근 렌즈 2개(시안 링·반짝임) · 이마 반사경 · 흰 가운 해칭 · 청진기 · 셔츠 V깃.
- **pulse**: AI 간호사 — 홀로 단발·간호사 캡(민트 십자)·바이저 밴드 안 **스크롤 ECG 파형**·눈 광점(감정별 색: alert 골드·error 레드·warm 핑크·기본 민트)·십자 엠블럼·글리치 슬라이스.
- **doyoon(11)**: 삐죽 흑발·큰 눈·볼 홍조·**산소 캐뉼라(청록 튜브·발광)**·병원 가운.
- **seoyeon(47)**: 어깨까지 짙은 갈색 머리·피곤한 눈밑 선·심홍 가디건·**할시온 배지**·눈물(tearful) 광택.
- **minjae(63)**: 회색 머리·이마 주름·사각 안경(청록 광)·트위드 재킷+넥타이·혼란 시 글리치 픽셀.
- **noa(7)**: 보브 + 양갈래 번 + 노란 리본·반짝이는 큰 눈·뺨 반창고·별 무늬 환자복.
- **abyss**: `drawBoss('abyss')` 결정 가면(색 순환).
- 사용처: 스토리 패널(112px) · 환자 차트 카드(40px, cleared=silmile / 미클리어=calm) · 타이틀 어트랙트(펄스 74 · 볼트 74) · 진엔딩 카드(6인 54~62px).

---

## 11. 그래픽 v2 — "코드로 만들 수 있는 최상의 그래픽"

### 11-1. 다층 입체 혈관 터널 배경 (`drawBackdropV2`)

- **정적 레이어(오프스크린 2× 캔버스 캐시, 장기별 1회 생성)**: 바이오 라디얼 그라디언트 · X-RAY 장기 실루엣 고스트(폐/심장 박동 스케일/뇌/척추 7마디, 가산) · 스캔라인 패턴 · 비그네트.
- **동적 레이어(매 프레임, 가산 합성 1패스)**: 원근 링 N=12 (`z=((i/N)+flow)%1`, 반경 ∝ z²(0.5+0.5z), 4색 팔레트 2중 스트로크, 심박 펄스로 ±5% 호흡) · 격 링마다 **연골 리브 눈금 8개(한 패스)** · 종주 케이블 12(한 패스) · 혈류 펄스 점 8 · **적/백혈구 보케 12**(RBC 이중 엘립스·WBC 핵 2개, 반투명 가산) · X-RAY 스캔 밴드(수평 이동) · 리드아웃 텍스트 `◈ BRONCHUS // X-RAY 01 · PULSE nn BPM // SYNC nn%`.
- **성능**: 정적 캐시 + 패스 병합 + 전장(배틀)에서는 상단/하단 HUD 뒤를 제외한 **region(x0,y82,w390,h536) 클립** 렌더 → 헤드리스 390×800@2x에서 **전투 유휴 61fps**(v1과 동일), 타이틀 62fps.
- 아레나 안쪽: **`drawVesselFloor`**(중심 광원·가장자리 어둠 그라디언트 캐시 + 흐르는 혈류 스트리크 7) · **`drawArenaFrameV2`**: 기존 먹선/점선 테두리 위에 **가산 네온 림 라이트(굵은 7~11px 글로우 + 1.6px 코어)** 와 테두리를 도는 **맥박 네온 점 3개(가산 글로우 스프라이트)**.
- **4색 바이오 팔레트** `PAL`: bronchus(시안 `#22e0ff`·민트 `#8dffb0`) / valve(크림슨 `#ff2f55`·`#ff8fa3`) / synapse(일렉트릭 퍼플 `#9a6bff`·`#56d6ff`) / marrow(골드 `#ffe066`·`#ffb84d`). 심박 주기 beat 0.92 / 0.81 / 1.06 / 0.96s.
- 타이틀 `drawTitleSceneV2`: 퍼플 터널 + 집중선 + 3색 슬래시 아크(가산 2패스) + **펄스·볼트 홀로 초상 패널** + 궤도 변종 5 + 대시 닥터(가산 트레일 + 잔상 3 + 글로우) + 전경 적혈구 + 하단 ECG 흐름선.
- 진엔딩 `drawEndingSceneV2`(370×150): 골드 터널 + 새벽빛 그라디언트 + 별 22 + **6인 초상(볼트·이도윤·박서연·최민재·노아·펄스, 각 글로우·보빙)** + 안정 ECG 스트립.

### 11-2. 가산 합성 글로우 & 림 라이트

- `drawGlow(ctx,x,y,r,hex,a)`: 96×96 라디얼 글로우 스프라이트(색상별 캐시)를 `globalCompositeOperation='lighter'`로 스케일 블릿. `shadowBlur` 사용 없음.
- 적용: 변종(반경 2.5r·심박 사인), 보스(2.7r), 플레이어(2.7r), 파티클 `flash`, 충격파/아크 끝점, 타이틀/엔딩/초상.

### 11-3. CHAIN DETONATE 임팩트

1. **RGB 색수차/글리치 후처리** `applyGlitchFX` — 메인 캔버스를 오프스크린 `fxBuf`에 1회 복사 → `lighter`로 좌우 `±(3+ab×8)px` 고스트 블릿(RGB 분리) + 글리치 슬라이스 4줄(수평 조각 난수 이동·적/청 가산 바). `G.aber`/`G.glitch` 실시간 감쇠.
2. **연쇄 아크 번개 체인** `drawArcLightning` — 폭발 지점→첫 대상→다음 대상…(최대 6) + 마지막→보스. 3패스(외곽 가산 글로우·컬러 코어·화이트 심) 지그재그. 마커 `G.arcs[]`(delay·dur).
3. **쇼크웨이브 왜곡 링** — parts `shock`(가산 3중 링: 3+14a 굵은 글로우 → 1.4+4a 코어 → 화이트 링) · `ripple`(회전 점선 링) · `flash`(글로우 폭발).
4. **슬로모 잔상 터널** `drawSlowmoTunnel` — `G.slow>0` 동안 아레나 중심에서 퍼지는 스트리크 18(2패스) + 시간 정지 리플 링 2. 슬로모 바(상·하단 검은 띠)와 함께.
5. **배너 크로마** — `CHAIN DETONATE!`/`OVERDRIVE!!` 텍스트에 좌우 `±(3.5+gl)`px 적/청 가산 고스트 + 화이트 오프셋.
6. **대시 킥 잔상 리본** `drawDashRibbon` — 트레일 점들을 잇는 가산 그라디언트 리본(굵기 2~13px) + 화이트 코어 + 끝점 글로우. 기존 잔상(ghost) 최대 12개와 병행.

### 11-4. 실시간 ECG

- `ecgWave(p)` — P파(0.12) · Q딥(0.225) · R스파이크(0.25) · S딥(0.275) · T파(0.44) 가우시안 합성.
- `drawECG(ctx,w,h,t,{bpm,color,flat,spike})` — 그리드 8px + 2패스(글로우/코어) 트레이스 + 끝점 점.
- **HUD `#ecgCv`**(66×17 CSS · 132×34 버퍼, HUD 3행 gauge와 WAVE 칩 사이): BPM = 68 + stage×6 + 보스(8+phase×6) + (1−HP%)×34 + 피격 시 +22 · 색: HP<30% 레드 · 체인 색 · 기본 라임 · `flat=피격`, `spike=aber`. BPM 수치 표시.
- **스토리 캔버스 스트립**과 **배경 하단 흐르는 전조 라인**(비컴팩트)에도 동일 함수 사용.

---

## 12. 사운드 (v1.0 동일 — `window.DrVoltSFX`)

- E minor 148 BPM 인더스트리얼 브레이크비트×글리치 칩 BGM(title/battle/boss, 4스테이지 리드 패턴) · SFX 25종 · 볼륨/음소거/duck · Web Audio 전용(외부 음원 0). v2는 기존 SFX를 그대로 사용(선택지 선택 시 `select`+`unlock`).

## 13. 화면 · HUD

- **타이틀**: v2 어트랙트 씬 + 킥커 "POINT STUDIO · ULTRA #011 · v2.0" · 태그 "4막 메디컬 SF 스릴러 × 혈관 다이빙 3색 연쇄 폭파 RPG" · 칩(4막 54컷 스토리 / 초상화 7인·ECG / 선택 분기·진엔딩 / 변종 보스 4종 / 도감 16종) · 기록 3종 · 출격/도감/소리.
- **환자 차트**: 환자 카드 4장(잠김 🔒) — 이모지 대신 **초상화 캔버스 40px**(정화 완료 시 smile, 미완료 calm) · 나노나이트/도감/무한 최고 · 튜닝/도감/무한 변이/타이틀.
- **전투 HUD**: 1행 장기 칩·환자·❚❚ / 2행 HP·나노나이트 / 3행 연쇄 게이지·**ECG 캔버스+BPM**·WAVE 칩 / 보스 바.
- **하단 컨트롤 바**: OVERDRIVE · 3색 백신 버튼 · 힌트.
- **스토리 오버레이**: kicker/제목 배지 · 캔버스 · 발화자 칩 · 대사 · **선택지 목록(`#storyChoices`)** · 진행 `n / 총 · 공명 N` · 건너뛰기/다음.
- **엔딩 카드**: TRUE ENDING · 6인 초상 씬 · "환자 넷, 하나의 코드 / 진실이 정화됐다" · «므네모-0» 후일담 3줄 · **#endTrust 공명 배지** · ♾ 무한 변이 해금 · 무한 변이 도전/환자 차트로.
- **DEV 드로어**: 기존 + "스토리 장면 점프 (4막 54컷)" 7버튼.
- 모든 패널 390px 가로 넘침 0 · document scrollWidth 390 (v1과 동일).

## 14. 무한 변이 모드 · 랭크/보상 (v1.0 동일)

- 해금: 4장 정화(또는 DEV). 웨이브 `idx`: 변종 `min(11, 3+⌊0.7×idx⌋)`, HP ×(1+0.085idx), 속도 ×min(1.5, 1+0.022idx). 3웨이브마다 장기 배경 순환. **5웨이브마다 보스 러시**(위스프링→펌프→크라켄→아비소스, HP 0.62×(1+0.11×회차)), 격파 후 계속. 사망/포기 결과: 도달 WAVE·점수·최고 점수·돌파 보너스 ⌊waveIdx×12⌋ ⬢. 랭크 ≥20 S · ≥12 A · ≥6 B.
- 스테이지 랭크: `0.45×HP% + 0.30×min(1, par/t) + 0.25×min(1, det/(2+stage))` → S≥0.82 · A≥0.62 · B≥0.42 · C. 보상: 정화 150/200/280/400 + 등급 120/70/35/15 + 첫 정화 150/200/280/400.

---

## 15. 🛠️ DEV 패널 & 에셋 훅 (v2)

- 여는 법: `?dev=1` 자동 · 🛠️ 버튼 · 백틱.
- **추가 액션**: `sceneIntro`(프롤로그) · `sceneAct0`~`sceneAct3`(1~4막 스토리) · `sceneTrue`(진엔딩) · `trustMax`(공명 12) — 클릭 시 드로어 닫고 해당 스토리 오픈.
- 기존 액션 전부 유지: `stage0~3`, `boss0~3`, `god`, `gauge`, `coins`, `codexAll`, `tuneAll`, `unlockAll`, `heal`, `waveSkip`, `bossKill`, `endless`, `speed05/1/2/3`, `resetAssets`, `reset`.
- 상태줄: `… trust=N` 추가, `geom`에 `storyLines 55 · storyChoices 12 · maxTrust 12 · portraits 7` 추가.
- `state().story`: `{ key, idx, len, who, name, char, emotion, ecg, text, next, choices[], chosen, trust, choiceLog, reply }`.
- `state()`: `aber`, `glitch`, `arcs` 추가. `window.DV.MAX_TRUST = 12`.
- **`window.__game` 추가**: `storyChoose(i)`, `storyChoices()`, `trust()`, `storyNext/storySkip/openStory`(기존) — 기존 API 전부 유지.
- **`window.__assetHooks` / `POINT_ASSET_SWAP`** (v1과 동일 동작): `apply/reset/summary/resolveUrl`, 이미지 오버라이드→배경(전투 drawBattle 배경 위 0.92 알파), FX→아레나 링+칩, 오디오→SFX 교체, 코드→`DrVoltSprites/DrVoltSFX` 교체, postMessage 수신.
- **저장 키**: `drVoltUltra_v2` — `{ v:2, cleared[4], best[4], maxUnlocked, nanites, tuning, codex, endlessUnlocked, endlessBest, endlessWaveBest, seen{}, totalKills, totalDetonations, plays, lastColor, sound, trust, choiceLog{}, trueEndingSeen }`.

---

## 16. 파일 · 에셋 구성

| 파일 | 크기 | 내용 |
|---|---|---|
| `games/011-dr-volt-v2.html` | 368,042 B · 6,139줄 | **v2.0 단독 실행 게임**(외부 요청 0) — DrVoltSprites(v1) + DrVoltSpritesV2 확장 + DrVoltSFX + core + UI 인라인 |
| `games/011-dr-volt-ultra.html` | 278,022 B · 4,829줄 | v1.0 원본 **보존**(무수정, sha256 965917f9…) |
| `assets/images/ultra-011-v2.webp` | 1280×720 | v2.0 16:9 썸네일 — 데스크톱 캐비닛 CHAIN DETONATE(색수차·쇼크웨이브·슬로모 터널) |
| `assets/images/ultra-011.webp` | 1280×720 | v1.0 썸네일 보존 |
| `assets/code/dr-volt-sprites.js` · `dr-volt-sfx.js` | v1 그대로 | 공용 코드 에셋(데모 2종 포함) — v2는 HTML 내장 확장 모듈 사용 |
| `docs/011-dr-volt-ultra-gdd.md` | 이 문서 | v2.0 GDD |

- v2 소스: `/workspace/011-v2-work/` (`base-v1.html`, `v2_sprites.js`, `story_v2.js`, `build.py`, `smoke_v2.py`, `shots_v2.py`, `results_v2.json`, `smoke.log`)
- 스크린샷: `/workspace/browser/ultra-v2/011-title.png`(780×1600) · `011-story.png` · `011-play.png` · **`011-thumb-16x9.png`(1280×720)** + `011-detonate.png` `011-dash.png` `011-boss.png` `011-ending.png` `011-map.png` `011-dev.png` `011-story-pulse.png` `011-story-doyoon.png` `011-story-reply.png` `011-story-ending.png` `011-desktop-title.png`

---

## 17. 검증 결과 (2026-12-30)

**Playwright 기능 검증 85 / 85 PASS** — `/workspace/011-v2-work/smoke_v2.py` → `results_v2.json` / `smoke.log`

- **모바일 390×800 @2x**: 콘솔/페이지 오류 **0** · 외부 요청 **0** · 가로 넘침 **0**(document/body scrollWidth 390) · 타이틀 캔버스 비공백.
- **데이터**: geom 4 장기 · 4 보스 · 변종 9 · 튜닝 4 · 도감 16 · 스토리 10장면 · 기본 55줄 · 선택지 12 · maxTrust 12 · portraits 7. v2 스프라이트 API 12종 존재.
- **스토리/선택지**: 프롤로그 6줄 → 2번째 줄 펄스(char pulse·alert·ecg alert·who pulse) → 선택 줄에서 A/B 버튼 표시·`다음` 숨김·`storyNext` 차단 → B 선택 시 **trust +2** · 응답 줄 삽입(len 7) · choiceLog['intro:5']=1 · 진행 표시 "공명 2" → 종료 → 맵(seen.intro) · 잠긴 카드 토스트 차단.
- **1막**: s0 5줄·선택지 2 → A 선택(trust 4·smile 응답) → 출격 → playing wave 1/4 · ECG HUD 캔버스 비공백.
- **전투**: 3색 버튼/키(R/G/B) · 벽 반사(run.bounces·vx 반전) · 매치 킥(체인 1/3→2/3→3번째 **CHAIN DETONATE**: slow 0.93·aber 0.46·glitch 0.24·arcs 3·detonateCount 1) → 슬로모·색수차·글리치 0 복귀 · 미스매치(체인 리셋) · 게이지 100 OVERDRIVE 버튼 ready → 발동(게이지 0·overdriveT·overdrives 1·aber>0·arcs≥1).
- **일시정지/사운드**: 일시정지 오버레이·소리 OFF/ON·계속하기.
- **보스**: DEV boss0 → bossIntro+banner(위스프링) → boss 페이즈·보스바 P1 → HP 45%+데미지 → P2 전환·aber>0 → 격파 → 결과(win·rank A·NEW BEST·보상 460⬢) → 다음 환자 → c0 4줄 → 맵(cleared[0]·maxUnlocked 1).
- **튜닝/도감**: 4카드·vaccine Lv1 구매(80⬢·kickDmg 22.3) · 도감 16카드·보스 해금 반영.
- **DEV**: 스토리 점프 버튼 7개 · sceneAct2 → s2(6줄)·드로어 닫힘 · s2 선택지에서 키 `1` 선택(trust +2·pulse warm 응답) · sceneTrue → 진엔딩(8줄·kicker TRUE ENDING) · 선택지 A(pulse warm 응답·len 9) → 엔딩 카드(screen ending·trueEndingSeen·"치료 판단 공명 8 / 12 · 신뢰도 67%"·엔딩 캔버스 21,382 밝은 픽셀).
- **저장 지속**: 새로고침 후 trust·choiceLog·trueEndingSeen·cleared·seen·tuning 확인.
- **치트/무한**: unlockAll·codexAll(+32%)·tuneAll(HP 190·반사 4)·trustMax(12)·coins(+5000) · 맵에서 무한 변이 시작 → waveSkip×4(waveIdx 4) → 웨이브 5 클리어 → **보스 러시(위스프링 298HP)** → 격파 후 **웨이브 6 계속** → 포기 결과(도달 웨이브 6·보너스).
- **에셋 훅**: 이미지(dataUrl) 오버라이드 → assetBg 로드 · FX 슬롯 1 · postMessage POINT_ASSET_SWAP 교체(overrides=fx2) · reset 원복.
- **DEV reset** → 기본 세이브(타이틀·trust 0·nanites 0).
- **`?dev=1`**: 자동 열림 · stage3 점프(골수 코어 5웨이브) · speed×2·god · bossKill → bossDead · 오류 0.
- **데스크톱 1280×800**: desk 모드 · 좌우 패널 292px · 스테이지 x=445 중앙 · 넘침 0 · Enter 시작 → 스토리 · Esc 스킵 → 전투 · ArrowUp+Space 대시(vy −980) · G 색 전환 · Esc 일시정지 · 백틱 DEV 토글 · 마우스로 선택지 표시(박서연 2지선) · 오류 0 · 외부 요청 0.
- **프레임(헤드리스 390×800@2x, SwiftShader 소프트웨어 렌더)**: 타이틀 62fps · 전투 유휴 **61fps**(v1과 동일) · CHAIN DETONATE 순간 버스트 39fps(색수차 후처리 구간 0.4s; v1 동일 조건 51fps). 정적 레이어 캐시·패스 병합·region 클립 최적화 후 수치(최적화 전 33fps → 61fps).
- **라이브(GitHub Pages, 2026-12-30)**: `https://redtreesun.github.io/point/games/011-dr-volt-v2.html` **HTTP 200** · `assets/images/ultra-011-v2.webp` 200 · 라이브 검증 **11/11 PASS**(`/workspace/011-v2-work/live_v2.py` — games.json 011 v2.0·changelog [v2.0, v1.0]·총 100개, assets.json ultra-011-v2 추가·ultra-011 보존 총 220개, docs.json GDD v2.0, 라이브 게임 타이틀·펄스 스토리·선택지 trust 2·스테이지 1 웨이브·ECG HUD·CHAIN DETONATE aber/arcs/slow·오류 0·외부 요청 0·가로 넘침 0) · 로컬 허브 카드(v2.0 ULTRA·ultra-011-v2.png) & `#play=011-pharmacy` iframe 로드(타이틀·오류 0) 확인.

## 18. 밸런스 노트 · 알려진 한계

- **난이도·수치는 v1.0 그대로** — 변경 없음. v2 추가 요소(trust/공명)는 전투력에 영향 없는 서사 지표.
- **한계**: 헤드리스 Chromium 소프트웨어 렌더에서만 검증(GPU 기기 실측 미측정). 색수차 후처리(`applyGlitchFX`)는 캔버스 전체 1회 복사 + 가산 블릿 2회로 DETONATE/OVERDRIVE 순간에만 동작 — 저사양 기기에서는 해당 0.4초 구간 프레임 저하 가능.
- **코드 에셋(`dr-volt-sprites.js`/`dr-volt-sfx.js`)은 v1.0 버전 유지** — v2 확장 그래픽 모듈(`DrVoltSpritesV2`)은 `011-dr-volt-v2.html` 내장(단독 실행·외부 요청 0). `assets.json`에는 v2 썸네일 `ultra-011-v2`를 신규 등록, `ultra-011`·코드 에셋 항목은 v1.0 보존.
- **초상화 크기**: 맵 카드에서는 40px로 축소되어 세부 묘사(배지·산소관 등)는 윤곽 위주로 보인다. 스토리(112px)·엔딩(54~62px)·타이틀(74px)에서 온전히 보인다.
