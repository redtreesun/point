# 🕹️ POINT STUDIO — 게임 · 에셋 · 기획서 허브

**사이트:** https://redtreesun.github.io/point/
**저장소:** https://github.com/redtreesun/point

게임은 **각자의 저장소**에서 만들고, 이 저장소(`redtreesun/point`)는
**허브 + 공용 에셋 라이브러리 + 기획서 공유소** 역할을 합니다.
`games.json` / `assets.json` / `docs.json`에 등록하면 사이트에 자동으로 카드가 생기고,
게임 ↔ 에셋 ↔ 기획서가 서로 자동으로 이어집니다.

---

## 🏗 아키텍처

```
┌──────────────────────────────────────────────────────────────┐
│  redtreesun/point  —  허브 · 에셋 라이브러리 · 기획서 공유소      │
│  https://redtreesun.github.io/point/                          │
│                                                               │
│  index.html    3탭 스튜디오 허브 (🎮 게임 / 🧩 에셋 / 📋 기획서)   │
│  games.json    등록된 게임 목록 (url · repo · assetsUsed · docId)│
│  assets.json   공용 에셋 목록 (image · audio · filter · effect · code)│
│  docs.json     게임 기획서 / GDD / 설정집 목록                   │
│  games/        (선택) 허브에서 바로 서빙하는 단일 HTML 게임          │
│  assets/       images/ · audio/ · effects/ · code/  공용 에셋 파일 │
│  docs/         .md · .txt · .html 기획서 파일                   │
│  tools/        add_game.py · add_asset.py · add_doc.py        │
└───────────────┬──────────────────────────────────────────────┘
                │  ① 개별 저장소에서 게임 배포 (GitHub Pages)
                │  ② games.json에 url · repo · assetsUsed 3줄 등록
                │  ③ 에셋은 https://redtreesun.github.io/point/assets/… 절대 URL로 참조
                ▼
┌───────────────────────────────┐        ┌───────────────────────────────┐
│ redtreesun/{game-repo}         │        │ redtreesun/{another-game}     │
│ 개별 게임 독립 저장소            │        │ 개별 게임 독립 저장소            │
│ GitHub Pages:                  │        │ GitHub Pages:                  │
│ https://redtreesun.github.io/  │        │ https://redtreesun.github.io/  │
│   {game-repo}/                 │        │   {another-game}/              │
│   ├─ index.html (게임 본체)      │        │   ├─ index.html                │
│   └─ (필요하면) 공용 에셋 절대 URL │        │   └─ …                         │
└───────────────────────────────┘        └───────────────────────────────┘
```

- **허브**(`redtreesun/point`)는 모든 게임의 쇼케이스·런처·에셋·기획서를 한곳에서 보여 줍니다.
- **게임**(`redtreesun/{game-repo}`)은 완전히 독립된 저장소이며, 자기 GitHub Pages에서 따로 배포됩니다.
- 허브에 등록된 게임 카드의 `▶ 플레이`는 인페이지 iframe 모달로, `새 탭 ↗`은 게임 저장소의 Pages 주소로 엽니다.

### 새 게임 배포 3줄 워크플로우

1. **개별 저장소** `redtreesun/{game-repo}`에 게임을 만들고 GitHub Pages(또는 같은 허브 `games/{slug}.html`)로 배포합니다.
2. 허브에서 **한 줄 등록** — `games.json`에 `url` · `repo` · `assetsUsed`(+ `docId`)를 자동으로 씁니다.
   ```bash
   python3 tools/add_game.py --id my-game --title "마이 게임" --emoji 🎮 \
     --url https://redtreesun.github.io/my-game/ \
     --repo https://github.com/redtreesun/my-game \
     --assets-used bg-neon,hit-sfx --doc-id my-game-gdd
   ```
3. 커밋·푸시하면 `https://redtreesun.github.io/point/`에 자동 반영되고, 게임 카드·에셋 `usedIn`·기획서 `gameId`가 서로 이어진 채로 나타납니다.

---

## 📁 폴더 구조

