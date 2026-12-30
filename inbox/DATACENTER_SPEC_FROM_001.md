# 코드 이미지 데이터 센터 표준 명세서 — `#001` 실측 기준 (뮤즈 전달용)

작성: `#001 붕어빵 노점 키우기` 레퍼런스 실측 (2026-12-30)
기준 커밋 소스: `games/001-bungeoppang-merge.html` · `games/001-bungeoppang-ultra.html` · `games/001-bungeoppang-ultra-v2.html` · `games/001-bungeoppang-ultra-v3.html` · `assets/code/bungeoppang-sprites.js`
레퍼런스 산출물:
- `assets/data/code-image-catalog-001-ref.json` (baseItems 73 · filters 20)
- `assets/code/code-image-runner-001-ref.js` (실제 원본 드로잉 함수 실행 어댑터)
- `assets/demos/code-image-datacenter-001-ref.html` (진짜 `<canvas>` 뷰어)

---

## 0. 한 줄 요약 (뮤즈가 지켜야 할 것)

> **① 기본 드로잉은 `baseItems[]` 에 1원본=1엔트리로만. 색·시간·날씨·이펙트 변종은 `filters[]` 레시피로.**
> **② 배경과 오브젝트는 섞지 않는다(레거시 합성만 `composite` 명시).**
> **③ 프리뷰는 반드시 실제 원본 함수를 `<canvas>`에서 실행한다. 문자열·대표 도형 금지.**
> **④ 새 게임·v5+ 리메이크는 Asset-First — 자산 데이터셋을 먼저 만들고 게임 코드는 ID 참조만 한다.**

---

## 1. `#001` 실측 결과 (레퍼런스 검증 수치)

| 항목 | 수치 |
|---|---|
| `baseItems` (순수 기본 드로잉) | **73건** |
| `filters` (팔레트·시간대·날씨·이펙트·질감 레시피) | **20종** |
| 카테고리별 | character 12 · portrait 12 · monster 2 · object 27 · background 8 · dialogue 3 · ui_fx 9 |
| 버전별 (원본 소속) | proto 15 · v1.0 29 · v2.0 29 · v3.0 고유 0 (v3.0 은 v2.0 과 드로잉 코드 비트 동일 · 공유 37건) |
| 캔버스 픽셀 검증 (Playwright) | baseItems **73/73 PASS** · filters **20/20 PASS** |
| 뷰어 스모크 | pageerror 0 · console.error 0 · 외부 요청 0 · 로컬 요청 3(HTML/JSON/runner) |
| 카탈로그 JSON | 239,276 bytes (분리 파일 · fetch 로딩 · HTML 에 임베드 금지) |
| runner JS | 214,210 bytes |

### 1.1 버전별 고유 개체 체크리스트 (`#001`)

