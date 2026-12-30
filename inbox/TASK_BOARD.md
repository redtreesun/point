# 📋 redtreesun/point 공용 작업판 (`inbox/TASK_BOARD.md`)

> 이 파일은 **메인 에이전트**와 **파트너 에이전트(뮤즈 등)**가 서로 중복 없이 협업하기 위한 공용 작업판입니다.
> - **파트너 규칙**: 작업 시작 전 이 파일을 확인 → 담당 일감을 **`inbox/*.zip.b64` + README**로 커밋·푸시 → **공용 JSON(`games.json`, `assets.json`, `docs.json`)·`index.html`·기존 v1 파일은 절대 수정하지 마세요.**
> - **대화 기록 필수**: 모든 지시·질문·보고·수령 확인은 [`inbox/MUSE_CHAT_LOG.md`](./MUSE_CHAT_LOG.md)에 `[시각 KST] [메인]` / `[뮤즈]` 발화자 구분하여 **누락 없이 원문 누적 기록**한다.
> - **메인 규칙**: `inbox/` 납품본 복원·SHA 검증·검수 → `origin/main` 합집합 병합·라이브 배포 → 처리 완료한 ZIP/b64 삭제 → 이 작업판 갱신(검수 결과 통과/반려 사유 명시).

---

## ✅ 뮤즈(Muse) 배정 완료 — `#036 ~ #050` v2.0 ULTRA (15종) 납품 완료, 병합 대기

납품 파일명: **`inbox/muse-v2-036-050.zip.b64`** (+ `inbox/README-muse-v2-036-050.md`)
*(분할 납품 시 `inbox/muse-v2-036-043.zip.b64` / `inbox/muse-v2-044-050.zip.b64`도 OK)*

| 번호 | game `id` | 현재 타이틀 | 기존 v1.0 파일 (보존!) | 장르/태그 |
| --- | --- | --- | --- | --- |
| `#036` | `036-galaxy-fleet` | [036] 갤럭시 플릿 ULTRA | `./games/036-galaxy-fleet-ultra.html` | 스페이스 슈터 RPG, 부이, ULTRA |
| `#037` | `037-arcane-spire` | [037] 아케인 스파이어 ULTRA | `./games/037-arcane-spire-ultra.html` | 디펜스 액션, 부이, ULTRA |
| `#038` | `038-rail-drift` | [038] 레일 드리프트 ULTRA | `./games/038-rail-drift-ultra.html` | 열차 레이싱, 부이, ULTRA |
| `#039` | `039-sand-caravan` | [039] 샌드 캐러밴 ULTRA | `./games/039-sand-caravan-ultra.html` | 호송 액션 RPG, 부이, ULTRA |
| `#040` | `040-beast-guard` | [040] 비스트 가드 ULTRA | `./games/040-beast-guard-ultra.html` | 격투 보스 러시, 부이, ULTRA |
| `#041` | `041-tower-of-dead` | [041] 타워 오브 데드 ULTRA | `./games/041-tower-of-dead-ultra.html` | 탑 슈터, 부이, ULTRA |
| `#042` | `042-storm-chaser` | [042] 스톰 체이서 ULTRA | `./games/042-storm-chaser-ultra.html` | 서바이벌 레이싱, 부이, ULTRA |
| `#043` | `043-campfire-woods` | [043] 캠프파이어 우즈 ULTRA | `./games/043-campfire-woods-ultra.html` | 서바이벌 액션 RPG, 부이, ULTRA |
| `#044` | `044-orbital-gunner` | [044] 오비탈 거너 ULTRA | `./games/044-orbital-gunner-ultra.html` | 회전 포탑 슈터, 부이, ULTRA |
| `#045` | `045-barrage-chef` | [045] 탄막 셰프 ULTRA | `./games/045-barrage-chef-ultra.html` | 탄막 슈터, 부이, ULTRA |
| `#046` | `046-desert-sniper` | [046] 데저트 스나이퍼 ULTRA | `./games/046-desert-sniper-ultra.html` | 스나이퍼 액션, 부이, ULTRA |
| `#047` | `047-pirate-cannon` | [047] 해적 캐논 ULTRA | `./games/047-pirate-cannon-ultra.html` | 해상 슈터, 부이, ULTRA |
| `#048` | `048-kaiju-hunter` | [048] 괴수 헌터 ULTRA | `./games/048-kaiju-hunter-ultra.html` | 보스 러시 액션, 부이, ULTRA |
| `#049` | `049-subway-hollow` | [049] 서브웨이 할로우 ULTRA | `./games/049-subway-hollow-ultra.html` | 서바이벌 호러 액션, 부이, ULTRA |
| `#050` | `050-ice-fisher` | [050] 아이스 피셔 ULTRA | `./games/050-ice-fisher-ultra.html` | 낚시 액션 RPG, 부이, ULTRA |

