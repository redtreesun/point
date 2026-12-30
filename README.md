# redtreesun/point — 3D 스튜디오

100종 게임을 모으는 스튜디오 저장소. **기존 2D 100종은 `games/`에 그대로 보존**하고, 새 게임은 **Asset-First 3D 스튜디오** 구조에서 만든다.

- 라이브: https://redtreesun.github.io/point/
- 전체 백업 Release: [`archive-full-2026-12-31`](https://github.com/redtreesun/point/releases/tag/archive-full-2026-12-31) — 2D 정리 이전 1,030파일(43.79 MB) 스냅샷

## 구성

```
index.html                    3D 스튜디오 메인 (3탭: 3D 20 · 그래픽 · 사운드)
games/                         기존 2D 100종 HTML (보관 전용 · 수정/삭제 금지)
games3d/                       3D 게임 폴더만 (index.html · 게임 코드 · manifest.json)
data/
  master-plan-20x5.json        20그룹 × 5종 = 100종 마스터 플랜 + 2D 원본 메타데이터
  graphics.json                3D 그래픽 카탈로그 — models · materials · lighting · fx
  audio.json                   3D 사운드 카탈로그 — engines · bgm · sfx
engine/
  studio-loader.v1.js          슬롯 매핑 로더 (slot('boss') → manifest.json slots가 실제 에셋 결정)
tools/
  pack.py                      독립 릴리즈 추출기 (현재 slots·deps에 꽂힌 에셋만 ZIP으로)
  test_slot_swap.py            슬롯 교체·추출·로더 자동 검증
games3d/<game>/manifest.json   slots: 역할 이름 → "category/name@version" 매핑표
assets/
  graphics/{models,materials,lighting,fx,temp-thumbs}/    temp-thumbs = 20개 메인 임시 WebP 썸네일
  audio/{engines,bgm,sfx}/
docs3d/ARCHITECTURE.md         설계 원칙 + 슬롯 매핑/릴리즈 규칙 + 20×5 마스터 플랜 표
```

## 스튜디오 메인

`index.html` — **3D 20** 탭에 20그룹 메인 카드(16:9 규격 스크린샷 + 번호 + `title3d` 창의적 이름 + 서브 4종 요약)가 뜨고, 카드를 누르면 메인·서브 4종과 2D 원본 플레이 링크가 담긴 상세 모달이 열린다. **그래픽**·**사운드** 탭은 `data/graphics.json`·`data/audio.json`의 규격과 등록 현황을 보여 준다. 지금 썸네일 20장은 2D 메인 게임 이미지를 640×360 WebP로 줄인 임시본(`tempThumb: true`)이다.

## 핵심 규칙

1. **Asset-First** — 게임 코드는 에셋을 인라인으로 그리지 않고 `manifest.json`의 `slots`(역할 이름 → `category/name@version`)로만 꽂는다.
2. **그래픽/사운드 완전 분리** — 폴더·카탈로그·버전 기록 모두 따로(`assets/graphics` ↔ `assets/audio`).
3. **정규화(필터 복제 금지)** — 기본 메시 1원본 = `models[]` 1엔트리. 색·질감은 `materials[]`, 시간대·날씨·조명·후처리는 `lighting[]`, 파티클·셰이더는 `fx[]`에서 조합한다.
4. **롤백 버저닝** — 새 버전은 새 파일(`-v1` → `-v2`)로 보존하고 `changelog[]`에 기록한다.
5. **압축 백업·대형 빌드는 Releases** — 저장소에는 텍스트·경량 에셋만 둔다.
6. **5축 비중복** — 그룹마다 장르·조작·스토리·화풍·음악이 겹치지 않게 조합한다.
7. **순수하고 심플한 이름** — 제목·태그·버전 표기에 과장 강조어를 붙이지 않는다. 3D 프로젝트 표시 이름은 `master-plan-20x5.json`의 `title3d`(예: `심해의 파수꾼`, `네오 서울 2089`)를 쓰고, 2D 원본 제목은 상세 모달 안에서만 버전·부제를 뗀 간결한 이름으로 보여 준다.
8. **공용 풀 + 슬롯 매핑 + 독립 추출** — 악당 교체는 `manifest.json` `slots.boss` 한 줄 변경(게임 코드 0줄), 릴리즈는 `python3 tools/pack.py <manifest>`로 현재 꽂힌 에셋·`deps`만 ZIP으로 추출(미참조 에셋 0개). 자세한 규칙은 [`docs3d/ARCHITECTURE.md`](docs3d/ARCHITECTURE.md) §5.

## 20 × 5 마스터 플랜

20그룹 × (메인 1 + 서브 4) = **100종** (`#001~#100` 누락 0 · 중복 0). 01~10은 액션·격투·레이싱, 11~20은 우주·모험·RPG·스포츠 라인이다. 3D 표시 이름(`title3d`): 붕어빵 야시장 · 심해의 파수꾼 · 네오 서울 2089 · 달밤 주막 · 강호의 검 · 링 위의 숨결 · 심야 드리프트 · 네온 러너 · 포자의 기사 · 거신의 사슬 · 궤도 비행 · 해적 제국 · 유리 온실의 훅 · 잃어버린 서가 · 황금 소환진 · 침묵의 악단 · 꺼지지 않는 화로 · 혈관의 닥터 · 골목의 킥 · 새벽의 마피아. 전체 표는 [`docs3d/ARCHITECTURE.md`](docs3d/ARCHITECTURE.md), 데이터는 [`data/master-plan-20x5.json`](data/master-plan-20x5.json) 참조.