```
.
├── index.html              # 3탭 허브 (외부 CDN·폰트 0건, 단일 파일)
├── games.json              # []  — 플레이 가능한 게임 목록
├── assets.json             # []  — 공용 에셋 라이브러리
├── docs.json               # []  — 게임 기획서 / GDD / 설정집
├── .nojekyll               # GitHub Pages Jekyll 처리 비활성화
├── games/                  # 같은 허브에서 서빙하는 단일 HTML 게임 (.gitkeep)
├── assets/
│   ├── images/             # 이미지 에셋
│   ├── audio/              # 사운드 에셋
│   ├── effects/            # 필터 · 효과 파일 (CSS/JS 등)
│   └── code/               # 공용 코드 스니펫 파일
├── docs/                   # 기획서 파일 (.md / .txt / .html / .json)
└── tools/
    ├── add_game.py         # 게임 등록 + 에셋/기획서 양방향 자동 연결
    ├── add_asset.py        # 에셋 등록 + 게임 역연결
    └── add_doc.py          # 기획서 등록 + 게임 역연결
```

---

## 🎮 게임 추가 규칙 (3줄)

1. 게임은 **각자의 저장소**(`redtreesun/{game-repo}`, GitHub Pages 배포)에 만들고, 플레이 주소(`url`)와 저장소 주소(`repo`)를 준비한다. 같은 허브에서 서빙하려면 단일 HTML을 `games/{slug}.html`로 둔다.
2. 공용 에셋을 쓸 때는 에셋 카드의 **`🔗 URL 복사`** 로 얻은 절대 URL(`https://redtreesun.github.io/point/assets/…`)을 게임 코드에 넣는다. (허브 안 게임은 `../assets/…` 상대 경로도 가능)
3. `python3 tools/add_game.py` 한 번으로 `games.json` 등록 → `assets.json` `usedIn[]` → `docs.json` `gameId` 까지 자동 연결한 뒤 커밋·푸시한다.

---

## 📜 `games.json` 스키마

배열이며 **최신 등록 게임이 맨 앞**에 옵니다. 허브가 처음 상태로는 빈 배열 `[]`입니다.

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `id` | ✅ | 슬러그 (소문자·숫자·하이픈, 예: `neon-runner`) |
| `title` | ✅ | 게임 제목 |
| `description` |  | 한 줄 설명 |
| `emoji` |  | 카드 대체 이모지 (기본 `🎮`) |
| `url` | ✅ | 실제 플레이 URL. 외부 저장소 `https://redtreesun.github.io/my-game/` 또는 같은 허브 상대경로 `games/my-game.html` 모두 가능 |
| `repo` |  | 개별 게임 GitHub 저장소 URL (`<> GitHub 저장소` 버튼) |
| `thumb` |  | **스냅샷 이미지 URL** — 16:9 카드 상단에 표시. 없으면 이모지/그라디언트 플레이스홀더 |
| `trailer` |  | **트레일러(미리보기) 영상 URL** (`.mp4`/`.webm`). 있으면 `🎬 트레일러` 배지 + **마우스 오버/탭 시 자동 음소거 루프 재생** |
| `size` |  | 게임 용량 (예: `"1.4 MB"`, `"820 KB"`). 없으면 `—` 표시 |
| `startedAt` |  | 시작일시 (예: `"2026-12-29 14:20"`). 없으면 `—` 표시 |
| `updatedAt` |  | 최근 업데이트 일시 (선택, 있으면 `🔄` 칩 추가 표시) |
| `version` |  | 버전 (예: `"v0.1.0"`, 선택 — 스냅샷 좌상단 배지) |
| `tags` |  | 태그 배열 (`["arcade","runner"]`) — 필터 칩 자동 생성 |
| `assetsUsed` |  | 이 게임이 쓰는 공용 에셋 ID 배열. 카드의 `🧩 에셋 N` 클릭 시 해당 에셋만 필터된 에셋 탭으로 이동 |
| `docId` |  | 연결된 기획서 ID (`docs.json`). 카드의 `📋 기획서` 클릭 시 모달 리더로 바로 열기 |
| `downloads` |  | 개별 다운로드 `{ "html": "…", "apk": "…", "zip": "…" }` — 값이 있는 것만 `⬇ HTML/APK/ZIP` 버튼으로 표시 |
| `downloadUrl` |  | 단일 다운로드 URL (선택, `downloads` 없을 때 `⬇ 다운로드` 버튼) |
| `date` |  | 허브 등록일 `YYYY-MM-DD` (최신순 정렬 기준) |