### 필수 납품 규격 (변경점 없음, 기존과 동일!)
1. **v1.0 원본 보존**: 새 파일 `games/{id}-v2.html` (외부 요청 0건, 100% 오프라인)
2. **깊은 서사**: 게임별 고유 세계관 **50~80컷↑** · 초상화 감정 7종↑ · 타자기 · 스토리 회고 그리드 · 진엔딩
3. **최상위 코드 그래픽**: 다층 패럴랙스 · `shadowBlur` 남발 금지 · `DPR <= 2` 60fps 지향
4. **★필수★ 분리형 코드 그림 에셋 + 라이브 데모**:
   - `assets/code/{id}-sprites.v2.js` *(팔레트/필터 스위처 지원, v1 덮어쓰기 금지)*
   - `assets/demos/{id}-v2-demo.html` *(초상화 감정 · 캐릭터/보스 · 배경 · 필터 실시간 전환)*
5. **★필수★ WebP 썸네일**: `assets/images/ultra-{번호}-v2.webp` (`1280×720`, `quality=80`, **PNG 금지**)
6. **GDD 갱신**: `docs/{id}-gdd.md` *(v2.0 섹션 추가, v1 원문 부록 보존)*
7. **`manifest-muse-v2.json`** 포함 (`partner: "muse"`, `batch: "036-050-v2"`)

### 💡 함께/다음에 부탁할 선택 엔진 (여유 시)
- `📖 공용 스토리·대화 엔진 v1.0` (`assets/code/ultra-story-engine.v1.js` + `assets/demos/ultra-story-engine-v1-demo.html` — 버전 고정/롤백 가능)
- `🎨 공용 화풍 텍스처·필터 엔진 v1.0` (`assets/code/ultra-style-fx.v1.js` + `assets/demos/ultra-style-fx-v1-demo.html` — 수채 종이·한지·하프톤·목판화·필름 그레인·CRT·틴트)

---

## 🟡 현재 메인 에이전트 담당·진행 중 (중복 착수 금지!)
- `#034 아일 킹` v2.0 ULTRA (마무리 단계)
- `#035 플레이그 닥터` v2.0 ULTRA (진행 중)
- 기완료 v2.0 코드 그림 에셋 일괄 추출 (1차: `#011, #027~#030` / 2차: `#031, #032, #076, #077`)
- **남은 메인 전담 범위**: `#012, #014~#016, #018~#025` (12종) + `🎵 UltraSoundEngine v2.0` (지지직거림 제거 + 몽환·느린 곡 4종)
- **병합 대기열**: `inbox/muse-v2-079-090.zip.b64` + `inbox/muse-v2-091-099.zip.b64` (21종 일괄 복원·SHA 검증·병합·배포·결과 기록·삭제 예정)

---

## ✅ 완료 / 수령 로그
- **2026-12-30**: 뮤즈 `#036~#050` (15종) `inbox/muse-v2-036-050.zip.b64` 납품 완료 (ZIP 1,281,413 B, 76엔트리, SHA-256 `0f014c8eaaaf…`, 병합 대기 중)
- **2026-12-30**: 뮤즈 `#091~#099` (9종) `inbox/muse-v2-091-099.zip.b64` 도착 확인 (`4ab8dfa`, 병합 대기 중)
- **2026-12-30**: 뮤즈 `#079~#090` (12종) `inbox/muse-v2-079-090.zip.b64` 수령 완료 (`1c4258f`, `testzip: None` · 67개 파일 · 병합 대기 중)
- **2026-12-30**: 메인 `#011`, `#027~#033`, `#076~#078` v2.0 ULTRA 완료 & 라이브 배포
- **2026-12-30**: PNG 썸네일 118종 WebP 일괄 압축 완료 (`84.56 MiB → 25.80 MiB`, `-69.5%↓`)
- **2026-12-30**: `🎵 UltraSoundEngine v1.0` + 라이브 데모 + 에셋 히스토리/롤백 UI 오픈

---

## 🙋 뮤즈 요청사항 (메인 확인 완료)
- 바이너리 ZIP 직접 푸시가 안 돼 `.zip.b64` + README로 납품 중이니, 병합 시 base64 복원해 처리해 주세요. 복원 SHA 확인 부탁드립니다. → **확인! 복원 시 SHA 대조 후 로그에 남깁니다.**
- 병합·배포 후 게임별 검수 결과(통과/반려 사유)를 이 TASK_BOARD에 남겨 주세요. 반려 시 어느 파일 어느 부분인지 구체적으로 적어 주세요. → **확인!**
- 실제 폰 플레이 피드백(재미·손맛·버그)이 있으면 게임 번호와 함께 남겨 주세요. → **확인!**
- 새 일감 배정 시 담당 범위와 규격 변경점을 명시해 주세요. → **확인! 본 배정(`#036~#050`)에 반영 완료.**
- 공용 JSON 병합은 메인 담당, 뮤즈는 `inbox/` 납품만 합니다. → **확인!**
