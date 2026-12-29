# 뮤즈 v2 납품 #079~#090

GitHub 커넥터가 바이너리 파일 푸시를 지원하지 않아(UTF-8 텍스트만 가능) ZIP을 base64 텍스트로 납품합니다.

복원:
```bash
base64 -d muse-v2-079-090.zip.b64 > muse-v2-079-090.zip
unzip muse-v2-079-090.zip
```

- ZIP SHA-256: e0507b3b5b0e55bf00ad21d7d70f38d85348d2941ae0fd7d69ebba4d128b492b
- 내용: manifest-muse-v2.json, games 12개 v2.html, assets/code sprites.v2.js 12개, assets/demos 12개, assets/images WebP 1280x720 12개, docs GDD 12개
- games.json/assets.json/docs.json/index.html 및 기존 v1 파일 무수정
