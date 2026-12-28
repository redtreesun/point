# #078 괴담 수집가 ULTRA — 요약 기획서

> 핵심 재미: 손전등 빛을 좁힐수록 강해지지만 시야가 사라지는 집광 사격의 긴장감

## 5축 설정
- **장르/조작**: 호러 액션 수사 / 트윈스틱 손전등 조준
- **스토리/장기 루프**: 7개 괴담 사건 · 괴담 도감 20종 · 심야 무한 순찰
- **화풍/BGM**: 흑백 하프톤 누아르 × 붉은 포인트 / 다크 앰비언트 피아노 72 BPM
- **조작 포인트**: 위 장르/조작의 핵심 입력이 첫 30초 안에 손맛으로 드러나도록 설계. 키보드+터치 동시 지원, `?dev=1` 개발자 패널 유지.
- **장기 루프**: 구역/챕터 진행 → 성장 선택·도감 수집 → 엔딩 후 무한 모드. localStorage 자동 저장.

## 파일/에셋 경로
- 원본 게임: `games/078-ghost-tale-hunter-ultra.html` (파일명·동작 유지, `dev=1` 지원)
- 스프라이트/FX: `assets/code/078-ghost-tale-hunter-sprites.js` (`window.GameSprites` + `window.GameFX`)
- 사운드: `assets/code/078-ghost-tale-hunter-sfx.js` (`window.GameSFX`, WebAudio 절차 생성)
- 데모: `assets/demos/078-ghost-tale-hunter-demo.html` (상대 경로로 위 JS 로드, 클릭/키로 FX·효과음 확인)

## 개선 포인트 3가지
1. 실기기(폰) 터치감·난이도 곡선을 실제 플레이로 검증하고 수치 조정.
2. 보스/후반 구역 패턴 변주와 성장 선택지의 빌드 다양성 확대.
3. 스프라이트 프레임 애니메이션 보강으로 동작 가독성 향상.

## v2.0 아이디어
- 일일 챌린지/랭킹으로 반복 플레이 동기 추가.
- 공용 에셋(`GameSprites`/`GameFX`/`GameSFX`) 재사용한 시즌 이벤트 모드.
- 허브 에셋 교체 훅(`POINT_ASSET_SWAP`)으로 테마 스킨 교체 지원.
