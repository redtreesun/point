# 032-frost-outpost GDD 요약

## 5축 설정
- 장르: 서바이벌 액션 RPG
- 조작 포인트: 대시·패리·화로 설치, 드래그/방향키 이동
- 스토리·장기 루프: 3구역, 장비(도끼·망토·화로) 강화·유물 3종·도감, 엔딩 후 무한
- 화풍: 북유럽 목판화 × 빙하 픽셀
- 음악/BGM: 앰비언트 포크 × 드럼 88 BPM

## 조작
- 드래그/방향키 이동, Space 대시, J 패리, F 화로
- 터치: 대시/패리/화로 버튼

## 루프
- 구역 1~3 (각 4웨이브, 보스). 보스 처치 시 유물 획득
- 목재로 화로 설치, 골드로 장비 강화
- 도감: 적 · 유물 발견 기록
- 엔딩 후: 같은 구역을 무한 반복(endless 난이도 상승)

## 파일/에셋
- 원본 게임: /rooms/k9afe97b/files/032-frost-outpost-ultra.html (읽기 전용)
- sprites: pack/assets/code/032-frost-outpost-sprites.js (GameSprites · GameFX)
- sfx: pack/assets/code/032-frost-outpost-sfx.js (GameSFX, 효과음 10종)
- demo: pack/assets/demos/032-frost-outpost-demo.html
- localStorage 키: point.032.frost-outpost.v1

## 개선 포인트 3가지
1. 패리 창과 적 예고 타이밍 체감 조정
2. 화로 배치 가이드(범위 표시)
3. 야외 전투 소리·진동 피드백

## v2.0 아이디어
- 계절 변화와 야영지 건설
- 실제 스프라이트 애니메이션 프레임 도입
- 온라인 도감 공유(오프라인 우선 유지)

## 확인 못 한 것
- 보스 실전 전투, 챕터 전환 후 실플레이 밸런스, 엔딩·무한 모드 실동작은 이번 패스에서 확인하지 않음.
- 실제 브라우저 localStorage는 검증 못 함(메모리 shim만).
