# 035-plague-doctor GDD 요약

## 5축 설정
- 장르: 액션 어드벤처
- 조작 포인트: 패리(P·Space), 방역 구체 발사·되돌아옴 연계, 드래그 이동
- 스토리·장기 루프: 3구역, 구체·체력·패리 강화·유물 3종·도감, 엔딩 후 무한
- 화풍: 흑사병 목판화 × 네온
- 음악/BGM: 다크 첼로 × 트랩 140 BPM

## 조작
- 방향키/드래그 이동, P·Space 패리, J 구체 발사
- 터치: 패리·구체 버튼, 드래그 이동

## 루프
- 구역 1~3 (각 4웨이브, 보스). 보스 처치 시 유물
- 약재로 구체·체력·패리 강화
- 도감: 적 · 유물 발견 기록
- 엔딩 후: 같은 구역을 무한 반복(endless 난이도 상승)

## 파일/에셋
- 원본 게임: /rooms/k9afe97b/files/035-plague-doctor-ultra.html (읽기 전용)
- sprites: pack/assets/code/035-plague-doctor-sprites.js (GameSprites · GameFX)
- sfx: pack/assets/code/035-plague-doctor-sfx.js (GameSFX, 효과음 8종)
- demo: pack/assets/demos/035-plague-doctor-demo.html
- localStorage 키: point.035.plague-doctor.v1

## 개선 포인트 3가지
1. 패리 창 체감 검증
2. 구체 연계(콤보) 수치 밸런스
3. 구역 간 이동 흐름 추가

## v2.0 아이디어
- 감염 확산 시스템과 치료 도구
- 실제 스프라이트 애니메이션 프레임 도입
- 온라인 도감 공유(오프라인 우선 유지)

## 확인 못 한 것
- 보스 실전 전투, 챕터 전환 후 실플레이 밸런스, 엔딩·무한 모드 실동작은 이번 패스에서 확인하지 않음.
- 실제 브라우저 localStorage는 검증 못 함(메모리 shim만).