| 개체군 | proto (v0 머지) | v1.0 | v2.0 | v3.0 |
|---|---|---|---|---|
| 손님/단골 (전신 character) | — | 학생·직장인·할머니·커플·유튜버 **5** (`drawCustomer`) | 라이벌 박도윤(`drawDoyun`), 원정 플레이어(`drawExpPlayer`) **2** | v2.0 코드와 동일(공유) |
| 손님/단골 (초상화 portrait) | 손님 아바타 **6** (`AVATARS[0..5]`) | — (전신 스프라이트가 겸용) | 단골 초상화 **6** (순옥·지우·민수·커플·테오·도윤, `storyPortraitDraw`) | v2.0 코드와 동일(공유) |
| 두더지/방해 생물 (monster) | — (v0에 없음) | — (v1.0에 없음) | **두더지**(`drawExpMoles`) · **까치**(`drawExpMagpie`) **2** | v2.0 코드와 동일(공유) |
| 밭/농장 (object) | — | — | 빈 밭 화단·성장 밭 화단(`drawFarmPlot`) **2** + 작물 4종(밀·팥·꿀고구마·단밤 `drawFarmCropArt`) **4** | v2.0 코드와 동일(공유) |
| 붕어빵/음식 (character·object) | 게임 아이템 `ICO[1..8]` **8** (반죽볼~골목 명물 세트) | 붕어빵 단계 **5** (반죽·굽는 중·보통 완성·황금 완성·탐, `drawFish`) | — (v1.0 모듈 스프라이트 공용) | 공유 |
| 재료 (object) | (ICO 8종 안에 포함) | 토핑 통 4종(팥·슈크림·피자치즈·고구마 `drawToppingBins`) **1** | 원정 재료 노드: 팥 꼬투리·고구마 밭두둑·밤 상자·장터 상인 **4** | 공유 |
| 노점/도구 (object) | 겨울 카트(`renderCart`) **1** | 반죽 주전자·종이봉투·홍등·네온 간판·철판 빈 구멍·반죽 붓기·금화 **7** | — | 공유(금화) |
| 원정 구역 배경 (background) | — | — | 팥밭·고구마 구릉·밤나무 숲·부두 장터 **4** (+ 노점 티어 2·3·4 배경 **3**) | v2.0 코드와 동일(공유) |
| 골목 배경 (background) | — | 겨울 골목 밤 배경(`WinterAlley.renderBack`) **1** | — | 공유 |
| 이펙트 눈·김·불티 (ui_fx) | — | 눈송이(`drawSnow`)·김(`steam`)·불티(`ember`)·반짝임(`sparkle`)·불꽃(`drawFlame`)·조명(`drawLights`) **6** | 원정 타이밍 게이지·원정 HUD **2** | 공유 |
| 대화·연출 (dialogue) | — | 주문 말풍선(`drawOrderBubble`)·플로팅 텍스트("PERFECT!")·팁 알림 알약 **3** | — | 공유 |
| UI (ui_fx) | — | HUD 상단 바(`drawHUD`) **1** | — | — |

> **v3.0 은 신규 드로잉이 0건이다.** v2.0→v3.0 diff 는 개발자 모드(`?dev=1`, 치트 패널)뿐이고 드로잉 함수는 비트 동일하다. 그래서 v3.0 항목을 29건 더 복제하지 않고, 각 `baseItem` 에 `alsoIn: ["v3.0"]` + `provenance[]`(v3 HTML 해시 포함)로 표기한다. 뷰어의 "③ 게임버전별" 필터는 `versionTag === v || alsoIn.includes(v)` 로 매칭한다.

---

## 2. 정규화 스키마 — `baseItems[]` 와 `filters[]` 분리 (필수)

```jsonc
{
  "schemaVersion": "dc-ref-1.0",
  "gameNum": "001",
  "gameId": "001-bungeoppang",
  "gameTitle": "#001 붕어빵 노점 키우기",
  "categories": ["character","portrait","monster","object","background","dialogue","ui_fx"],
  "versionSources": [ { "versionTag": "v1.0", "path": "games/...", "sha256": "..." } ],
  "baseItems": [ /* 순수 기본 드로잉 1원본 = 1엔트리 */ ],
  "filters":   [ /* 팔레트·시간대·날씨·이펙트·질감 레시피 — baseItem 을 복제하지 않는다 */ ],
  "stats": { "baseItems": 73, "filters": 20, "byCategory": {}, "byVersionPrimary": {} }
}
```

### 2.1 `baseItems[]` 필드

| 필드 | 필수 | 설명 |
|---|---|---|
| `id` | ✔ | 전역 고유 ID (예: `v1-fish-golden`) |
| `title` | ✔ | 표시 제목 |
| `category` | ✔ | 7분류 중 하나 |
| `gameNum` / `gameId` | ✔ | `"001"` / `"001-bungeoppang"` |
| `versionTag` | ✔ | 원본 소속: `proto` · `v1.0` · `v2.0` · `v3.0` |
| `alsoIn` | ✔ | 같은 코드가 그대로 들어있는 다른 버전 태그 배열 (없으면 `[]`) |
| `style` | ✔ | 화풍 문자열 (예: `딥네이비 카툰 · Canvas 2D`) |
| `keywords` | ✔ | 검색·태그용 키워드 배열 |
| `sourcePath` / `sourceHash` | ✔ | 실제 추출 원본 파일 경로 / sha256 |
| `provenance[]` | ✔ | `{versionTag, sourcePath, sourceHash}` — 동일 코드가 있는 모든 원본 |
| `fnName` | ✔ | 실행한 원본 함수명(합성이면 `+` 로 연결) |
| `variantArgs` | ✔ | 실제 호출 인자(객체 상태·좌표·배율) — 렌더 결과를 재현하는 유일한 근거 |
| `code` | ✔ | 실행된 원본 함수/스니펫 **원문 그대로** |
| `renderKey` | ✔ | runner 레시피 키 |
| `canvasSize` | ✔ | `[w, h]` 논리 크기 (runner 가 DPR 2 로 픽셀 확장) |
| `renderStatus` | ✔ | `ok` / `error` — 실패 항목은 숨기지 않고 `error` 배지 |
| `memo` | ✔ | 설명 + 변종 처리 근거(왜 복제하지 않았는지) |
| `hidden` | ✔ | `false` 기본 (뷰어에서 토글) |
| `layer` | ✔ | `background` / `object` / `fx` / `ui` — 배경·오브젝트 분리 표기 |
| `composite` / `compositeParts[]` | ✔ | 레거시 합성 장면만 `true` + 구성 레이어 목록 |