```json
{
  "id": "neon-runner",
  "title": "네온 러너",
  "description": "네온 도시를 달리는 러너 게임",
  "emoji": "🏃",
  "url": "https://redtreesun.github.io/neon-runner/",
  "repo": "https://github.com/redtreesun/neon-runner",
  "thumb": "https://redtreesun.github.io/neon-runner/shot.png",
  "trailer": "https://redtreesun.github.io/neon-runner/trailer.mp4",
  "size": "1.4 MB",
  "startedAt": "2026-12-29 14:20",
  "updatedAt": "2026-12-30 10:00",
  "version": "v0.1.0",
  "tags": ["arcade", "runner"],
  "assetsUsed": ["bg-neon", "hit-sfx"],
  "docId": "neon-runner-gdd",
  "downloads": {
    "html": "https://redtreesun.github.io/neon-runner/index.html",
    "apk": "https://redtreesun.github.io/point/downloads/neon-runner-apk.apk",
    "zip": "https://github.com/redtreesun/neon-runner/archive/refs/heads/main.zip"
  },
  "date": "2026-12-29"
}
```

> 카드 구성: 상단 **16:9 스냅샷**(우상단 `🎬 트레일러` / 버전 배지, 호버·탭 시 `<video muted loop playsinline>` 전환) → 바로 아래 **제목 · 한 줄 설명 · `💾 용량` · `🕒 시작일시` · `🔄 갱신일`** 칩 → `▶ 플레이` · `새 탭` · `<> GitHub 저장소` · `🧩 에셋 N` · `📋 기획서` · `⬇ HTML/APK/ZIP`.

---

## 🧩 `assets.json` 스키마

공용 에셋 라이브러리. **어떤 게임 저장소에서도 절대 URL로 바로 참조**할 수 있습니다.

- 에셋 파일 URL: `https://redtreesun.github.io/point/{path}` — 예: `https://redtreesun.github.io/point/assets/images/bg-neon.png`
- 허브 안 게임(`games/{slug}.html`)에서 재사용할 때: `../assets/images/bg-neon.png` 처럼 **`../assets/...` 상대 경로**
- 개별 저장소 게임에서 재사용할 때: 에셋 카드/뷰어의 **`🔗 URL 복사` / `🌐 절대 URL 복사`** 버튼으로 복사한 절대 URL을 그대로 사용

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `id` | ✅ | 슬러그 (예: `bg-neon`) |
| `title` | ✅ | 에셋 제목 |
| `type` | ✅ | `image` · `audio` · `filter` · `effect` · `code` |
| `description` |  | 설명 |
| `path` | ✅* | 저장소 기준 경로 (예: `assets/images/bg-neon.png`). 인라인 스니펫만 있으면 생략 가능 |
| `snippet` | ✅* | 인라인 코드 (필터/효과/코드). `path` 대신 또는 함께 사용 |
| `tags` |  | 태그 배열 (종류 칩은 자동 생성) |
| `usedIn` |  | 이 에셋을 쓰는 게임들. `{ "id", "title", "repo", "url" }` 객체 배열 (문자열 게임 ID 배열도 호환) — 카드/뷰어에서 **사용 게임 클릭 시 해당 게임으로 점프** |
| `demoUrl` |  | 라이브 데모 HTML 경로 — 카드의 `▶ 실시간 테스트` 버튼 |
| `version` |  | 버전 라벨 (예: `v1.0`). 공용 코드 에셋도 버전 히스토리·롤백 대상 — 카드 `🏷️ 버전` 칩 |
| `changelog` |  | 버전 이력 배열(최신순) `[{ "version", "date", "note", "url", "demoUrl" }]` — 카드/뷰어 `📜 히스토리` 모달에서 `▶ 이 버전 파일 열기`·`▶ 이 버전 데모` 링크 |
| `date` |  | 등록일 `YYYY-MM-DD` |

```json
{
  "id": "bg-neon",
  "title": "네온 배경",
  "type": "image",
  "description": "네온 도시 배경 스냅샷",
  "path": "assets/images/bg-neon.png",
  "tags": ["bg", "neon"],
  "usedIn": [
    {
      "id": "neon-runner",
      "title": "네온 러너",
      "repo": "https://github.com/redtreesun/neon-runner",
      "url": "https://redtreesun.github.io/neon-runner/"
    }
  ],
  "date": "2026-12-29"
}
```

