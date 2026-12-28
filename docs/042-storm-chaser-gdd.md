# 042-storm-chaser 스톰 체이서 — GDD 1페이지

## 5축 설정
- 장르: 서바이벌 레이싱 (폭풍 피하기)
- 조작: 틸트/드래그 조향, 누르고 있기 부스트
- 스토리·루프: 3구역(평원·해안·산맥) × 2구간, 차량 유물 3택 성장, 도감, 엔딩 후 무한 폭풍
- 화풍: 폭풍 유화 (붓터치 브러시 효과)
- BGM: 드럼앤베이스 174 BPM, 절차적 Web Audio

## 조작
틸트/드래그 조향, 누르고 있기 부스트

## 루프
3구역(평원·해안·산맥) × 2구간, 차량 유물 3택 성장, 도감, 엔딩 후 무한 폭풍

## 파일 / 에셋
- 원본: `042-storm-chaser-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/042-storm-chaser-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/042-storm-chaser-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/042-storm-chaser-demo.html`
- localStorage 키: `point.042.storm-chaser.v1`

## 개선 포인트
1. 구간 난이도 곡선 재조정
2. 부스트 게이지 밸런스 확인
3. 실기 터치 조향 감도 튜닝

## v2.0 아이디어
- 차량 외형 업그레이드 시각 반영
- 폭풍 강도에 따른 날씨 전환 연출
- 구간별 보스 번개 폭풍

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
