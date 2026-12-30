# muse-engines-v1 납품 안내 — 1순위 이질적 조합 엔진 2종

> 기존 선택 엔진 납품(`ultra-style-fx`)을 대체하는 **신규 최우선 배정 1순위** 납품입니다. `inbox/muse-engines-v1.zip.b64`는 기존 파일을 교체합니다.

- 납품 파일: `inbox/muse-engines-v1.zip.b64` (바이너리 푸시 제한으로 base64 대체 납품)
- 복원 방법:
  ```bash
  base64 -d muse-engines-v1.zip.b64 > muse-engines-v1.zip
  sha256sum muse-engines-v1.zip   # 아래 SHA-256과 대조
  unzip muse-engines-v1.zip       # assets/ 구조 그대로 복원
  ```
- 복원 ZIP 크기: 39,192 bytes
- SHA-256: `297d15458b48e8d9ce08aef8f7926582b46a3169559e98197d65c55ac278ce12`
- ZIP 엔트리: 4파일 (`testzip: None`)

## ZIP 내용 (4파일, `assets/` 구조 유지)
- `assets/code/ultra-story-engine.v1.js` — 이질적 연출 모드 **6종** 플러그인: `comic-panel`(만화 컷·말풍선) · `radio-log`(무전 로그·파형) · `parchment-journal`(양피지 일지) · `cinema-cutin`(시네마 컷인·레터박스) · `arcade-banner`(아케이드 배너) · `silent-bubble`(무대사 버블). **`registerMode()`** 확장 API + **2개 모드 하이브리드 조합** 지원.
- `assets/demos/ultra-story-engine-v1-demo.html` — 6모드 즉시 전환 + 하이브리드 조합 라이브 데모.
- `assets/code/ultra-style-mixer.v1.js` — 화풍·질감 레이어 **9종** 교차 합성 믹서: `watercolor` · `hanji` · `halftone` · `woodcut` · `film-grain` · `crt` · `stained-glass` · `ink-wash` · `chromatic`. **`registerLayer()`** 확장 API, 레이어 다중 ON/OFF·강도 조절.
- `assets/demos/ultra-style-mixer-v1-demo.html` — 레이어 다중 ON/OFF + 강도 슬라이더 + 랜덤 이질적 조합 라이브 데모.

## 검증 / 규칙 준수
- 문법 검사(`node --check`) 통과, 외부 요청 0건, 데모 DOM 순서 준수(스크립트 앞 배치).
- 공용 JSON(`games.json`·`assets.json`·`docs.json`)·`index.html`·기존 파일 무수정 — `inbox/` 4파일만 납품.
- 병합·검수 시 복원 SHA 대조 부탁드립니다. 실제 폰 브라우저 플레이 판정은 하지 못했습니다.
