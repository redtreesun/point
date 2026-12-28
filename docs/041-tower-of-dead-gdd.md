# 041-tower-of-dead 타워 오브 데드 — GDD 1페이지

## 5축 설정
- 장르: 탑 슈터 (좀비가 탑을 타고 올라옴)
- 조작: 누르고 떼기 장전 발사, 드래그/←→ 조준
- 스토리·루프: 3구역(교외·병원·묘지) × 5웨이브+보스, 유물 3택 성장, 도감, 보스 후 무한 웨이브
- 화풍: 공포 만화 잉크 (하프톤 망점, 굵은 외곽선)
- BGM: 데스 록 170 BPM, 절차적 Web Audio

## 조작
누르고 떼기 장전 발사, 드래그/←→ 조준

## 루프
3구역(교외·병원·묘지) × 5웨이브+보스, 유물 3택 성장, 도감, 보스 후 무한 웨이브

## 파일 / 에셋
- 원본: `041-tower-of-dead-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/041-tower-of-dead-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/041-tower-of-dead-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/041-tower-of-dead-demo.html`
- localStorage 키: `point.041.tower-of-dead.v1`

## 개선 포인트
1. 보스 난이도와 무한 모드 스케일링 재조정 (거칠게 짜여 있음)
2. 1280 레이아웃·저장 복원 실기 확인
3. 좀비 종류를 늘려 도감 가치 높이기

## v2.0 아이디어
- 탑 층별 장비 슬롯 (발사대·방벽)
- 좀비 떼 이벤트(야간 습격)
- BGM 강도가 전투 상황에 따라 변하는 레이어드 사운드

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