### 2.2 `filters[]` 필드 (색·시간·날씨·이펙트·질감은 전부 여기로)

```jsonc
{
  "id": "weather-blizzard",
  "name": "날씨 · 눈보라",
  "kind": "palette | time | weather | effect | texture",
  "params": { "op": "weather", "weather": "blizzard" },   // runner.applyFilter 가 해석
  "code": "// 실제 레시피 스니펫 (원본 함수 호출 포함) ...",
  "memo": "설명"
}
```

- `palette` : `ctx.filter` 문자열(hue-rotate/saturate/grayscale 등) + 선택적 오버레이 그라디언트
- `time` : 밝기/채도 + 시간대 그라디언트(새벽·한낮·황혼·밤)
- `weather` : **원본 `drawWeatherOverlay` 실행** (`G.save.weather = 'cold' | 'blizzard' | 'warm'`)
- `effect` : **원본 `UltraFX`(눈·김·불티·반짝임)·`drawFeverGlow·drawGoldenSnow`·비네트** 실행
- `texture` : 시드 고정 LCG 그레인·서리

**금지:** 같은 그림의 색만 바꾼 변종(`cyan`·`ink`·`sepia`·황금 주전자 gold 색·계절 카트 색·토핑 색·등급 색·피버 색)을 `baseItem` 으로 복제 저장하는 것. 전부 `filters[]` 레시피 또는 같은 `baseItem` 의 `variantArgs` 로만 처리한다.

---

## 3. 추출 금지 목록 — 뮤즈 v1 납품에서 실제로 발생한 사고

1. **13바이트 문자열·상수·주석을 리소스로 세는 행위 금지**
   - 뮤즈 `muse-asset-datacenter-v1.zip.b64*` 는 `"code": "stages: burnt"` 같은 **13바이트 상수 한 줄**까지 리소스로 세어 **20,225건**으로 부풀렸다(의미 단위 재추출도 17,981건).
   - 리소스 최소 조건: **함수 본문 또는 실제 SVG/캔버스 드로잉 스니펫**이어야 하고, runner 가 실행해 캔버스에 0.25% 이상 비-투명 픽셀을 남겨야 한다.
2. **가짜 대표 도형 금지 (`previewKind: "representative"`)**
   - "카테고리·팔레트 기반 대표 렌더링"은 금지. 원본 함수를 실제 호출하지 않은 그림은 전부 가짜다.
   - 이번 레퍼런스는 전 항목이 **원본 JS 함수 실행**이고 Playwright 로 픽셀(PASS/FAIL)을 측정했다.
3. **게임 상태 문자열 오분류 금지 (`burnt` / `cooking` / `done`)**
   - `"stages: burnt"` 같은 상태 이름 문자열을 아이템 이름으로 포장하고 실제로는 다른 상태를 그리거나, 상수 정의를 붕어빵 그림으로 둔갑시키는 것 금지.
   - 상태는 `variantArgs`(실제 함수 인자)로 명시해야 한다. 예: `{"stage": "burnt"}` → `drawFish(g, cx, cy, {stage:'burnt'})` 실행.
   - `variantArgs` 와 실제 렌더가 다르면 그 항목은 즉시 `renderStatus: "error"`.
