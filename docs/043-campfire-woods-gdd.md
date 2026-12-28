# 043-campfire-woods 캠프파이어 우즈 — GDD 1페이지

## 5축 설정
- 장르: 서바이벌 액션 RPG (야영지 방어)
- 조작: 도끼 타이밍 스윙, 나무로 벽 짓기, 이동
- 스토리·루프: 3계절 × 3야간(3번째 밤 보스), 유물 3택 성장, 도감, 엔딩 후 무한 야간
- 화풍: 일러스트 동화 픽셀 (블록 픽셀, 잉크 테두리)
- BGM: 어쿠스틱 포크 100 BPM, 절차적 Web Audio

## 조작
도끼 타이밍 스윙, 나무로 벽 짓기, 이동

## 루프
3계절 × 3야간(3번째 밤 보스), 유물 3택 성장, 도감, 엔딩 후 무한 야간

## 파일 / 에셋
- 원본: `043-campfire-woods-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/043-campfire-woods-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/043-campfire-woods-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/043-campfire-woods-demo.html`
- localStorage 키: `point.043.campfire-woods.v1`

## 개선 포인트
1. 야간 1 클리어를 포함한 전체 진행을 실기로 재확인 (자동 접근 보조 추가 후 중간 점검만 함)
2. 벽·모닥불 밸런스 조정
3. 도끼 타이밍 PERFECT 판정 실기 확인

## v2.0 아이디어
- 계절별 나무 종류 확장과 채집 루프
- 야영지 수리·확장 메뉴
- 밤마다 바뀌는 숲 이벤트

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
