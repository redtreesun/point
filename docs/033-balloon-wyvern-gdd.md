# 033-balloon-wyvern GDD 요약

## 5축 설정
- 장르: 공중전 슈팅 RPG
- 조작 포인트: 드래그 2D 이동, 탄종 1·2·3, 자동 발사
- 스토리·장기 루프: 3공역, 엔진·장갑·탄 강화·유물 3종·도감, 엔딩 후 무한
- 화풍: 증기기관 스카이 유화
- 음악/BGM: 브라스 록 134 BPM

## 조작
- 드래그 또는 방향키 이동, 1·2·3 탄종
- 터치: 드래그, 탄 버튼

## 루프
- 공역 1~3 (각 4웨이브, 보스). 보스 처치 시 유물
- 골드로 엔진·장갑·탄 강화
- 도감: 적 · 유물 발견 기록
- 엔딩 후: 같은 구역을 무한 반복(endless 난이도 상승)

## 파일/에셋
- 원본 게임: /rooms/k9afe97b/files/033-balloon-wyvern-ultra.html (읽기 전용)
- sprites: pack/assets/code/033-balloon-wyvern-sprites.js (GameSprites · GameFX)
- sfx: pack/assets/code/033-balloon-wyvern-sfx.js (GameSFX, 효과음 9종)
- demo: pack/assets/demos/033-balloon-wyvern-demo.html
- localStorage 키: point.033.balloon-wyvern.v1

## 개선 포인트 3가지
1. 드래그 고도와 이동을 분리한 조작(현재는 2D 드래그 통합)
2. 탄종 전환 UI 강화
3. 적 탄막 밀도 조정

## v2.0 아이디어
- 탑승 와이번 교체와 편대 지휘
- 실제 스프라이트 애니메이션 프레임 도입
- 온라인 도감 공유(오프라인 우선 유지)

## 확인 못 한 것
- 보스 실전 전투, 챕터 전환 후 실플레이 밸런스, 엔딩·무한 모드 실동작은 이번 패스에서 확인하지 않음.
- 실제 브라우저 localStorage는 검증 못 함(메모리 shim만).
