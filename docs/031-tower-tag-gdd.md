# 031-tower-tag GDD 요약

## 5축 설정
- 장르: 협동 액션 디펜스(AI 파트너)
- 조작 포인트: 카드 4슬롯 + 기사/궁수 교대(Q·🔄), 드래그/방향키 이동
- 스토리·장기 루프: 3챕터, 카드 해금·강화 3종·도감, 엔딩 후 무한 웨이브
- 화풍: 파스텔 도트 × 동화 삽화
- 음악/BGM: 오케스트라 록 140 BPM

## 조작
- 드래그/방향키 이동, Q 또는 🔄 교대, 1~4 카드 사용
- 터치: 카드 탭, 교대 버튼

## 루프
- 챕터 1~3 (각 4웨이브, 4웨이브 보스). 엔딩 후 endless 카운트 증가
- 골드로 강화, 유물 없음(카드 해금)
- 도감: 적 · 유물 발견 기록
- 엔딩 후: 같은 구역을 무한 반복(endless 난이도 상승)

## 파일/에셋
- 원본 게임: /rooms/k9afe97b/files/031-tower-tag-ultra.html (읽기 전용)
- sprites: pack/assets/code/031-tower-tag-sprites.js (GameSprites · GameFX)
- sfx: pack/assets/code/031-tower-tag-sfx.js (GameSFX, 효과음 10종)
- demo: pack/assets/demos/031-tower-tag-demo.html
- localStorage 키: point.031.tower-tag.v1

## 개선 포인트 3가지
1. 밸런스(카드 비용·적 체력) 실플레이 검증 필요
2. 파트너 교대 상태 표시를 더 명확히
3. 보스 연출(이동/공격 예고) 추가

## v2.0 아이디어
- 탑 종류 분기와 파트너 스킬 트리
- 실제 스프라이트 애니메이션 프레임 도입
- 온라인 도감 공유(오프라인 우선 유지)

## 확인 못 한 것
- 보스 실전 전투, 챕터 전환 후 실플레이 밸런스, 엔딩·무한 모드 실동작은 이번 패스에서 확인하지 않음.
- 실제 브라우저 localStorage는 검증 못 함(메모리 shim만).
