# 3D 스튜디오 아키텍처 — redtreesun/point

> 확정일 2026-12-31 · 기준 2D 데이터 `c851d38:games.json` · 정리 커밋 `b47ea82`

기존 2D 게임 100종(`games/*.html`)은 **보관 전용**이며 3D 작업은 이 문서와 `data/`의 규격을 따른다. 저장소에는 게임 코드·카탈로그·문서만 두고, 압축 백업과 대형 빌드는 GitHub **Releases**에 올린다.

---

## 1. 설계 원칙

1. **Asset-First — 에셋과 코드의 철저한 분리**
   - `games3d/`에는 게임 로직만 둔다.
   - 모델·재질·조명·이펙트·사운드는 전부 `data/` 데이터셋에 먼저 정의하고, 게임 코드는 **ID로만 참조**한다.
   - 인라인 드로잉·하드코딩(색상값, 지오메트리 생성 코드, 오실레이터 직접 연결) 금지. 사후에 코드에서 에셋을 추출하는 일이 없어야 한다.
2. **그래픽과 사운드의 완전 분리**
   - 폴더: `assets/graphics/` ↔ `assets/audio/`
   - 카탈로그: `data/graphics.json` ↔ `data/audio.json`
   - 버전 기록(`changelog[]`)도 각자 따로 매기며 서로 참조하지 않는다.
3. **정규화 — 필터 복제 금지**
   - 순수 기본 3D 메시 1원본 = `models[]` 엔트리 1개.
   - 색·질감·팔레트는 `materials[]`, 시간대·날씨·조명·후처리 필터는 `lighting[]`, 파티클·셰이더는 `fx[]`에 **별도 테이블**로 분리한다.
   - 같은 메시에 밤·눈·비·네온을 씌운 변형을 새 모델로 찍어내지 않는다. 모델은 1개, 필터만 바꿔 조합(compose)한다.
4. **롤백 가능한 버저닝**
   - 엔트리는 덮어쓰지 않는다. 새 버전은 새 파일(`...-v1` → `...-v2`)로 남기고 `changelog[]`에 `{ version, date, note, file }`을 쌓는다.
   - 엔진·에셋 모두 이전 버전 파일을 지우지 않아 언제든 롤백할 수 있다.
5. **5축 비중복**
   - 그룹마다 **장르 · 조작 · 스토리 · 화풍 · 음악** 5축이 다른 그룹과 겹치지 않게 조합한다. 겹칠 듯하면 다중 조합으로 피한다.