- **image** → 카드/뷰어에서 이미지 미리보기, `🔗 URL 복사`(절대 URL)
- **audio** → 카드에서 `▶ 재생` 미리 듣기, 뷰어에서 `<audio controls>` 재생
- **filter / effect / code** → `📋 코드 복사` 원클릭 복사(스니펫이 없으면 `path` 파일 내용 또는 경로 복사), 뷰어에서 코드 미리보기
- **버전 고정·롤백**: 공용 코드 에셋은 파일명에 버전을 박어 덮어쓰지 않는 것이 원칙. 예: `assets/code/ultra-sound-engine.v1.js`는 영구 보존, 차기 버전은 `ultra-sound-engine.v2.js`로 추가만 하고 `changelog` 맨 앞에 항목을 더한다.

### 🎵 공용 사운드 엔진 `UltraSoundEngine v1.0`

모든 게임이 공유하는 프리미엄 Web Audio 신스 엔진입니다. 연결법·API·프리셋 6종·악기 8종·SFX 12종·**버전 고정과 롤백 규칙**은 [`docs/ultra-sound-engine-guide.md`](docs/ultra-sound-engine-guide.md)를 보세요.

- 엔진: `assets/code/ultra-sound-engine.v1.js` (29.8 KB · 외부 의존 0 · `window.UltraSoundEngine.version === '1.0.0'`)
- 라이브 데모(소리 랩): `assets/demos/ultra-sound-engine-v1-demo.html` — BGM 6종 · 악기 패드 8종 · SFX 12종 · 믹서 · 오실로스코프/스펙트럼 · A/B 비교

---

## 📋 `docs.json` 스키마

게임 기획서 / GDD / 설정집. `.md`(마크다운 리더), `.txt`, `.html`(iframe), `.json`을 지원합니다.

| 필드 | 필수 | 설명 |
| --- | --- | --- |
| `id` | ✅ | 슬러그 (예: `neon-runner-gdd`) |
| `title` | ✅ | 기획서 제목 |
| `status` | ✅ | `idea` · `draft` · `in-dev` · `released` (상태 필터 칩 자동 생성) |
| `summary` |  | 한 줄 요약 |
| `path` | ✅ | `docs/{id}.md` 등 저장소 기준 경로 |
| `gameId` |  | 연결된 게임 ID — 카드/모달의 **연결 게임 클릭 시 해당 게임 플레이어로 점프** |
| `gameTitle` |  | 연결된 게임 제목 (표시용, `add_doc.py`가 자동 기입) |
| `tags` |  | 태그 배열 |
| `date` |  | 등록일 `YYYY-MM-DD` |

```json
{
  "id": "neon-runner-gdd",
  "title": "네온 러너 GDD",
  "status": "in-dev",
  "summary": "네온 도시 러너 게임의 핵심 루프와 성장 설계",
  "path": "docs/neon-runner-gdd.md",
  "gameId": "neon-runner",
  "gameTitle": "네온 러너",
  "tags": ["gdd", "arcade"],
  "date": "2026-12-29"
}
```

---

## 🛠 도구 (tools/)

표준 라이브러리 Python 3 스크립트 3종. 모두 저장소 루트 기준으로 동작합니다.

### `tools/add_game.py` — 게임 등록 + 양방향 자동 연결

```bash
# 외부 저장소 게임 등록 (전체 옵션)
python3 tools/add_game.py \
  --id neon-runner --title "네온 러너" --description "네온 도시 러너" --emoji 🏃 \
  --url https://redtreesun.github.io/neon-runner/ \
  --repo https://github.com/redtreesun/neon-runner \
  --thumb https://redtreesun.github.io/neon-runner/shot.png \
  --trailer https://redtreesun.github.io/neon-runner/trailer.mp4 \
  --size "1.4 MB" --started-at "2026-12-29 14:20" --updated-at "2026-12-30 10:00" --version v0.1.0 \
  --tags arcade,runner --assets-used bg-neon,hit-sfx --doc-id neon-runner-gdd \
  --download-html https://redtreesun.github.io/neon-runner/index.html \
  --download-apk ./build/neon-runner.apk --download-zip ./dist/source.zip

# 같은 허브에 단일 HTML로 올리기 (positional HTML)
python3 tools/add_game.py ./my-game.html --id my-game --title "마이 게임" --emoji 🕹️
```

- `--assets-used id1,id2` → `assets.json`의 해당 에셋 `usedIn[]`에 `{ id, title, repo, url }` **자동 추가**(중복 방지)
- `--doc-id doc1` → `docs.json`의 해당 기획서 `gameId` / `gameTitle` **자동 연결**
- `--thumb` / `--trailer` / `--download-*` 에 로컬 파일을 주면 `games/thumbs/`, `games/trailers/`, `downloads/` 로 복사하고 상대 경로로 기록합니다. URL이면 그대로 기록합니다.

