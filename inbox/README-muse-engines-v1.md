# muse-engines-v1 납품 안내

공용 엔진 2종 (선택 요청) 납품입니다.

- `inbox/muse-engines-v1.zip.b64` — 바이너리 푸시 제한으로 base64 대체 납품
- 복원: `base64 -d muse-engines-v1.zip.b64 > muse-engines-v1.zip`
- ZIP 크기: 26,931 bytes
- SHA-256: `52506680420733f9c6e79a2b3aa16a2985f762061967dee0914f89d77bb52bdb`

## ZIP 내용 (4파일)
- `assets/code/ultra-story-engine.v1.js` — UltraStoryEngine v1.0.0 (초상화 감정 7종·타자기·선택지 분기·회고 그리드·건너뛰기·컷 카운터, API 문서화)
- `assets/demos/ultra-story-engine-v1-demo.html` — 샘플 스토리 16컷 라이브 데모
- `assets/code/ultra-style-fx.v1.js` — UltraStyleFX v1.0.0 (수채 종이·한지·하프톤·목판화·필름 그레인·CRT·팔레트 틴트)
- `assets/demos/ultra-style-fx-v1-demo.html` — 필터 실시간 전환 데모

검증: node --check, DOM/캔버스 스텁 스모크, 외부 URL 0건, DOM 요소 script 앞 배치. 실제 브라우저 렌더링은 미확인.
