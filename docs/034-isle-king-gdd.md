# 034-isle-king GDD 요약

## 5축 설정
- 장르: 액션 전략 RPG
- 조작 포인트: 원탭 지휘(부대 집결) + 국왕 돌진, 드래그 이동
- 스토리·장기 루프: 3섬, 병력·돌진·왕 체력 강화·유물 3종·도감, 엔딩 후 무한
- 화풍: 남국 팝아트 포스터
- 음악/BGM: 레게 스카 × 칩튠 80 BPM

## 조작
- 방향키/드래그 이동, Space 돌진, C 지휘 해제
- 터치: 탭 = 병사 집결, 돌진 버튼

## 루프
- 섬 1~3 (각 4웨이브, 보스). 보스 처치 시 유물
- 코코넛으로 병력·돌진·왕 체력 강화
- 도감: 적 · 유물 발견 기록
- 엔딩 후: 같은 구역을 무한 반복(endless 난이도 상승)

## 파일/에셋
- 원본 게임: /rooms/k9afe97b/files/034-isle-king-ultra.html (읽기 전용)
- sprites: pack/assets/code/034-isle-king-sprites.js (GameSprites · GameFX)
- sfx: pack/assets/code/034-isle-king-sfx.js (GameSFX, 효과음 9종)
- demo: pack/assets/demos/034-isle-king-demo.html
- localStorage 키: point.034.isle-king.v1

## 개선 포인트 3가지
1. 지휘 탭과 돌진의 구분(오조작 방지)
2. 병사 AI 시야/집결 개선
3. 섬 전환 연출

## v2.0 아이디어
- 섬 건설 경영 요소 추가
- 실제 스프라이트 애니메이션 프레임 도입
- 온라인 도감 공유(오프라인 우선 유지)

## 확인 못 한 것
- 보스 실전 전투, 챕터 전환 후 실플레이 밸런스, 엔딩·무한 모드 실동작은 이번 패스에서 확인하지 않음.
- 실제 브라우저 localStorage는 검증 못 함(메모리 shim만).
