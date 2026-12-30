# 뮤즈 납품: 통합 코드 이미지 리소스 데이터 센터 v1.0

- 복원: `base64 -d muse-asset-datacenter-v1.zip.b64 > muse-asset-datacenter-v1.zip`
- ZIP 크기: 130373 bytes, 4엔트리
- ZIP SHA-256: `1bb3c1557d3e390693505f1f635d427908c87e03ce2f102ae3481b6e5f73d040`
- 자체 최소 스모크: 문법 오류 0 · DOM 스텁 실행 정상(1,382/1,382건 렌더) · 외부 요청 0 · 카탈로그 필수 필드 누락 0
- 수집 건수: 총 1382건 (게임 100종)
  - 카테고리별: 배경 356, 대화·연출 29, 오브젝트 599, 초상화 120, 캐릭터 81, 몬스터 96, UI·이펙트 101
  - 버전별: v1.0 633, v1.1 1, v2.0 692, v3.0 26, v4.0 25, v5.0 5
- 포함 파일: `assets/data/code-image-catalog.json`, `assets/demos/code-image-datacenter-v1.html`, `docs/code-image-datacenter-v1.md`, `manifest-muse-datacenter-v1.json`
- 기존 결과물·공용 JSON 무수정(읽기 전용 색인). 뷰어 편집은 localStorage + JSON 내보내기/불러오기, 삭제 대신 숨김 토글.
- 한계: 카드 프리뷰는 카테고리·팔레트 기반 대표 렌더링이며 원본 모듈 실행 화면이 아닙니다. 재활용은 sourcePath 원본과 previewCode 호출을 사용하세요.