4. **중복·팔레트 복제 금지** — 2.2 참조.
5. **사운드/오디오 제외** — UltraSFX(BGM·효과음) 같은 오디오 코드는 이미지 리소스가 아니다(레퍼런스 runner 에서도 제외).
6. **원본 불변** — `games/*.html`, `assets/code/*.js`, `assets/demos/bungeoppang-sprites-demo.html`, `games.json`, `assets.json`, `docs.json` 수정/삭제 금지.
7. **금지 표기 금지** — 새 UI·제목·버전·태그·문서에 구 브랜드 대문자 표기(5글자)와 한글 음차 표기를 넣지 않는다. 원본 파일명(`001-bungeoppang-ultra*.html`)·URL 참조만 예외.
8. **원문에 금지 표기가 있는 함수**는 레퍼런스에서 제외하고 사유를 기록한다 — `#001` 의 `WinterAlley.renderFront`(카운터 각인 문자열)가 그 예.

---

## 4. 배경 / 오브젝트 분리 규칙

- **배경 `baseItem`** (`layer: "background"`) 에는 손님·노드·플레이어·철판·주전자·캐릭터 등 오브젝트를 **절대 포함하지 않는다**.
  - 예: `v2-bg-exp-redbean` = `drawExpSky + drawExpFar + drawExpNear + drawExpGround + drawExpDeco` **5개 배경 레이어만** 합성(노드·두더지·플레이어·이펙트 제외).
- **오브젝트/캐릭터 `baseItem`** (`layer: "object"`) 은 배경을 깔지 않는다(투명 배경 캔버스).
- 여러 배경 레이어를 합성했거나 레거시 함수가 배경+구조물을 함께 그리는 경우:
  - `composite: true`, `compositeParts: ["WinterAlley.renderBack", "drawStallTierBack"]`, `memo` 에 "배경 전용 레이어 — 오브젝트 없음" 명시.
  - 예: `v2-bg-stall2/3/4` = 겨울 골목 배경 + 노점 티어 구조물(어닝·기둥·간판)까지만. 철판·손님·주전자 없음.
- 함수 하나가 배경과 오브젝트를 한 덩어리로 그린다면(예: `drawScene`) 레퍼런스에 넣지 말고 **배경 레이어 / 오브젝트 draw 함수로 분리**한 뒤 등록한다.

---

## 5. `runner.render(canvas, item, filter?)` 규격

```js
runner.render(canvas, item, filter?) -> Promise<{
  status: 'ok' | 'error', nonBlank: number /* % */, colors: number,
  width: number, height: number, error: string|null
}>
runner.applyFilter(canvas, filter)   // baseItem 렌더 결과 위에 filters[] 레시피 적용
runner.analyze(canvas)               // 픽셀 통계(PASS/FAIL)
runner.DPR                           // 2
```

- `renderKey` → **실제 원본 함수 호출** 레시피 매핑. 외부 네트워크 0, 외부 라이브러리 0.
- canvas 픽셀 크기 = `canvasSize * DPR`(2). `ctx.setTransform(DPR,0,0,DPR,0,0)` 후 논리 좌표로 그린다.
- proto 처럼 SVG 빌더면: 빌더 함수를 실행해 SVG 문자열을 만들고 로컬 `data:image/svg+xml` 로 `<img>` 래스터화해 드로잉(네트워크 요청 아님).
- `analyze` PASS 기준: **비-투명(alpha>8) 픽셀 ≥ 0.25%** 그리고 **정량화 색상 ≥ 2종**. 빈 캔버스·단색 채움은 FAIL → 카탈로그 `renderStatus` 는 `error`, 뷰어는 빨간 `ERROR` 배지로 투명 노출.
- `filters[]` 적용: baseItem 을 먼저 그린 뒤 `applyFilter` 가 캔버스 복사 + `ctx.filter`/그라디언트 오버레이/원본 날씨·이펙트 함수 실행으로 합성한다. 뷰어는 전역 필터 선택 시 화면에 보이는 모든 카드를 즉시 다시 그린다.

### 5.1 Playwright 픽셀 검증 예시 (레퍼런스에서 실제 사용한 코드)

