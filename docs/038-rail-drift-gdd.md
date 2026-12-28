# 038 레일 드리프트 — 1페이지 요약
- 장르: 열차 레이싱 (드리프트)
- 조작 포인트: 커브에서 드리프트 게이지 충전 후 해제 시 부스트
- 스토리·장기 루프: 노선 3구역, 구역 끝 라이벌 레이스, 엔진·보일러·화물칸 강화, 유물 4종, 도감, 엔딩 후 무한 모드
- 화풍: 우키요에 목판 느낌 (Canvas)
- 음악·BGM: 시티팝 × 와후, 118 BPM (Web Audio 절차 생성)

## 조작
- 터치: 좌측 드래그 조향, 우측 드래그 드리프트
- 키보드: A/D 조향, Space 드리프트

## 루프
- 구역 3개, 구역 끝 라이벌 레이스 (승/패 판정)
- 강화, 유물, 도감, 엔딩 후 무한 모드

## 파일/에셋 경로
- 원본: /rooms/k9afe97b/files/038-rail-drift-ultra.html
- sprites: pack/assets/code/038-rail-drift-sprites.js
- sfx: pack/assets/code/038-rail-drift-sfx.js
- demo: pack/assets/demos/038-rail-drift-demo.html
- localStorage 키: point.038.rail-drift.v1

## 개선 포인트 3가지
1. 장애물 충돌, 드리프트 부스트 발동 미확인
2. 구역 클리어→유물→상점 흐름 미확인 (유물 화면까지만)
3. 1280 가로 스크롤 실측 필요

## v2.0 아이디어 3줄
- 라이벌 AI 성격 분화
- 분기 선택 도입
- 날씨별 노선 변화

## 확인 못 한 것
- 'lose' 판정 경로, 실제 사운드 청취 미확인
- 데모는 구문 로드와 인라인 드로잉 실행까지만 확인
