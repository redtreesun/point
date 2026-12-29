# 뮤즈 v2 납품 #091~#099

바이너리 ZIP 직접 푸시가 지원되지 않아 base64 텍스트로 납품합니다.

복원:
```bash
base64 -d muse-v2-091-099.zip.b64 > muse-v2-091-099.zip
unzip muse-v2-091-099.zip
```

- ZIP SHA-256: `b6e905819d660f67f58d691a864458aff0c2026ef1800f8287c3f88d52ed6103`
- ZIP 크기: 1065170 bytes, 파일 46개
- 내용: games/{id}-v2.html 9종, assets/code/{id}-sprites.v2.js 9종, assets/demos/{id}-v2-demo.html 9종, assets/images/ultra-{번호}-v2.webp 9종, docs/{id}-gdd.md 9종, manifest-muse-v2.json
- 공용 JSON(games.json/assets.json/docs.json/index.html)과 기존 v1 파일은 수정하지 않았습니다.