```python
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    b = p.chromium.launch(headless=True)
    page = b.new_page()
    page.goto("http://127.0.0.1:8913/assets/demos/code-image-datacenter-001-ref.html")
    page.wait_for_function("window.__DC001_READY === true")
    res = page.evaluate("""async () => {
        const cat = window.__DC001_REF.catalog, r = window.__DC001_REF.runner, out = [];
        for (const it of cat.baseItems) {
            const c = document.createElement('canvas');
            const st = await r.render(c, it);
            // st.status === 'ok'  (st.nonBlank >= 0.25 && st.colors >= 2)
            out.push({ id: it.id, ...st });
        }
        // 필터 레시피도 대표 항목에 적용해 검증
        const sample = cat.baseItems.find(x => x.renderKey === 'v1:fish:golden');
        const fres = [];
        for (const f of cat.filters) {
            const c = document.createElement('canvas');
            fres.push({ id: f.id, ...(await r.render(c, sample, f)) });
        }
        return { out, fres };
    }""")
    items = res["out"]; fails = [i for i in items if i["status"] != "ok"]
    print(len(items) - len(fails), "/", len(items), "PASS")
    b.close()
```

`analyze()` 내부 핵심(non-blank % 계산):

```js
const data = ctx.getImageData(0, 0, w, h).data;
let nonBlank = 0, colors = new Set();
for (let i = 0, p = 0; i < data.length; i += 4, p++) {
  if (data[i + 3] > 8) {
    nonBlank++;
    if ((p & 15) === 0) colors.add((data[i] >> 4) << 8 | (data[i + 1] >> 4) << 4 | (data[i + 2] >> 4));
  }
}
const pct = +(nonBlank / (w * h) * 100).toFixed(2);
const pass = pct >= 0.25 && colors.size >= 2;
```

---

## 6. 뷰어 규격 (`assets/demos/code-image-datacenter-001-ref.html`)

- **단일 거대 HTML 금지**: 카탈로그 JSON 을 `fetch('../data/code-image-catalog-001-ref.json')` 로 분리 로딩(HTML·runner·JSON 3파일). `file://` 이 아닌 HTTP/GitHub Pages 에서 동작.
- **진짜 `<canvas>` + IntersectionObserver 지연 렌더**(화면에 보일 때만 렌더해 모바일 성능 확보).
- **4가지 그룹 보기**: ① 카테고리·태그별 ② 게임번호별 ③ 게임버전별 ④ 화풍·키워드별 + 자유 검색.
- **기본 접힘 태그·필터 토글** (`aria-expanded`, 기본 `hidden`), 모바일 컴팩트 2~3열 격자(390px 에서 3열 확인).
- **필터 레시피 칩**: 선택 즉시 화면의 모든 baseItem 캔버스에 실시간 결합 렌더 + 해제 버튼.
- **손쉬운 편집**: 제목·카테고리·키워드·메모 수정 → `localStorage` 자동 저장, JSON 내보내기/불러오기, 삭제 대신 숨김 토글(+숨긴 항목 보기), 카드 클릭 상세 모달(큰 캔버스 + variantArgs + 원본 코드 복사 + 버전/소스 경로/해시).
- 각 카드 좌상단 PASS % 배지 · 실패 시 `ERROR` 배지 · composite 항목은 `composite` 배지.

---

## 7. `002~100` 확장 납품 규격

1. **파일 분리** (게임별 3종, 공용 JSON 수정 금지):
   - `assets/data/code-image-catalog-<NNN>.json` (`baseItems[]` + `filters[]`)
   - `assets/code/code-image-runner-<NNN>.js` (원본 함수 원문 실행 어댑터 · 외부 요청 0)
   - `assets/demos/code-image-datacenter-<NNN>.html` (경량 뷰어 · 카탈로그는 fetch)
2. **HTML 경량화**: 뷰어 HTML 에 카탈로그/코드/base64 를 임베드하지 않는다(HTML ≤ ~60KB 유지, JSON 별도 파일). 12MB 단일 HTML 금지.
3. **`inbox/` 2파일 유지 규격**: 납품 패키지는 `inbox/<name>.zip.b64`(+용량 초과 시 `.part00`/`.part01`) **+** `inbox/README-<name>.md` — README 에 반드시:
   - 복원 명령 · ZIP SHA-256 · 원본 커밋 해시
   - `baseItems` 총수 / 카테고리별 / 버전별(고유 + 공유) / `filters` 수
   - **픽셀 검증 PASS/FAIL 수** (실패 항목 목록과 사유)
   - 파일 크기(HTML/JSON/runner)