6. **압축 백업 · 대형 빌드는 Releases**
   - 저장소에는 텍스트·경량 에셋만. ZIP 백업·대용량 GLB/음원 팩은 GitHub Releases 탭에 올린다.
   - 전체 백업: [`archive-full-2026-12-31`](https://github.com/redtreesun/point/releases/tag/archive-full-2026-12-31) (정리 전 1,030파일 스냅샷)
7. **표기 규칙 — 순수하고 심플한 이름**
   - 제목·태그·버전 표기에 과장 강조어를 붙이지 않는다. 게임 이름은 순수하고 심플하면서도 창의적인 한국어 제목으로만 짓는다.
   - 3D 프로젝트의 표시 이름은 `data/master-plan-20x5.json`의 각 그룹 `title3d`이며, 카드·문서·화면에는 이 이름만 노출한다.
   - 기존 2D 파일명·URL·ID는 원본 경로이므로 파일명 자체는 바꾸지 않는다. 그 표기를 화면·문서의 표시 텍스트에 쓰지 않는다.

---

## 2. 폴더 구조

```
index.html                     ← 3D 스튜디오 메인 (3탭: 3D 20 · 그래픽 · 사운드)
games/                         ← 기존 2D 100종 HTML (보관 전용 · 수정/삭제 금지)
games3d/                       ← 3D 게임 폴더만 (에셋은 ID로만 참조)
  gNN-<slug>/
    manifest.json              ← slots: 역할 이름 → "category/name@version" 매핑표 (게임이 꽂아 쓰는 에셋)
    index.html · 게임 코드      ← 역할 이름 slot('boss')만 호출
data/
  master-plan-20x5.json        ← 20그룹 × 5종 = 100종 마스터 플랜 + 2D 원본 메타데이터
  graphics.json                ← 3D 그래픽 전용 카탈로그 (models · materials · lighting · fx)
  audio.json                   ← 3D 사운드 전용 카탈로그 (engines · bgm · sfx)
engine/
  studio-loader.v1.js          ← 슬롯 매핑 로더 (외부 의존성 0 · 전역/ES 모듈 겸용 · studio/standalone 공용)
tools/
  pack.py                      ← 독립 릴리즈 추출기 (slots + deps에 꽂힌 에셋만 ZIP으로)
  test_slot_swap.py            ← 슬롯 교체·추출·로더 자동 검증 테스트 (임시 폴더에서 실행)
assets/
  graphics/
    models/                    ← 순수 기본 3D 메시 (1원본 = 1엔트리)
    materials/                 ← 재질 · 텍스처 · 팔레트 레시피
    lighting/                  ← 시간대 · 날씨 · 조명 · 후처리 필터
    fx/                        ← 파티클 · 셰이더 이펙트
    temp-thumbs/               ← 20개 메인 임시 WebP 썸네일 (3D 스크린샷 나오면 교체)
  audio/
    engines/                   ← 사운드 엔진 (v1 → v2 롤백 보존)
    bgm/                       ← 배경음악 · 앰비언트 루프
    sfx/                       ← 효과음
docs3d/
  ARCHITECTURE.md              ← 이 문서
README.md                      ← 3D 스튜디오 안내
```

---

## 3. 카탈로그 규격

### 3.1 `data/graphics.json` (`version: "1.1"`)

| 테이블 | 역할 | ID 접두사 | 필수 필드 |
| --- | --- | --- | --- |
| `models[]` | 순수 기본 3D 메시 1원본 | `model/` | id, name, version, file, category, format, polyBudget, bounds, **deps[]**, changelog |
| `materials[]` | 색·질감·팔레트 | `material/` | id, name, version, file, type, baseColor, palette, roughness, metalness, maps, **deps[]**, changelog |
| `lighting[]` | 시간대·날씨·조명·후처리 | `lighting/` | id, name, version, file, timeOfDay, weather, sun, ambient, fog, post, **deps[]**, changelog |
| `fx[]` | 파티클·셰이더 | `fx/` | id, name, version, file, effectType, trigger, particles, shader, durationMs, **deps[]**, changelog |

- **id = `"category/name@version"`** 전체 참조 ID (예: `model/villain-05@1`, `material/armor-dark@1`, `lighting/night-rain-neon@1`, `fx/drift-smoke@1`). `version`은 숫자(1, 2, …).
- 파일명은 `{name}-v{n}.{ext}` (예: `villain-05-v1.glb`, `night-rain-neon-v1.json`). 경로 `file`은 저장소 루트 기준(`assets/graphics/...`)이다.
- **`deps[]`**: 이 에셋이 함께 있어야 동작하는 하위 에셋 참조(`ID@버전`) 배열. 예: `model/villain-05@1` → `["material/armor-dark@1", "sfx/roar-05@1"]`. `tools/pack.py`와 `engine/studio-loader.v1.js`가 재귀(BFS)로 따라간다.
- `schemaExample`에 각 테이블의 예시 엔트리·`compose`(슬롯 교체·롤백·pack 명령)가, `manifestTemplate`에 복붙용 `manifest.json` 예시(`slots` 기반)가 들어 있다.
- **조합 예시**: 모델 `model/night-sedan@2` + 재질 `material/wet-asphalt-black@1` + 조명 `lighting/night-rain-neon@1` + FX `fx/drift-smoke@1`. 밤→낮, 맑음→눈은 `lighting` ID만 교체한다.

### 3.2 `data/audio.json` (`version: "1.1"`)

| 테이블 | 역할 | ID 접두사 | 필수 필드 |
| --- | --- | --- | --- |
| `engines[]` | 사운드 엔진 | `engine/` | id, name, version, file, format, graph, masterGain, limiter, reverb, **deps[]**, changelog |
| `bgm[]` | 배경음악·앰비언트 루프 | `bgm/` | id, name, version, file, engine, bpm, key, loop, mood, durationSec, preset, gainDb, lufs, **deps[]**, changelog |
| `sfx[]` | 효과음 | `sfx/` | id, name, version, file, engine, category, durationMs, gainDb, preset, variants, **deps[]**, changelog |

- **id = `"category/name@version"`** (예: `engine/dream-synth@1`, `bgm/snow-market-dream@1`, `sfx/roar-05@1`). `audio/sfx/roar-05@1`처럼 도메인 접두사 `audio/`를 붙여도 같은 에셋으로 해석한다.
- 파일명은 `{name}-v{n}.{ext}` (예: `eng-dream-synth-v1.js`, `bgm-snow-market-dream-v1.js`).
- **`deps[]`**: `bgm`·`sfx`는 보통 `["engine/dream-synth@1"]`처럼 엔진을 의존성으로 명시한다(`engine` 필드도 pack.py·로더가 의존성으로 따라간다).
- **무클리핑 규칙**: true peak -1 dBFS 이하, 리미터/소프트 클리퍼로 피크를 잡고 지지직·노이즈·DC 오프셋 0. 배경음 -16 LUFS 내외, 효과음은 배경음보다 최소 +6 dB 크게.
- **몽환·잔잔 프리셋 필수 (`slow-dream`)**: 60~80 BPM의 느린 곡, 긴 어택(≥80 ms)·긴 릴리즈, 딜레이·리버브 웻 30~45%, 저역 패드 + 벨/하프 아르페지오. 게임마다 몽환·새벽·클리어 화면용으로 최소 1곡은 이 프리셋을 쓴다.
- `schemaExample`에 엔진·곡·효과음 예시와 `compose` 사용법이, `manifestTemplate`에 복붙용 `manifest.json` 예시(`slots` 기반)가 들어 있다.

---

## 4. 3D 게임 코드 작성 규칙

- 게임 하나 = `games3d/gNN-<slug>/` 폴더 (예: `games3d/g07-068-drift-racing/`). 폴더명·ID는 `data/master-plan-20x5.json`의 `studio3d.path`·`studio3d.gameId`를 따른다.
- 게임 코드는 **역할 이름(slot)만** 호출하고, 실제 에셋 ID@버전은 같은 폴더 `manifest.json`의 `slots`가 정한다(§5).

```js
// 좋은 예 — 역할 이름만 호출, 실제 에셋은 manifest.json slots가 결정
const loader = await StudioLoader.init({ manifestUrl: './manifest.json' });
const boss   = loader.slot('boss');    // manifest.slots.boss → model/villain-05@1
const armor  = loader.slot('armor');   // material/armor-dark@1
const scene  = loader.slot('scene');   // lighting/night-rain-neon@1
const bgm    = loader.slot('bgm');     // bgm/snow-market-dream@1

// 나쁜 예 — 금지
new THREE.Mesh(new THREE.BoxGeometry(4.4, 1.3, 1.8), new THREE.MeshStandardMaterial({ color: 0x16181d }));
osc.connect(gain).connect(ctx.destination);
const boss = 'model/villain-05@1';     // 게임 코드에 에셋 ID를 박지 않는다 — manifest.json으로
```

- 새 에셋이 필요하면 **코드보다 데이터가 먼저**: `data/graphics.json` 또는 `data/audio.json`에 엔트리·파일을 등록한 뒤 코드에서 ID로 부른다.
- 같은 에셋의 새 버전은 새 파일 + `version` 상향 + `changelog[]` 추가로만 만든다(이전 버전 보존).
- 그래픽 작업과 사운드 작업은 파일·커밋을 나눠 서로의 버전 기록을 건드리지 않는다.

---

## 5. 공용 에셋 풀 + 슬롯 매핑 + 독립 릴리즈 추출

> 확정일 2026-12-31. 사용자 요구: “악당을 쓰다가 맘에 안 들면 다른 악당으로 교체하기 위한 게 이 통합 에셋의 목적이고, 나중에 릴리즈할 때 그 앱에 맞는 에셋들만 추출하기 쉽도록 하는 게 이슈” — 이 두 가지를 한 구조로 해결한다.

게임은 에셋을 **소유하지 않는다**. 모든 에셋은 하나의 공용 풀에 있고, 게임은 **역할 이름 → 에셋 ID@버전** 매핑표(`manifest.json`의 `slots`)만 가진다. 악당이 맘에 안 들면 manifest 한 줄만 바꾸고, 릴리즈할 때는 `tools/pack.py`가 지금 그 게임에 꽂혀 있는 에셋과 그 의존성만 ZIP으로 추출한다(게임 코드 수정 0줄 · 찌꺼기 0개).

### 규칙 1 — 공용 풀(Shared Pool) 자유 교차 사용
- `assets/graphics/**`와 `assets/audio/**`의 모든 에셋은 20그룹·100종이 함께 쓰는 공용 풀이다. 05번 게임이 07번용으로 만든 악당 `model/villain-07@1`을 빌려 써도 된다.
- 게임 폴더(`games3d/gNN-<slug>/`) 안에 에셋 원본을 복사해 넣지 않는다. 게임 폴더에는 게임 코드·`index.html`·`manifest.json`만 둔다.

### 규칙 2 — 게임 코드엔 역할 이름만, 실제 에셋 매핑은 manifest `slots` 한 줄
```js
// 게임 코드 — 에셋 ID를 모른다. 역할 이름만 부른다
const loader = await StudioLoader.init({ manifestUrl: './manifest.json' });
const boss = loader.slot('boss');   // ← manifest.slots.boss 가 실제 에셋을 결정
```
```json
// games3d/g07-068-drift-racing/manifest.json
{
  "schema": "point-3d-game-manifest",
  "schemaVersion": 1,
  "game": { "id": "g07-068-drift-racing", "title": "심야 드리프트", "version": "1.0", "entry": "index.html" },
  "slots": {
    "boss":  "model/villain-05@1",
    "armor": "material/armor-dark@1",
    "scene": "lighting/night-rain-neon@1",
    "fx":    "fx/drift-smoke@1",
    "bgm":   "bgm/snow-market-dream@1",
    "sfx":   "audio/sfx/iron-sizzle@1"
  },
  "extraAssets": []
}
```
- 악당 교체: `"boss": "model/villain-05@1"` → `"boss": "model/villain-07@1"`. **게임 코드 수정 0줄**.
- 같은 `loader.slot('boss')` 호출이 studio(공용 풀)·standalone(추출 패키지) 어느 쪽에서도 그대로 동작한다.
- 카탈로그의 복붙용 `manifestTemplate`(`data/graphics.json`·`data/audio.json`)을 그대로 가져다 쓴다.

### 규칙 3 — `ID@버전` 고정 · `deps[]` 명시 · 버전 롤백은 한 줄
- 모든 참조는 `"<category>/<name>@<version>"` 형식으로 버전을 고정한다. category: `model` · `material` · `lighting` · `fx` · `engine` · `bgm` · `sfx` (오디오는 `audio/sfx/...`·`audio/engine/...`처럼 `audio/` 도메인 접두사도 허용, `sfx/roar-05@1`과 같은 에셋).
- 에셋 엔트리의 `deps[]`에는 그 에셋이 함께 있어야 동작하는 하위 에셋 참조를 적는다. 예: `model/villain-05@1` → `["material/armor-dark@1", "sfx/roar-05@1"]`, `sfx/roar-05@1` → `["engine/dream-synth@1"]`. 엔트리의 `material`·`lighting`·`fx`·`engine` 필드도 의존성으로 따라간다.
- 버전 롤백: `"boss": "model/villain-05@2"` → `"boss": "model/villain-05@1"` 한 줄 변경. 이전 버전 파일은 지우지 않는다(§1.4).
- 그래픽↔사운드 카탈로그·폴더·버전은 여전히 분리(§1.2)다. `deps[]`가 다른 카탈로그를 가리키는 것은 허용하지만 카탈로그 자체를 합치지 않는다.

### 규칙 4 — 릴리즈는 `tools/pack.py`로 현재 `slots`에 꽂힌 것만 자동 추출 (찌꺼기 0개)
```bash
# 미리보기: 포함/제외 에셋·파일 수·예상 용량·누락/오류만 출력 (ZIP 미생성)
python3 tools/pack.py games3d/g07-068-drift-racing/manifest.json --dry-run
# 실제 추출 (기본 출력: dist/<게임폴더>-release.zip)
python3 tools/pack.py games3d/g07-068-drift-racing/manifest.json --out dist/g07.zip
# 자동 검증 (임시 폴더에서 더미로 실행 — 저장소에 더미를 남기지 않음)
python3 tools/test_slot_swap.py
```
- 수집 범위: `slots`의 모든 값 + 선택적 `extraAssets[]` → 각 엔트리의 `deps[]`(및 `material`/`lighting`/`fx`/`engine` 필드)를 **BFS로 재귀 추적**.
- 교체 전 빠진 에셋, 다른 게임 에셋, 쓰지 않는 카탈로그 엔트리·파일은 ZIP에 **0개**. 필터링된 `data/graphics.json`·`data/audio.json`에도 포함된 엔트리만 남는다.
- ZIP 구성: 게임 폴더 파일 전부(`index.html`·`manifest.json`·게임 코드, ZIP 루트) + `engine/studio-loader.v1.js` + 필터링된 경량 `data/graphics.json`·`data/audio.json`(`packaged: true`) + 실제 포함된 에셋 파일(`assets/...`) + `release.json`(포함 목록·의존성·크기·sha256·제외 목록).
- 오류: 없는 ID·없는 버전 → `MISSING_ASSET`, 파일 없음 → `MISSING_FILE`, 로더 없음 → `MISSING_ENGINE` 메시지와 **종료 코드 2**, ZIP 미생성. 순환 의존(`A→B→A`·자기 참조)은 방문 집합으로 끊어 무한루프 없이 1회씩만 포함.
- 추출 패키지의 카탈로그에는 `"packaged": true`가 붙고, 로더는 이를 보고 **standalone 모드**(패키지 내부 경로)로 자동 전환한다. ZIP을 풀면 바로 `index.html`을 열어 실행된다.

### 규칙 5 — 지켜야 할 경계
| 항목 | 규칙 |
| --- | --- |
| 게임↔게임 직접 참조 | 금지. 게임은 다른 게임 폴더를 참조하지 않고 공용 풀의 에셋 ID만 참조한다. |
| 그래픽 ↔ 사운드 | 완전 분리 — 폴더(`assets/graphics` ↔ `assets/audio`)·카탈로그(`data/graphics.json` ↔ `data/audio.json`)·버전 기록을 합치지 않는다. `deps[]` 참조만 예외적으로 허용. |
| 정규화 | 필터 복제 금지 — 메시 1원본 + `materials`/`lighting`/`fx` 조합(§1.3). |
| 표기 | 과장 강조어 금지 — 순수하고 심플한 이름만(§1.7). |
| 백업 | 저장소가 아니라 GitHub `Releases`에 올린다(§1.6, §8). |

### 로더 사용법 — `engine/studio-loader.v1.js` (외부 의존성 0 · 전역/ES 모듈 겸용)
```html
<script src="../../engine/studio-loader.v1.js"></script>
<script>
(async function () {
  // studio: games3d/<game>/manifest.json · standalone: 패키지 루트 manifest.json — 같은 코드
  const loader = await StudioLoader.init({ manifestUrl: './manifest.json' });
  const boss = loader.slot('boss');
  // boss = { role, ref, id, kind, version, name, file, url, origin, mode, deps: [...], entry }
  const mat = loader.resolve('material/armor-dark@1');        // 명시적 ID@버전 + deps 재귀 해석
  console.log(boss.file, boss.url, mat.file, boss.origin);   // origin: 'shared-pool' | 'standalone-package'
  console.log(boss.deps);                                    // 의존성(재질·효과음·엔진) 재귀 트리
})().catch(function (e) { console.error(e.code, e.message); });
</script>
```
- `StudioLoader.init({ manifestUrl, graphicsUrl?, audioUrl?, mode?, basePath? })` → Promise<Loader>. `graphicsUrl`·`audioUrl`을 생략하면 manifest 위치 기준으로 `data/graphics.json`·`data/audio.json`을 자동 탐색한다(저장소 `games3d/<game>/` → `../../data/`, 추출 패키지 루트 → `./data/`).
- `mode`: `'studio'` | `'standalone'` | 생략(자동 — 카탈로그 `packaged: true`면 standalone). `basePath`는 studio 모드에서 공용 풀 경로 앞에 붙는 접두사.
- `loader.slot(role)` → 에셋 엔트리 + 파일 경로(`file`: 저장소/패키지 루트 기준 경로, `url`: 절대 URL). 없으면 `SLOT_NOT_FOUND` 오류와 함께 정의된 슬롯 목록 안내.
- `loader.resolve(idWithVer)` → 명시적 `ID@버전` 조회 + `deps` 재귀 해석(순환은 `cycle: true`로 표시하고 끊음). 없으면 `ASSET_NOT_FOUND`와 가능한 버전 목록 안내.
- `loader.depsOf(ref)`(전이 의존성 평탄 목록 BFS), `loader.has(ref)`, `loader.listSlots()`, `loader.slotRef(role)`.
- 동기 API `StudioLoader.create({ manifest, graphics, audio, mode?, rootUrl? })` — 번들러/테스트용.
- 불러오기: 클래식 `<script>`는 `window.StudioLoader`, ESM은 `import '../../engine/studio-loader.v1.js'` 후 `globalThis.StudioLoader`, Node는 `require('./engine/studio-loader.v1.js')`.

---

## 6. 스튜디오 메인 (`index.html`) 과 임시 썸네일

- 루트 `index.html`은 외부 CDN·폰트 없이 HTML+CSS+JS 인라인만 쓰는 초경량 메인(약 10 KB)이다.
- 탭 3개: **3D 20**(20그룹 메인 카드 그리드) · **그래픽**(`data/graphics.json` 규격) · **사운드**(`data/audio.json` 규격). 데이터는 런타임에 `fetch`로 읽으므로 카탈로그에 엔트리가 추가되면 화면이 자동으로 갱신된다.
- 카드 썸네일은 **순수 16:9 규격 스크린샷만** (`aspect-ratio: 16 / 9; width: 100%; object-fit: cover; display: block`). 양옆 날개·블러 배경·레터박스·배지 오버레이를 두지 않는다.
- 카드 제목은 그룹 번호(`01`) + 창의적 3D 이름(`title3d`, 예: `심해의 파수꾼`) + 서브 4종의 간결한 이름 1줄이다.
- 카드를 탭하면 상세 모달: `title3d` + 융합 테마, 메인 1종·서브 4종 목록(2D 원본 제목은 버전·부제를 뗀 간결한 이름으로만 표기), 각 게임의 2D 원본(`./games/...html`) 바로 플레이 링크.
- 지금의 20장은 2D 메인 게임 썸네일을 **640×360 · WebP(q≈58, method 6)** 로 줄인 **임시본**이다. 경로 `assets/graphics/temp-thumbs/{그룹번호}-{메인번호}.webp` (예: `01-001.webp`), 20장 합계 약 0.34 MB. `data/master-plan-20x5.json`의 각 그룹 `thumb` · `tempThumb: true`로 연결돼 있다.
- 실제 3D 스크린샷이 나오면 같은 경로·같은 규격(640×360 16:9 WebP)으로 교체하고 `tempThumb` 값을 지운다.

---

## 7. 20 × 5 마스터 플랜 (100종)

- 구성: **20그룹 × (메인 1 + 서브 4) = 100종**. 2D 100종 `#001~#100` 전부를 누락 0 · 중복 0으로 편성했다.
- 01~10 라인: **액션 · 격투 · 레이싱** (손맛 · 타격감 · 속도감)
- 11~20 라인: **우주 · 모험 · RPG · 스포츠** (세계관 · 성장 · 경쟁)
- 각 그룹은 창의적 3D 이름 `title3d`를 가진다(예: `01 붕어빵 야시장`, `02 심해의 파수꾼`, `03 네오 서울 2089`). `name`은 초안 그룹 라벨이다.
- 원본 메타데이터(2D 제목·설명·URL·태그)는 `data/master-plan-20x5.json`에서 그대로 조회한다.

| 그룹 | 3D 이름 (`title3d`) | 라인 | 메인 (1) | 서브 (4) | 융합 테마 |
| --- | --- | --- | --- | --- | --- |
| **01** | **붕어빵 야시장** | 액션 · 격투 · 레이싱 | #001 🐟 붕어빵 노점 키우기 v3.0 — 원정 & 골목 스토리 | #019 🍱 벤또 러시: 하이퍼 컨베이어 컷 — 3레인 초고속 슬라이스 액션 × 도시락 라이벌 배달전 RPG<br>#096 🍳 레시피 파티 v2.0<br>#059 🐱 고양이 밥 배달 v2.0<br>#080 ⭐ 별빛 상점 v2.0 | 3D 야시장 타이쿤 × 요리 러시 × 배달 루트 × 상점 방어 |
| **02** | **심해의 파수꾼** | 액션 · 격투 · 레이싱 | #002 🌊 심해 리바이어던 사냥 | #023 🎣 어비스 캐스팅: 수심계의 무전 기록 v2.0 — 북유럽 에칭 목판화 × 항해 무전 로그 × 심해 작살 보트 RPG<br>#050 🎣 아이스 피셔 v2.0<br>#013 🏄 타이달 클린: 파도 서핑 레이싱 — 파도 물리 서핑 스턴트 × 해양 정화 타임어택 액션 RPG<br>#034 🏝️ 아일 킹 v2.0 — 산호 왕관의 맹세: 세 개의 섬과 잃어버린 항로 | 3D 심해 유영 보스 러시 × 낚시 · 서핑 · 섬 항해 |
| **03** | **네오 서울 2089** | 액션 · 격투 · 레이싱 | #005 🌆 네오 서울 리클레임 | #041 🧟 타워 오브 데드 v2.0<br>#049 🚇 서브웨이 할로우 v2.0<br>#085 🤖 기계 문명 v2.0<br>#094 🧱 UGC 게임 월드 v2.0 | 3D 사이버 서울 트윈스틱 슈터 × 메크 변형 · 호러 지하철 · 함정 빌드 |
| **04** | **달밤 주막** | 액션 · 격투 · 레이싱 | #007 🏮 달밤 주막: 도깨비 잔치 | #074 👹 요괴 도감<br>#043 🏕️ 캠프파이어 우즈 v2.0<br>#055 🧸 복슬복슬 털 도깨비 v5.0<br>#092 🏮 마을 축제 파티 v2.0 | 3D 조선 판타지 무쌍 × 요괴 포획 · 야영 생존 · 축제 미니게임 |
| **05** | **강호의 검** | 액션 · 격투 · 레이싱 | #083 🗡️ 무협 강호 v2.0 | #053 🗡️ 한 획 베기 v5.0<br>#022 🔨 쇠뿔 대장간: 리듬 단조 격투 v2.0 — 꺼져 가는 불의 일지<br>#029 🎪 서커스 블레이드<br>#016 ⚔️ 크레센도 나이츠: 메트로놈 검극 — 원버튼 패링 리듬 검극 듀얼 × 오케스트라 보스 러시 | 3D 경공·패링 무협 × 거합 일섬 · 리듬 단조 · 메트로놈 검극 |
| **06** | **링 위의 숨결** | 액션 · 격투 · 레이싱 | #065 🥊 복싱 링 v5.0 | #040 🐯 비스트 가드 v2.0<br>#027 ⚙️ 기어 브롤러<br>#097 💃 댄스 배틀 v2.0<br>#004 🥊 아르카나 브레드 파이터 | 3D 1/3인칭 복싱 × 카운터 보스 · 벨트스크롤 · 리듬 격투 |
| **07** | **심야 드리프트** | 액션 · 격투 · 레이싱 | #068 🏎️ 드리프트 레이싱 | #003 🏎️ 셔터 드리프트: 노을의 랠리<br>#038 🚄 레일 드리프트 v2.0<br>#042 ⛈️ 스톰 체이서 v2.0<br>#082 👑 별의 왕좌 v2.0 | 3D 밤배달 드리프트 × 명소 랠리 · 폭풍 · 열차 · 궤도 트랙 |
| **08** | **네온 러너** | 액션 · 격투 · 레이싱 | #030 🌃 네온 시티 러너 | #024 📦 터보 파셀: 미드나잇 콜 v2.0 — 로우폴리 팝 × 배송 터미널/무전 로그 × 옥상 쿠리어 액션 RPG<br>#067 🛹 스케이트보드 파크<br>#051 🎨 수채색 도주 v5.0<br>#100 🗝️ 협동 탈출 방 | 3D 파쿠르·월런·와이어 × 옥상 택배 · 보드 트릭 · 잠입 · AI 협동 |
| **09** | **포자의 기사** | 액션 · 격투 · 레이싱 | #018 🍄 스포어 나이트: 야광 숲 소울라이크 — 탑다운 스태미나 패링 액션 × 포자 변신 RPG | #035 🎭 플레이그 닥터 v2.0 — 부리 가면의 기록: 세 번째 종소리<br>#079 ⚔️ 시간의 기사단 v2.0<br>#039 🐪 샌드 캐러밴 v2.0<br>#078 👻 괴담 수집가 v2.0 — 새벽 3시의 기록관: 지워진 일곱 번째 괴담 | 3D 소울라이크 패링 × 시간 정지 · 역병 반사 · 손전등 호러 수사 |
| **10** | **거신의 사슬** | 액션 · 격투 · 레이싱 | #084 🏛️ 신화의 귀환 v2.0 | #048 🦖 괴수 헌터 v2.0<br>#031 🗼 타워 태그<br>#088 👹 마왕 군대 v2.0<br>#081 🏰 황혼의 대륙 v2.0 | 3D 거신 사슬 등반 레이드 × 공성 · 분대 지휘 · 협동 디펜스 |
| **11** | **궤도 비행** | 우주 · 모험 · RPG · 스포츠 | #010 🚀 아스트라 노바: 제로-G 도그파이트 | #036 🚀 갤럭시 플릿 v2.0<br>#044 🛰️ 오비탈 거너 v2.0<br>#089 🛩️ 하늘 성채 v2.0<br>#014 ✦ 아스트로 체인: 성좌 궤도 슈터 — 별자리 드로잉 결계 액션 × 성수 보스 RPG | 3D 무중력 도그파이트 × 배럴롤 · 궤도 포탑 · 별자리 결계 |
| **12** | **해적 제국** | 우주 · 모험 · RPG · 스포츠 | #086 🏴‍☠️ 해적 제국 v2.0 | #047 🏴‍☠️ 해적 캐논 v2.0<br>#093 🪙 코인 마스터 v2.0<br>#066 🎳 볼링 스트라이크<br>#046 🎯 데저트 스나이퍼 v2.0 | 3D 해상 항해·현측 포격 × 약탈 레이드 · 저격 · 포탄 물리 |
| **13** | **유리 온실의 훅** | 우주 · 모험 · RPG · 스포츠 | #008 🌿 블룸 후크: 비밀 정원 — 그래플링 훅 플랫포머 × 탐험 메트로배니아 RPG | #087 🏺 고대 유적 탐험 v2.0<br>#028 🌱 플로라 스틱 v2.0 — 시든 유리 온실의 마지막 씨앗<br>#090 ⏳ 시간의 균열 v2.0<br>#017 💎 다이아 브레이커: 보석 채굴 드릴 — 지하 굴착 드릴 액션 × 보석 광맥 연쇄 붕괴 RPG | 3D 그래플링·채찍 스윙 탐험 × 시간 되감기 · 지하 굴착 |
| **14** | **잃어버린 서가** | 우주 · 모험 · RPG · 스포츠 | #009 📜 아르카나 코덱스: 잃어버린 서가 | #026 📖 그리모어 러시<br>#020 📖 스펠 셰ルフ: 금서 탄도 연금술 — 물리 투척 마도서 조합 × 서가 수호자 격파 RPG<br>#054 🔢 수 배열 전투 v2.0<br>#072 📚 시간 도서관 | 3D 고딕 도서관 실시간 덱빌더 × 타임루프 · 주문 캔슬 · 투척 연금 |
| **15** | **황금 소환진** | 우주 · 모험 · RPG · 스포츠 | #025 👑 소환군주 크로니클: 황금 소환진의 여명 v2.0 — 소년만화 컷 분할 × 황금 마법진 × 4속성 분대 소환 RPG | #071 🌌 별의 수호자<br>#073 🪄 마법 소녀 연대 v4.0 — 카드수집 × 변신 스쿼드<br>#075 ⭐ 별자리 기사<br>#076 🌿 정령 사육사 v2.0 — 황혼 여우 사당과 열두 등불의 노래 | 3D 실시간 분대 소환 레이드 × 가챠 스쿼드 · 정령 진화 |
| **16** | **침묵의 악단** | 우주 · 모험 · RPG · 스포츠 | #077 🎷 음악 악단 v2.0 — 침묵의 교향곡: 잃어버린 6악장 | #006 🐾 플러피 컷: 리듬 살롱<br>#064 ⛸️ 빙상 점프 v2.0<br>#069 🏊 수영 선수권<br>#099 🎯 퀴즈 광장 v2.0 | 3D 오케스트라 리듬 배틀 × 무대 공연 · 스포츠 박자 · 퀴즈 보스 |
| **17** | **꺼지지 않는 화로** | 우주 · 모험 · RPG · 스포츠 | #032 ❄️ 프로스트 아웃포스트 v2.0 — 꺼지지 않는 화로· 영원한 겨울의 기록 | #033 🎈 벌룬 와이번 v2.0 — 철의 구름 너머· 마지막 비행선장<br>#021 🚜 하베스트 블레이드: 마지막 추수의 일지 v2.0 — 우드컷 만화 일지 × 콤바인 드리프트 추수 × 거대 허수아비 보스 RPG<br>#058 💧 물길 마법사 v2.0<br>#098 🏠 집 꾸미기 광장 v2.0 | 3D 설원 기지 생존 × 비행선 · 농사 · 수도관 · 거점 디펜스 |
| **18** | **혈관의 닥터** | 우주 · 모험 · RPG · 스포츠 | #011 ⚡ 닥터 볼트: 네온 바이러스 슬래시 v2.0 — 아비소스 제로의 진실 | #045 🍳 탄막 셰프 v2.0<br>#037 🔮 아케인 스파이어 v2.0<br>#052 🧺 구슬 소용돌이 v5.0<br>#056 🪵 도미노 연쇄 v5.0 | 3D 혈관 다이빙 액션 × 탄막 회피 · 연쇄 물리 디펜스 |
| **19** | **골목의 킥** | 우주 · 모험 · RPG · 스포츠 | #062 ⚽ 길거리 축구 스트라이크 v2.0 | #063 🎾 테니스 랠리 v2.0<br>#012 🏐 색빛 발리: 스테인드글라스 컵 v2.0 — 깨진 잔의 조각들· 네 공방과 일곱 빛의 맹세<br>#061 ⚾ 야구단 타격 노트 v2.0<br>#070 🎮 e스포츠 감독 | 3D 스트리트 구기 커리어 × 커브 슛 · 스파이크 · 팀 운영 |
| **20** | **새벽의 마피아** | 우주 · 모험 · RPG · 스포츠 | #095 🕵️ 마피아 타운 v2.0 | #091 🎲 보드게임 광장 v2.0<br>#015 🧁 마카롱 브레이커: 파티시에 핀볼 — 아케이드 핀볼 × 디저트 보스 오븐 타워 격파 RPG<br>#057 🥤 컵 탑 수호자 v2.0<br>#060 🧱 컬러 타워 사수 v2.0 | 3D 추리 액션 헌트 × 주사위 아레나 · 물리 파티 미니게임 |

---

## 8. 백업 · 릴리즈

- 전체 백업 Release: [`archive-full-2026-12-31`](https://github.com/redtreesun/point/releases/tag/archive-full-2026-12-31) — 2D 정리 이전 1,030파일(43.79 MB) 스냅샷.
- 앞으로의 압축 백업, 대용량 GLB/음원 팩, 빌드 산출물은 저장소가 아니라 GitHub Releases에 첨부한다.
- 저장소 `main`에는 `games/` 100개 + `games3d/` + `assets/` + `data/` + `docs3d/` + `README.md`만 둔다.
