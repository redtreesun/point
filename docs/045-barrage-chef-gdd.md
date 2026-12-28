# 045-barrage-chef 탄막 셰프 — GDD 1페이지

## 5축 설정
- 장르: 탄막 슈터 (탄 피하며 식재료 발사)
- 조작: 드래그 이동, 화면 탭/Space 발사, 키보드 방향키
- 스토리·루프: 3주방 × 3라운드+보스, 레시피 유물 3택 성장, 도감, 엔딩 후 무한 주문
- 화풍: 푸드 팝아트 (망점, 굵은 외곽선, 원색)
- BGM: 펑크 재즈 124 BPM, 절차적 Web Audio

## 조작
드래그 이동, 화면 탭/Space 발사, 키보드 방향키

## 루프
3주방 × 3라운드+보스, 레시피 유물 3택 성장, 도감, 엔딩 후 무한 주문

## 파일 / 에셋
- 원본: `045-barrage-chef-ultra.html` (수정 안 함)
- sprites: `pack/assets/code/045-barrage-chef-sprites.js` (GameSprites + GameFX, 상수 포함)
- sfx: `pack/assets/code/045-barrage-chef-sfx.js` (GameSFX, BGM 포함, `GameSFX.ensure` 추가)
- demo: `pack/assets/demos/045-barrage-chef-demo.html`
- localStorage 키: `point.045.barrage-chef.v1`

## 개선 포인트
1. 적 탄 밀도 재조정 (완화 후 재확인 안 함)
2. 보스 탄막 패턴 실기 확인
3. 라운드 클리어 자동 진행 실기 확인

## v2.0 아이디어
- 요리 레시피 조합 시스템으로 탄 속성 바꾸기
- 손님 평가에 따른 보너스 라운드
- 주방별 BGM 악기 추가

## 미확인
- 실제 브라우저 localStorage 저장/복원, 1280×800 실기 점검, 390×800 전체 화면 글자 겹침은 이 팩 작업에서 확인하지 않음.