4. **`baseItems` 에 반드시 포함할 고유 개체군** (게임에 실제로 존재하는 것만): 손님/단골(전신·초상화), 몬스터·방해 생물(두더지 등), 밭·농장 타일·작물, 붕어빵·재료, 노점·도구, 원정/스테이지 배경, 이펙트(눈·김·불티 등), 말풍선·연출·HUD.
   - 게임에 없는 개체군은 0건으로 정직하게 보고(예: `#001` proto·v1.0 에는 두더지·밭이 없다).
5. **중복 방지**: 버전 간 드로잉 코드가 동일하면 복제하지 말고 `alsoIn` + `provenance[]` 로 공유 표기.
6. **검수 게이트**: pageerror 0 · console.error 0 · 외부 요청 0 · `baseItems` 픽셀 PASS 100%(불가 시 `renderStatus:"error"` 배지로 노출) · 필터 적용 스모크 PASS.
7. 원본 불변(`games/*.html`, `assets/code/*.js`, `assets/demos/bungeoppang-sprites-demo.html`, `games.json`, `assets.json`, `docs.json`) · 금지 표기 금지.

---

## 8. Asset-First 원칙 (새 게임 · v5+ 리메이크 필수)

> **"사후 추출 작업이 영원히 0" 이 되도록, 자산 데이터셋을 먼저 만들고 게임은 ID 로만 참조한다.**

1. **자산 먼저, 게임 나중**: 새 게임(및 `v5+` 리메이크)은 착수 시점에
   - `assets/data/code-image-catalog-<NNN>.json` 의 `baseItems[]`(순수 기본 드로잉 함수/ID) 와 `filters[]`(팔레트·시간·날씨·이펙트·질감 레시피)를 **먼저** 확정한다.
   - 각 `baseItem` 은 `id` · `fnName` · `variantArgs` · `canvasSize` · `keywords` · `layer` 를 갖는다.
2. **게임 코드는 인라인 드로잉 금지**: 게임 HTML/JS 안에 `draw*` 함수 본문을 새로 쓰지 않는다. 반드시 자산 ID 로 조회해 호출한다.
   ```js
   // ✅ Asset-First (게임 코드)
   Assets.draw('001-fish-golden', ctx, { x: 195, y: 360, rx: 64, ry: 36 });
   Assets.drawFiltered('001-fish-golden', ctx, { filter: 'weather-blizzard' });
   // ❌ 금지: 게임 HTML 안에 drawFishBody(...) 같은 드로잉 코드를 다시 인라인으로 작성
   ```
3. **자산 코드는 한 곳(runner/에셋 모듈)에만 존재**: 게임은 그 모듈을 로드해 ID 로만 호출. 게임 파일에서 드로잉 함수를 복사/변형하지 않는다.
4. **변종은 데이터로**: 색·시간·날씨·이펙트·등급 변종은 게임 코드 분기가 아니라 `filters[]` 레시피와 `variantArgs` 로 표현한다(예: 황금 주전자 = `palette-gold` 필터, 눈보라 = `weather-blizzard` 필터).
5. **효과·필터 데이터셋도 자산과 함께 설계**: 게임에 등장할 시간대·날씨·이펙트를 `filters[]` 로 먼저 정의하고 게임은 필터 ID 만 참조한다.
6. **검수 자동화**: 새 게임 납품 시 `baseItems` 전 항목 + `filters` 전 레시피를 Playwright 로 픽셀 검증(5.1)해 PASS/FAIL 을 README 에 기록한다. 사후 "코드 긁어 모으기" 추출 작업은 0이어야 한다.

---

## 9. `#001` 레퍼런스 파일 맵

| 파일 | 역할 |
|---|---|
| `assets/data/code-image-catalog-001-ref.json` | baseItems 73 + filters 20 (정규화 카탈로그) |
| `assets/code/code-image-runner-001-ref.js` | 원본 함수 원문(UltraFX·WinterAlley·bungeoppang-sprites·v1/v2 게임 함수 발췌) + render/applyFilter/analyze |
| `assets/demos/code-image-datacenter-001-ref.html` | 경량 뷰어 (fetch 카탈로그 · 지연 렌더 · 4그룹 · 필터 · 편집/내보내기/숨김/모달) |
| `inbox/DATACENTER_SPEC_FROM_001.md` | 이 문서 |
