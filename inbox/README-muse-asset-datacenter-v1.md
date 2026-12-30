# 통합 코드 이미지 리소스 데이터 센터 v1.0 (의미 단위 재추출 갱신)

- 복원: 용량 제한으로 2분할 납품. `cat muse-asset-datacenter-v1.zip.b64.part00 muse-asset-datacenter-v1.zip.b64.part01 | base64 -d > muse-asset-datacenter-v1.zip`
- ZIP 크기: 3,858,250 bytes
- SHA-256: `0618dee0a910de19760fa86c6f2c30b4736a1045b87183f55c228e07ad429a64`
- 총 추출: **17,981건** (게임 001~100 전 히스토리 + 엔진·공용, 의미 단위 재추출)
- 카테고리별: 배경 3,672 · 캐릭터 4,405 · 대화·연출 186 · 몬스터 1,540 · 오브젝트 3,243 · 초상화 2,957 · UI·이펙트 1,978
- 버전별: v1.0 7,367 · v2.0 8,598 · merge 141 · v3.0 768 · v4.0 717 · v5.0 390
- 원본 커밋: `46c17349feebab7f80a748485f999df07b6133da`
- 내용: `assets/data/code-image-catalog.json`, `assets/demos/code-image-datacenter-v1.html`, `docs/code-image-datacenter-v1.md`, `manifest-muse-datacenter-v1.json`
- 스모크: 카탈로그 17,981건 파싱·뷰어 임베드 확인, 외부 요청 0, 복원 SHA 일치.
- 참고: 이전 납품본(20,225건, 함수 단위)은 이 의미 단위 재추출본으로 대체됩니다. 구 단일 파일 `muse-asset-datacenter-v1.zip.b64`는 정리 대상입니다.
