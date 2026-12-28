# 044-orbital-gunner 오비탈 거너 — GDD 1페이지

## 5축 설정
- 장르: 회전 포탑 슈터 (궤도 운석 격추)
- 조작: 원주 드래그 회전, 누르고 떼기 차지샷, 키보드 ←→ / Space
- 스토리·루프: 3궤도(화성 벨트·목성·카이퍼) × 3웨이브+보스, 유물 3택 성장, 도감, 엔딩 후 무한 궤도
- 화풍: 네온 와이어프레임 (발광 선·그리드)
- BGM: 일렉트로 트랜스 138 BPM, 절차적 Web Audio

## 조작
원주 드래그 회전, 누르고 떼기 차지샷, 키보드 ←→ / Space

## 루프
3궤도(화성 벨트·목성·카이퍼) × 3웨이브+보스, 유물 3택 성장, 도감, 엔딩 후 무한 궤도

## 파일 / 에셋
- 원본: `044-orbital-gunner-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/044-orbital-gunner-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/044-orbital-gunner-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/044-orbital-gunner-demo.html`
- localStorage 키: `point.044.orbital-gunner.v1`

## 개선 포인트
1. 차지샷 명중 판정 실기 확인 (아직 증명 안 됨)
2. 조준 보조가 난이도를 얼마나 낮추는지 재조정
3. 웨이브 클리어·보스 실기 확인

## v2.0 아이디어
- 위성 포드 이펙트 강화와 조합 빌드
- 궤도별 중력 변화 장애물
- 차지샷 타이밍 연속 콤보 보너스

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