### `tools/add_asset.py` — 공용 에셋 등록 (+ 게임 역연결)

```bash
# 이미지
python3 tools/add_asset.py ./bg-neon.png --id bg-neon --title "네온 배경" --type image \
  --description "네온 도시 배경" --tags bg,neon --used-in neon-runner

# 오디오
python3 tools/add_asset.py ./hit.wav --id hit-sfx --title "타격음" --type audio --tags sfx

# 필터 (인라인 코드 스니펫)
python3 tools/add_asset.py --id glow-filter --title "네온 글로우 필터" --type filter \
  --snippet "filter: drop-shadow(0 0 8px #22d3ee) saturate(1.4);" --tags css,glow

# 효과/코드 파일
python3 tools/add_asset.py ./particles.css --id particle-css --title "파티클 효과" --type effect
```

- 파일은 `type`에 따라 `assets/images|audio|effects|code/` 로 복사 (`--subdir`로 변경 가능)
- `--used-in game1,game2` → `assets.json` `usedIn[]`에 객체로 연결하고, `games.json` 해당 게임 `assetsUsed[]`에도 이 에셋 ID를 자동 추가합니다.
- 등록 후 `https://redtreesun.github.io/point/{path}` 절대 URL이 출력됩니다.

### `tools/add_doc.py` — 기획서 등록 (+ 게임 역연결)

```bash
python3 tools/add_doc.py ./neon-runner-gdd.md --id neon-runner-gdd \
  --title "네온 러너 GDD" --status in-dev \
  --summary "네온 도시 러너 게임의 핵심 루프와 성장 설계" \
  --game-id neon-runner --tags gdd,arcade
```

- 파일을 `docs/{id}{확장자}` 로 복사하고 `docs.json` 맨 앞에 등록
- `--game-id` → `docs.json`에 `gameId`·`gameTitle`을 적고, `games.json`의 해당 게임 `docId`도 자동 연결합니다.

---

## 🔗 자동 양방향 연결 요약

| 어디서 | 무엇을 누르면 | 어디로 |
| --- | --- | --- |
| 게임 카드 `🧩 에셋 N` (또는 플레이어 모달의 `🧩 에셋`) | 해당 게임 `assetsUsed` 에셋만 걸러진 **에셋 탭** | 에셋 탭 (고정 필터 칩 ✕로 해제) |
| 게임 카드 `📋 기획서` (또는 플레이어 모달의 `📋 기획서`) | 연결된 기획서 **모달 리더** | 기획서 리더 |
| 게임 카드 `<> GitHub 저장소` | 개별 게임 저장소 | 새 탭 |
| 에셋 카드 `📎 사용 게임` / 뷰어 `사용 게임들` | 그 에셋을 쓰는 **게임 플레이어(카드)** | 게임 탭 + 플레이어 |
| 기획서 카드 `🎮 연결 게임` / 리더의 `🎮 연결 게임` | 연결된 **게임 플레이어** | 게임 탭 + 플레이어 |
| 에셋 `🔗 URL 복사` / `🌐 절대 URL 복사` | `https://redtreesun.github.io/point/{path}` | 클립보드 |

---

## 💾 로컬 저장 (localStorage)

| 키 | 내용 |
| --- | --- |
| `point_hub_theme_v1` | `"dark"` / `"light"` 테마 |
| `point_hub_favorites_v1` | `{ games: [], assets: [], docs: [] }` 즐겨찾기 |
| `point_hub_recent_v1` | `{ games: {}, assets: {}, docs: {} }` 최근 플레이·사용·열람 시각 |

정렬은 탭마다 **최신순 / 이름순 / 최근 플레이(최근 사용·최근 열람)** 를 지원하며,
각 탭의 검색창 + 종류/상태/태그 필터 칩 + `★ 즐겨찾기` 필터가 함께 동작합니다.

---

## 🧪 로컬에서 확인하기

```bash
python3 -m http.server 8000
# → http://localhost:8000/
```

- `index.html`은 외부 CDN·웹폰트·외부 요청이 **0건**인 단일 파일입니다.
- 빈 상태(`[]`)에서는 각 탭에 점선 빈 슬롯 카드 3개가 표시됩니다.
- 배포: `main` 브랜치에 푸시하면 GitHub Pages(`https://redtreesun.github.io/point/`)에 자동 반영됩니다.
